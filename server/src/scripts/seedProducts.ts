import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { ProductModel } from "../models/Product.js";
import { products } from "../data/products.js";

async function seed() {
  await connectDB();
  await ProductModel.deleteMany({});
  await ProductModel.insertMany(products);
  console.log(`✅ ${products.length} محصول ذخیره شد`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
