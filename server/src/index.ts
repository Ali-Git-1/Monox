import express from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/auth.js";
import productsRouter from "./routes/products.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: env.CLIENT_ORIGIN }));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);

async function start() {
  await connectDB();
  app.listen(env.PORT, () => {
    console.log(`Server on http://localhost:${env.PORT}`);
  });
}

start();
