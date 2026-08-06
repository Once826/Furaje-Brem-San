import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { getAllProducts } from "@/lib/products";

const STATIC_PATHS = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/produse", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/distribuitor", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/termeni", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/confidentialitate", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/cookie-uri", priority: 0.3, changeFrequency: "yearly" as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.flatMap(
    ({ path, priority, changeFrequency }) =>
      LOCALES.map((locale) => ({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency,
        priority,
        alternates: {
          languages: Object.fromEntries(
            LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`])
          ),
        },
      }))
  );

  const productEntries: MetadataRoute.Sitemap = products.flatMap((product) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}/produse/${product.id}`,
      lastModified: product.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [l, `${SITE_URL}/${l}/produse/${product.id}`])
        ),
      },
    }))
  );

  return [...staticEntries, ...productEntries];
}
