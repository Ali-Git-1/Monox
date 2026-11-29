import crypto from "node:crypto";
import { env } from "../config/env.js";

export function generateCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

export function hashCode(phone: string, code: string): string {
  return crypto
    .createHmac("sha256", env.OTP_SECRET)
    .update(`${phone}:${code}`)
    .digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

export function normalizePhone(input: string): string | null {
  const digits = input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/\D/g, "");
  let p = digits;
  if (p.startsWith("0098")) p = p.slice(4);
  else if (p.startsWith("98")) p = p.slice(2);
  if (p.startsWith("9")) p = "0" + p;
  return /^09\d{9}$/.test(p) ? p : null;
}
