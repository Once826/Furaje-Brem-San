import {
  CATEGORIES,
  TARGET_ANIMALS,
  type Category,
  type ProductInput,
  type TargetAnimal,
} from "./product-constants";

export function parseProductInput(body: unknown): {
  data?: ProductInput;
  error?: string;
} {
  if (typeof body !== "object" || body === null) {
    return { error: "Corp de cerere invalid." };
  }
  const b = body as Record<string, unknown>;

  const category = b.category;
  if (typeof category !== "string" || !CATEGORIES.includes(category as Category)) {
    return { error: "Categorie invalidă." };
  }

  const targetAnimals = b.targetAnimals;
  if (
    !Array.isArray(targetAnimals) ||
    targetAnimals.some(
      (a) => typeof a !== "string" || !TARGET_ANIMALS.includes(a as TargetAnimal)
    )
  ) {
    return { error: "Destinație invalidă." };
  }

  const packageSizes = b.packageSizes;
  if (
    !Array.isArray(packageSizes) ||
    packageSizes.length === 0 ||
    packageSizes.some((s) => typeof s !== "string" || s.trim() === "")
  ) {
    return { error: "Ambalaj invalid." };
  }

  const images = b.images;
  if (
    !Array.isArray(images) ||
    images.length === 0 ||
    images.some((i) => typeof i !== "string" || !i.startsWith("/images/products/"))
  ) {
    return { error: "Imagini invalide." };
  }

  const brand = b.brand;
  if (brand !== undefined && brand !== null && typeof brand !== "string") {
    return { error: "Brand invalid." };
  }

  const name = b.name as Record<string, unknown> | undefined;
  const description = b.description as Record<string, unknown> | undefined;
  if (
    !name ||
    typeof name.ro !== "string" ||
    typeof name.hu !== "string" ||
    name.ro.trim() === "" ||
    name.hu.trim() === "" ||
    !description ||
    typeof description.ro !== "string" ||
    typeof description.hu !== "string"
  ) {
    return { error: "Nume sau descriere invalidă." };
  }

  const trimmedBrand =
    typeof brand === "string" && brand.trim() !== "" ? brand.trim() : undefined;

  return {
    data: {
      category: category as Category,
      targetAnimals: targetAnimals as TargetAnimal[],
      packageSizes: (packageSizes as string[]).map((s) => s.trim()),
      images: images as string[],
      brand: trimmedBrand,
      featured: Boolean(b.featured),
      name: { ro: name.ro.trim(), hu: name.hu.trim() },
      description: {
        ro: (description.ro as string).trim(),
        hu: (description.hu as string).trim(),
      },
    },
  };
}
