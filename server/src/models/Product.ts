import { Schema, model } from "mongoose";
import type { Product } from "../types/product.js";

const productSchema = new Schema<Product>(
  {
    id: { type: Number, required: true, unique: true, index: true },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["upper-body", "bottom-body"],
      required: true,
    },
    subcategories: {
      type: [String],
      enum: ["simple", "formal", "sport"],
      default: [],
    },
    type: { type: String, required: true },
    brand: { type: String, required: true },
    color: { type: String, required: true },
    size: { type: [String], default: [] },
    price: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0, min: 0, max: 100 },
    image: { type: String, required: true },
  },
  { versionKey: false },
);

export const ProductModel = model<Product>("Product", productSchema);
