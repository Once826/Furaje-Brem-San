// Client-safe constants & types shared between server (lib/products.ts) and
// client components (e.g. admin forms, product filters). Must never import
// Node-only modules like `fs`.

export type Category =
  | "concentrat"
  | "furaj"
  | "premix"
  | "suplimente"
  | "srot"
  | "calciu-furajer";

export type TargetAnimal =
  | "pasari"
  | "porci-scroafe"
  | "vitei"
  | "vaci"
  | "oi"
  | "miei"
  | "iepuri"
  | "protectie-sanatate";

export const CATEGORIES: Category[] = [
  "concentrat",
  "furaj",
  "premix",
  "suplimente",
  "srot",
  "calciu-furajer",
];

export const TARGET_ANIMALS: TargetAnimal[] = [
  "pasari",
  "porci-scroafe",
  "vitei",
  "vaci",
  "oi",
  "miei",
  "iepuri",
  "protectie-sanatate",
];

export interface LocalizedText {
  ro: string;
  hu: string;
}

export interface Product {
  id: string;
  slug: string;
  category: Category;
  targetAnimals: TargetAnimal[];
  packageSizes: LocalizedText[];
  brand?: LocalizedText;
  featured: boolean;
  images: string[];
  name: LocalizedText;
  description: LocalizedText;
  createdAt: string;
  updatedAt: string;
}

export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;
