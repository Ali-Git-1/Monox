import { Router } from "express";
import { ProductModel } from "../models/Product.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const products = await ProductModel.find({}, { _id: 0, __v: 0 })
      .sort({ id: 1 })
      .lean();
    res.json(products);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id))
      return res.status(400).json({ error: "شناسه نامعتبر است" });

    const product = await ProductModel.findOne(
      { id },
      { _id: 0, __v: 0 },
    ).lean();
    if (!product) return res.status(404).json({ error: "محصول پیدا نشد" });

    res.json(product);
  } catch (err) {
    next(err);
  }
});

export default router;
