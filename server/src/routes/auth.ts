import { Router } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { Otp } from "../models/Otp.js";
import {
  generateCode,
  hashCode,
  safeEqual,
  normalizePhone,
} from "../utils/otp.js";
import { sendOtpSms } from "../utils/sms.js";

const router = Router();

const OTP_TTL_MS = 2 * 60 * 1000;
const RESEND_WAIT_MS = 60 * 1000;
const MAX_ATTEMPTS = 5;

const phoneBody = z.object({ phone: z.string().min(1) });
const verifyBody = z.object({
  phone: z.string().min(1),
  code: z.string().regex(/^\d{6}$/),
});

router.post("/request-otp", async (req, res) => {
  const parsed = phoneBody.safeParse(req.body);
  const phone = parsed.success ? normalizePhone(parsed.data.phone) : null;
  if (!phone)
    return res.status(400).json({ error: "شماره موبایل نامعتبر است" });

  const last = await Otp.findOne({ phone }).sort({ createdAt: -1 });
  if (last && Date.now() - last.createdAt.getTime() < RESEND_WAIT_MS) {
    return res.status(429).json({ error: "لطفاً ۶۰ ثانیه صبر کنید" });
  }

  await Otp.deleteMany({ phone });
  const code = generateCode();
  await Otp.create({
    phone,
    codeHash: hashCode(phone, code),
    expiresAt: new Date(Date.now() + OTP_TTL_MS),
  });
  await sendOtpSms(phone, code);

  res.json({ ok: true });
});

router.post("/verify-otp", async (req, res) => {
  const parsed = verifyBody.safeParse(req.body);
  const phone = parsed.success ? normalizePhone(parsed.data.phone) : null;
  if (!parsed.success || !phone) {
    return res.status(400).json({ error: "درخواست نامعتبر است" });
  }

  const otp = await Otp.findOne({ phone }).sort({ createdAt: -1 });
  if (!otp || otp.expiresAt < new Date()) {
    return res.status(400).json({ error: "کد منقضی شده است" });
  }
  if (otp.attempts >= MAX_ATTEMPTS) {
    return res.status(429).json({ error: "تعداد تلاش‌ها بیش از حد است" });
  }

  const valid = safeEqual(otp.codeHash, hashCode(phone, parsed.data.code));
  if (!valid) {
    await otp.updateOne({ $inc: { attempts: 1 } });
    return res.status(400).json({ error: "کد اشتباه است" });
  }

  await Otp.deleteMany({ phone });
  const user = await User.findOneAndUpdate(
    { phone },
    { $setOnInsert: { phone } },
    { upsert: true, new: true },
  );

  const token = jwt.sign({ sub: user._id.toString() }, env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.json({
    token,
    user: {
      id: user._id,
      phone: user.phone,
      name: user.name,
      balance: user.balance,
    },
  });
});

export default router;
