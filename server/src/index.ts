import Fastify from "fastify";
import { products } from "./data/products";

const app = Fastify({ logger: true });

app.get("/api/health", async () => {
  return { ok: true, time: new Date().toISOString() };
});

app.get("/api/products", async () => {
  return products;
});

app.get("/api/products/:id", async (req, reply) => {
  const { id } = req.params as { id: string };
  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return reply.status(404).send({ message: "Product not found" });
  }

  return product;
});

try {
  await app.listen({ port: 3000, host: "0.0.0.0" });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
