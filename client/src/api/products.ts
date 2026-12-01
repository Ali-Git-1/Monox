import type { Product } from "@/types/product";

const BASE = import.meta.env.BASE_URL;

let cache: Promise<Product[]> | null = null;

function loadAll(): Promise<Product[]> {
  if (!cache) {
    cache = fetch(`${BASE}products.json`).then((res) => {
      if (!res.ok) {
        cache = null;
        throw new Error(`Failed to load products: ${res.status}`);
      }
      return res.json() as Promise<Product[]>;
    });
  }
  return cache;
}

export async function getProducts(): Promise<Product[]> {
  return loadAll();
}

export async function getProduct(id: number): Promise<Product> {
  const all = await loadAll();
  const found = all.find((p) => p.id === id);
  if (!found) throw new Error("Product not found");
  return found;
}
