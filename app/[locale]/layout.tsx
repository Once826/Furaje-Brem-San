import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Poppins, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale, LOCALES, type Locale, getDictionary } from "@/lib/i18n";
import { buildAlternates, OG_LOCALE, SITE_NAME, SITE_URL } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import { getAllProducts } from "@/lib/products";
import { CATEGORIES, TARGET_ANIMALS } from "@/lib/product-constants";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${dict.home.metaTitle} | ${SITE_NAME}`,
      template: `%s | ${SITE_NAME}`,
    },
    description: dict.home.heroSubtitle,
    alternates: buildAlternates("", locale),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      url: `${SITE_URL}/${locale}`,
      title: dict.home.metaTitle,
      description: dict.home.heroSubtitle,
    },
    icons: { icon: "/favicon.ico" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const dict = getDictionary(locale);
  const products = await getAllProducts();
  const productMenu = TARGET_ANIMALS.flatMap((animal) => {
    const categories = CATEGORIES.filter((category) =>
      products.some((product) => product.category === category && product.targetAnimals.includes(animal))
    );
    return categories.length ? [{ animal, categories }] : [];
  });

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: dict.footer.company.name,
    url: `${SITE_URL}/${locale}`,
    email: dict.home.contactEmail,
    telephone: dict.home.contactPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Foieni 517",
      addressLocality: "Foieni",
      addressRegion: "Satu Mare",
      addressCountry: "RO",
    },
  };

  return (
    <html
      lang={locale}
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--color-background)] text-[var(--color-text)]">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header locale={locale} dict={dict} productMenu={productMenu} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} dict={dict} />
        <CookieConsentBanner locale={locale} dict={dict} />
        <Analytics />
      </body>
    </html>
  );
}
