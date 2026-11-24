"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — 04 / MÁS ALLÁ DEL APARTAMENTO
 * Next.js + Tailwind CSS 4 + next-intl.
 *
 * Banner fotográfico a todo el ancho. El degradado permite leer el texto
 * incluso sobre fotografías con zonas claras.
 *
 * IMPORTANTE: Ajusta imageSrc a la ruta REAL de la fotografía panorámica
 * que ya utilizas en el boceto. No conocemos aún su ruta en /public.
 */

const translations = {
  es: {
    eyebrow: "04 — MÁS ALLÁ DEL APARTAMENTO",
    heading: "Fuera de casa, te espera",
    accent: "Nerja.",
    description:
      "Playas, paisajes y rincones para descubrir a tu ritmo. El alojamiento es solo el principio de la escapada.",
    action: "Descubrir Nerja",
  },
  en: {
    eyebrow: "04 — BEYOND THE APARTMENT",
    heading: "Beyond your doorstep, discover",
    accent: "Nerja.",
    description:
      "Beaches, scenery and hidden corners to explore at your own pace. Your apartment is only the beginning of the getaway.",
    action: "Discover Nerja",
  },
  fr: {
    eyebrow: "04 — AU-DELÀ DE L’APPARTEMENT",
    heading: "À deux pas de chez vous, découvrez",
    accent: "Nerja.",
    description:
      "Des plages, des paysages et des recoins à découvrir à votre rythme. L’appartement n’est que le début de votre escapade.",
    action: "Découvrir Nerja",
  },
  de: {
    eyebrow: "04 — AUSSERHALB DES APARTMENTS",
    heading: "Direkt vor der Tür wartet",
    accent: "Nerja.",
    description:
      "Strände, Landschaften und besondere Orte, die du in deinem eigenen Tempo entdecken kannst. Das Apartment ist erst der Anfang deiner Reise.",
    action: "Nerja entdecken",
  },
  it: {
    eyebrow: "04 — OLTRE L’APPARTAMENTO",
    heading: "Fuori casa ti aspetta",
    accent: "Nerja.",
    description:
      "Spiagge, paesaggi e angoli da scoprire con calma. L’appartamento è solo l’inizio della tua vacanza.",
    action: "Scopri Nerja",
  },
  pt: {
    eyebrow: "04 — PARA ALÉM DO APARTAMENTO",
    heading: "À sua espera, lá fora, está",
    accent: "Nerja.",
    description:
      "Praias, paisagens e recantos para descobrir ao seu ritmo. O apartamento é apenas o início da sua escapadinha.",
    action: "Descobrir Nerja",
  },
  nl: {
    eyebrow: "04 — BUITEN HET APPARTEMENT",
    heading: "Buiten de deur wacht",
    accent: "Nerja.",
    description:
      "Stranden, landschappen en bijzondere plekjes om op je eigen tempo te ontdekken. Het appartement is pas het begin van je verblijf.",
    action: "Ontdek Nerja",
  },
} as const;

type SupportedLocale = keyof typeof translations;

interface ApartmentExploreNerjaProps {
  /** Ruta desde /public, por ejemplo: /images/home/nerja.webp */
  imageSrc?: string;
  /** URL de la página «Descubre Nerja». */
  discoverHref?: string;
}

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export default function ApartmentExploreNerja({
  imageSrc = "/images/home/nerja.webp",
  discoverHref,
}: ApartmentExploreNerjaProps) {
  const currentLocale = useLocale();
  const locale = currentLocale.split("-")[0] as SupportedLocale;
  const t = translations[locale] ?? translations.es;
  const destinationUrl = discoverHref ?? `/${currentLocale}/discover-nerja`;

  return (
    <section
      id="descubre-nerja"
      aria-labelledby="apartment-nerja-title"
      className="relative isolate flex min-h-115 w-full items-center overflow-hidden bg-[#18382F] sm:min-h-130 lg:min-h-142.5"
    >
      {/* Fotografía panorámica: ocupa el ancho sin deformarse. */}
      <Image
        src={imageSrc}
        alt=""
        fill
        sizes="100vw"
        className="z-0 object-cover object-center"
      />

      {/* Degradado lateral y sombreado suave para mejorar el contraste. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-[#092820]/95 via-[#092820]/70 via-45% to-[#092820]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-[#092820]/25 via-transparent to-[#092820]/10"
      />

      <div className="relative z-20 mx-auto w-full max-w-445 px-6 py-18 sm:px-9 sm:py-22 lg:px-[clamp(52px,5vw,96px)] lg:py-24">
        <div className="max-w-190">
          <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E6B69E] sm:text-[11px]">
            {t.eyebrow}
          </p>

          <h2
            id="apartment-nerja-title"
            className="max-w-195 font-serif text-[clamp(3.15rem,5.2vw,5.25rem)] leading-[1.08] font-normal tracking-[-0.045em] text-[#F9F6EE]"
          >
            {t.heading}{" "}
            <em className="block font-normal text-[#E3B3A0]">{t.accent}</em>
          </h2>

          <p className="mt-7 max-w-152.5 text-[15px] leading-[1.85] text-[#F9F6EE]/90 sm:mt-8 sm:text-[17px]">
            {t.description}
          </p>

          <Link
            href={destinationUrl}
            className="group mt-8 inline-flex min-h-11 items-center gap-3 border-b border-[#F9F6EE]/65 pb-1 text-[13px] font-semibold text-[#F9F6EE] transition-colors duration-300 hover:border-[#E3B3A0] hover:text-[#E3B3A0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3B3A0] sm:mt-9"
          >
            <span>{t.action}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none">
              <ArrowUpRight />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
