"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — HERO «DESCUBRE NERJA»
 *
 * - Costa de Nerja en escritorio; columnas del Balcón de Europa en móvil y tablet.
 * - Degradado lateral suave, sin desenfoque ni filtros de color globales.
 * - Textos incluidos para los ocho idiomas de la web.
 * - El primer botón baja a la siguiente sección (id="lugares").
 * - El segundo botón enlaza con la página «Apartamento».
 *
 * Fotografías reales en /public/images/nerja/.
 * Puedes cambiar las rutas mediante imageSrc y mobileImageSrc.
 */

const translations = {
  es: {
    eyebrow: "NERJA · COSTA DEL SOL",
    titleTop: "Hay lugares que",
    titleBottom: "se viven",
    titleAccent: "sin prisa.",
    description:
      "Playas junto a acantilados, calles para perderse y un Mediterráneo que invita a quedarse un poco más. Descubre el destino que rodea Casa Rocío.",
    discover: "Descubrir Nerja",
    apartment: "Conocer Casa Rocío",
    location: "NERJA · MÁLAGA",
  },
  en: {
    eyebrow: "NERJA · SUNSHINE COAST",
    titleTop: "Some places are",
    titleBottom: "best enjoyed",
    titleAccent: "slowly.",
    description:
      "Beaches framed by cliffs, streets made for wandering and the Mediterranean inviting you to stay a little longer. Discover the surroundings of Casa Rocío.",
    discover: "Explore Nerja",
    apartment: "Discover Casa Rocío",
    location: "NERJA · MÁLAGA",
  },
  fr: {
    eyebrow: "NERJA · CÔTE DU SOLEIL",
    titleTop: "Il est des lieux",
    titleBottom: "à découvrir",
    titleAccent: "sans se presser.",
    description:
      "Des plages bordées de falaises, des ruelles où flâner et une Méditerranée qui donne envie de prolonger son séjour. Découvrez les environs de Casa Rocío.",
    discover: "Découvrir Nerja",
    apartment: "Découvrir Casa Rocío",
    location: "NERJA · MÁLAGA",
  },
  de: {
    eyebrow: "NERJA · SONNENKÜSTE",
    titleTop: "Manche Orte",
    titleBottom: "genießt man",
    titleAccent: "in aller Ruhe.",
    description:
      "Strände zwischen Felsen, Gassen zum Bummeln und das Mittelmeer, das zum längeren Bleiben einlädt. Entdecke die Umgebung von Casa Rocío.",
    discover: "Nerja entdecken",
    apartment: "Casa Rocío kennenlernen",
    location: "NERJA · MÁLAGA",
  },
  it: {
    eyebrow: "NERJA · COSTA DEL SOLE",
    titleTop: "Ci sono luoghi",
    titleBottom: "da vivere",
    titleAccent: "senza fretta.",
    description:
      "Spiagge ai piedi delle scogliere, vicoli in cui perdersi e un Mediterraneo che invita a restare un po’ di più. Scopri i dintorni di Casa Rocío.",
    discover: "Scopri Nerja",
    apartment: "Scopri Casa Rocío",
    location: "NERJA · MÁLAGA",
  },
  pt: {
    eyebrow: "NERJA · COSTA DO SOL",
    titleTop: "Há lugares",
    titleBottom: "para viver",
    titleAccent: "sem pressa.",
    description:
      "Praias junto a falésias, ruas para percorrer sem rumo e um Mediterrâneo que convida a ficar mais um pouco. Descubra os arredores da Casa Rocío.",
    discover: "Descobrir Nerja",
    apartment: "Conhecer a Casa Rocío",
    location: "NERJA · MÁLAGA",
  },
  nl: {
    eyebrow: "NERJA · ZONNEKUST",
    titleTop: "Sommige plekken",
    titleBottom: "beleef je",
    titleAccent: "zonder haast.",
    description:
      "Stranden aan de voet van kliffen, straatjes om in rond te dwalen en een Middellandse Zee die uitnodigt om wat langer te blijven. Ontdek de omgeving van Casa Rocío.",
    discover: "Ontdek Nerja",
    apartment: "Maak kennis met Casa Rocío",
    location: "NERJA · MÁLAGA",
  },
  pl: {
    eyebrow: "NERJA · SŁONECZNE WYBRZEŻE",
    titleTop: "Są miejsca, które",
    titleBottom: "najlepiej odkrywać",
    titleAccent: "bez pośpiechu.",
    description:
      "Plaże otoczone klifami, uliczki zachęcające do spacerów i Morze Śródziemne, które sprawia, że chce się zostać dłużej. Odkryj okolice Casa Rocío.",
    discover: "Odkryj Nerję",
    apartment: "Poznaj Casa Rocío",
    location: "NERJA · MALAGA",
  },
} as const;

