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
    packageSizes.some((s) => !isLocalizedText(s) || !s.ro.trim() || !s.hu.trim())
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
  if (brand !== undefined && brand !== null && !isLocalizedText(brand)) {
    return { error: "Brand invalid." };
  }
  if (
    isLocalizedText(brand) &&
    Boolean(brand.ro.trim()) !== Boolean(brand.hu.trim())
  ) {
    return { error: "Brandul trebuie completat în ambele limbi sau lăsat gol." };
  }

  const name = b.name as Record<string, unknown> | undefined;
  const description = b.description as Record<string, unknown> | undefined;
  const slug = b.slug;
  if (
    !name ||
    typeof name.ro !== "string" ||
    typeof name.hu !== "string" ||
    name.ro.trim() === "" ||
    name.hu.trim() === "" ||
    !description ||
    typeof description.ro !== "string" ||
    typeof description.hu !== "string" ||
    typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
  ) {
    return { error: "Nume sau descriere invalidă." };
  }

  const trimmedBrand = isLocalizedText(brand) && (brand.ro.trim() || brand.hu.trim())
    ? { ro: brand.ro.trim(), hu: brand.hu.trim() } : undefined;

  return {
    data: {
      slug,
      category: category as Category,
      targetAnimals: targetAnimals as TargetAnimal[],
      packageSizes: (packageSizes as { ro: string; hu: string }[]).map((s) => ({ ro: s.ro.trim(), hu: s.hu.trim() })),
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

function isLocalizedText(value: unknown): value is { ro: string; hu: string } {
  return typeof value === "object" && value !== null &&
    typeof (value as Record<string, unknown>).ro === "string" &&
    typeof (value as Record<string, unknown>).hu === "string";
}
