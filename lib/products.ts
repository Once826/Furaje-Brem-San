import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import {
  CATEGORIES,
  TARGET_ANIMALS,
  type Category,
  type LocalizedText,
  type Product,
  type ProductInput,
  type TargetAnimal,
} from "./product-constants";

export {
  CATEGORIES,
  TARGET_ANIMALS,
  type Category,
  type LocalizedText,
  type Product,
  type ProductInput,
  type TargetAnimal,
};

const DATA_FILE = path.join(process.cwd(), "data", "products.json");


async function readRaw(): Promise<Product[]> {
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(raw) as Product[];
}

async function writeRaw(products: Product[]): Promise<void> {
  const tmpFile = `${DATA_FILE}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(products, null, 2), "utf-8");
  await fs.rename(tmpFile, DATA_FILE);
}

export async function getAllProducts(): Promise<Product[]> {
  return readRaw();
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await readRaw();
  return products.find((p) => p.id === id) ?? null;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await readRaw();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const products = await readRaw();
  if (products.some((p) => p.slug === input.slug)) throw new Error("Slug already exists");
  const now = new Date().toISOString();
  const product: Product = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  products.push(product);
  await writeRaw(products);
  return product;
}

export async function updateProduct(
  id: string,
  input: ProductInput
): Promise<Product | null> {
  const products = await readRaw();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  if (products.some((p) => p.id !== id && p.slug === input.slug)) throw new Error("Slug already exists");
  const updated: Product = {
    ...products[index],
    ...input,
    id,
    updatedAt: new Date().toISOString(),
  };
  products[index] = updated;
  await writeRaw(products);
  return updated;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const products = await readRaw();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  await writeRaw(products);
  return true;
}
