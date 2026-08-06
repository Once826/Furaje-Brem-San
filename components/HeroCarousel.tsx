"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

const IMAGES: { src: string; alt: Record<Locale, string> }[] = [
  {
    src: "/images/Cows_Field.png",
    alt: { ro: "Vaci la pășune", hu: "Tehenek a legelőn" },
  },
  {
    src: "/images/Pigs_Sunset.png",
    alt: { ro: "Porci în fermă, la apus", hu: "Sertések a gazdaságban, naplementében" },
  },
  {
    src: "/images/Soybean_Field.png",
    alt: { ro: "Câmp de soia", hu: "Szójabab tábla" },
  },
];

const INTERVAL_MS = 5000;

export default function HeroCarousel({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % IMAGES.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {IMAGES.map((image, i) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt[locale]}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority={i === 0}
          className={`object-cover transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
