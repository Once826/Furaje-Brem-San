import Image from "next/image";
import Link from "next/link";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { getAllProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import HeroCarousel from "@/components/HeroCarousel";

const PARTNERS = [
  { name: "Sano", image: "/images/Sano_Tafel.png", url: "https://sano.ro" },
  {
    name: "Protena",
    image: "/images/Protena-Slogan-Color.png",
    url: "https://protena.ro",
  },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ro";
  const dict = getDictionary(locale);
  const products = await getAllProducts();
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const values = [
    { icon: "✅", ...dict.home.values.quality },
    { icon: "🧪", ...dict.home.values.consulting },
    { icon: "🚚", ...dict.home.values.delivery },
  ];

  return (
    <div>
      <section className="bg-[var(--color-surface)] py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold text-[var(--color-primary-dark)] sm:text-5xl">
              {dict.home.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-[var(--color-text-muted)]">
              {dict.home.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`/${locale}/distributors`} className="btn-primary">
                {dict.home.heroCtaPrimary}
              </Link>
              <a href="#catalog" className="btn-outline">
                {dict.home.heroCtaSecondary}
              </a>
            </div>
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl shadow-lg sm:h-96">
            <HeroCarousel locale={locale} />
          </div>
        </div>
      </section>

      <section id="despre-noi" className="bg-[var(--color-background)] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-[var(--color-primary-dark)]">
              {dict.home.aboutTitle}
            </h2>
            <p className="mt-4 leading-7 text-[var(--color-text)]">
              {dict.home.aboutBody}
            </p>
          </div>
          <div className="space-y-4">
            {values.map((value) => (
              <div key={value.title} className="card flex gap-4 p-5">
                <span className="text-2xl" aria-hidden>
                  {value.icon}
                </span>
                <div>
                  <h3 className="font-semibold text-[var(--color-primary-dark)]">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {value.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="catalog" className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-[var(--color-primary-dark)]">
            {dict.home.featuredTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                dict={dict}
              />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href={`/${locale}/products`}
              className="font-semibold text-[var(--color-primary)] hover:text-[var(--color-secondary)] hover:underline"
            >
              {dict.home.featuredSeeAll} →
            </Link>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-3xl font-bold text-[var(--color-primary-dark)]">
          {dict.home.contactTitle}
        </h2>
        <p className="mt-4 max-w-4xl leading-7 text-[var(--color-text)]">{dict.home.contactBody}</p>
        <dl className="mt-6 space-y-2 text-[var(--color-text)]">
          <div>
            <dt className="inline font-semibold">Email: </dt>
            <dd className="inline">
              <a
                href={`mailto:${dict.home.contactEmail}`}
                className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] hover:underline"
              >
                {dict.home.contactEmail}
              </a>
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold">Tel: </dt>
            <dd className="inline">
              <a
                href={`tel:${dict.home.contactPhone.replace(/\s/g, "")}`}
                className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] hover:underline"
              >
                {dict.home.contactPhone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold">
              {locale === "ro" ? "Adresă" : "Cím"}:{" "}
            </dt>
            <dd className="inline">
              <a
                href={dict.home.contactAddressMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] hover:underline"
              >
                {dict.home.contactAddress}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold text-[var(--color-primary-dark)]">
            {dict.home.partnersTitle}
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-10">
            {PARTNERS.map((partner) => (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card relative flex h-28 w-56 items-center justify-center overflow-hidden p-6 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <Image
                  src={partner.image}
                  alt={partner.name}
                  fill
                  sizes="224px"
                  className="object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
