import "dotenv/config";
import { z } from "zod";

const schema = z
  .object({
    PORT: z.coerce.number().default(3000),
    MONGO_URI: z.string().min(1),
    JWT_SECRET: z.string().min(32),
    OTP_SECRET: z.string().min(32),
    CLIENT_ORIGIN: z.string().default("http://localhost:5173"),
    DEMO_PHONE: z.string().optional(),
    DEMO_CODE: z
      .string()
      .regex(/^\d{6}$/)
      .optional(),
  })
  .refine((v) => !!v.DEMO_PHONE === !!v.DEMO_CODE, {
    message: "DEMO_PHONE و DEMO_CODE باید با هم تنظیم شوند",
  });

export const env = schema.parse(process.env);
