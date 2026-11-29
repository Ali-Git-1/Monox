import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    phone: { type: String, required: true, unique: true },
    name: { type: String, default: "" },
    balance: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const User = model("User", userSchema);
