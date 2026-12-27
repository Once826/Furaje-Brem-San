import { NextRequest, NextResponse } from "next/server";
import { getAllProducts } from "@/lib/products";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

const MAX_RESULTS = 5;
const DESCRIPTION_PREVIEW_LENGTH = 100;

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const rawLocale = searchParams.get("locale") ?? "";
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";

  if (query.length < 3) {
    return NextResponse.json({ results: [] });
  }

  const dict = getDictionary(locale);
  const products = await getAllProducts();

  const matches = products.filter((product) => {
    const name = product.name[locale].toLowerCase();
    const categoryLabel = dict.categories[product.category].toLowerCase();
    const animalLabels = product.targetAnimals.map((a) =>
      dict.animals[a].toLowerCase()
    );
    return (
      name.includes(query) ||
      categoryLabel.includes(query) ||
      animalLabels.some((label) => label.includes(query))
    );
  });

  const results = matches.slice(0, MAX_RESULTS).map((product) => {
    const description = product.description[locale].replace(/\s+/g, " ").trim();
    return {
      slug: product.slug,
      name: product.name[locale],
      description:
        description.length > DESCRIPTION_PREVIEW_LENGTH
          ? `${description.slice(0, DESCRIPTION_PREVIEW_LENGTH)}…`
          : description,
      image: product.images[0] ?? "/images/products/placeholder-concentrat.svg",
    };
  });

  return NextResponse.json({ results });
}