type SupportedLocale = keyof typeof translations;

interface DiscoverNerjaHeroProps {
  /** Fotografía panorámica para escritorio (desde 1024 px). */
  imageSrc?: string;
  /** Fotografía vertical para móvil y tablet (menos de 1024 px). */
  mobileImageSrc?: string;
  /** Ancla de la siguiente sección de la página. */
  discoverHref?: string;
  /** Ruta a la página «Apartamento»; se genera con el idioma actual por defecto. */
  apartmentHref?: string;
}

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export default function DiscoverNerjaHero({
  imageSrc = "/images/nerja/nerja-costa.webp",
  mobileImageSrc = "/images/nerja/columnas-valcon.webp",
  discoverHref = "#lugares",
  apartmentHref,
}: DiscoverNerjaHeroProps) {
  const currentLocale = useLocale();
  const language = currentLocale.split("-")[0].toLowerCase();
  const locale: SupportedLocale =
    language in translations ? (language as SupportedLocale) : "es";
  const t = translations[locale];

  // <picture> permite descargar solo la imagen adecuada al dispositivo.
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: imageSrc,
    alt: "",
    width: 1920,
    height: 1080,
    sizes: "100vw",
  });

  const { props: mobileImageProps } = getImageProps({
    src: mobileImageSrc,
    alt: "",
    width: 900,
    height: 1200,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });
  const apartmentUrl = apartmentHref ?? `/${currentLocale}/apartamento`;

  return (
    <section
      id="descubre-nerja-inicio"
      aria-labelledby="discover-nerja-title"
      className="relative isolate flex min-h-svh w-full items-center overflow-hidden bg-[#17382F]"
    >
      {/* Fotos optimizadas: costa en escritorio y columnas en móvil/tablet. */}
      <picture className="absolute inset-0 z-0 block h-full w-full overflow-hidden">
        <source
          media="(min-width: 1024px)"
          srcSet={desktopSrcSet}
          sizes="100vw"
        />
        <img
          {...mobileImageProps}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center lg:object-center"
        />
      </picture>

      {/* Una sola capa lateral: contraste a la izquierda sin tapar la foto entera. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-[#0B2923]/75 via-[#0B2923]/40 to-[#0B2923]/15 lg:from-[#0B2923]/78 lg:via-[#0B2923]/24 lg:to-transparent"
      />

      <div className="relative z-20 mx-auto flex w-full max-w-450 flex-1 items-center px-5 py-24 sm:px-9 sm:py-28 lg:px-20 lg:py-24 2xl:px-24">
        {/* Línea vertical, textos y enlaces forman una sola composición. */}
        <div className="w-full max-w-240 border-l border-[#E2B38F] pl-5 sm:pl-8 lg:pl-9">
          <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6B996] sm:mb-9 sm:text-xs">
            {t.eyebrow}
          </p>

          <h1
            id="discover-nerja-title"
            className="max-w-230 font-serif text-[clamp(3rem,6.4vw,7.1rem)] leading-[1.04] font-normal tracking-[-0.055em] text-[#FAF7EF] [text-shadow:0_2px_16px_rgba(0,0,0,0.22)]"
          >
            <span className="block">{t.titleTop}</span>
            <span className="block">
              {t.titleBottom}{" "}
              <em className="font-normal text-[#E4B7A0]">{t.titleAccent}</em>
            </span>
          </h1>

          <p className="mt-8 max-w-170 text-[15px] leading-[1.85] text-[#FAF7EF]/95 [text-shadow:0_1px_9px_rgba(0,0,0,0.20)] sm:mt-10 sm:text-lg lg:max-w-160 lg:text-[19px]">
            {t.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5 sm:mt-11">
            <Link
              href={discoverHref}
              className="group inline-flex min-h-15 items-center justify-between gap-6 bg-[#F1D9BA] px-6 py-4 text-[13px] font-semibold text-[#17382F] transition-colors duration-300 hover:bg-[#FAE7CE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7"
            >
              <span>{t.discover}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none">
                <ArrowUpRight />
              </span>
            </Link>

            <Link
              href={apartmentUrl}
              className="inline-flex min-h-11 items-center border-b border-[#E4B7A0]/70 text-[13px] font-medium text-[#FAF7EF] transition-colors duration-300 hover:border-[#FAF7EF] hover:text-[#F1D9BA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {t.apartment}
            </Link>
          </div>
        </div>
      </div>

      <p className="pointer-events-none absolute right-5 bottom-5 z-20 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FAF7EF] sm:right-9 sm:bottom-8 lg:right-20 lg:text-xs 2xl:right-24">
        {t.location}
      </p>
    </section>
  );
}
