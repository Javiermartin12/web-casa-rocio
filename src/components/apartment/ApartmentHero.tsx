"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — HERO DE LA PÁGINA «APARTAMENTO»
 *
 * - Nuevo diseño: fotografía real del salón como fondo y texto superpuesto.
 * - Inspirado en el hero de la Home, adaptado a móvil, tablet y escritorio.
 * - Traducciones incluidas para los ocho idiomas, sin modificar messages/*.json.
 * - Enlaces configurables mediante props, por si las rutas reales son distintas.
 *
 * Imágenes existentes en el proyecto:
 *   public/images/home/salon.webp
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type HeroCopy = {
  eyebrow: string;
  titleFirstLine: string;
  titleSecondLine: string;
  titleAccent: string;
  description: string;
  availability: string;
  gallery: string;
  photoLabel: string;
  mainPhotoAlt: string;
  insetPhotoAlt: string;
};

const translations = {
  es: {
    eyebrow: "01 — CONOCE CASA ROCÍO",
    titleFirstLine: "Tu espacio para",
    titleSecondLine: "disfrutar de",
    titleAccent: "Nerja.",
    description:
      "Un apartamento para hasta cuatro huéspedes, con dos dormitorios, terraza privada y piscina de temporada. Descubre sus espacios y empieza a imaginar tu próxima estancia.",
    availability: "Consultar disponibilidad",
    gallery: "Explorar las fotografías",
    photoLabel: "EL APARTAMENTO · NERJA",
    mainPhotoAlt: "Salón y comedor de Casa Rocío, con salida a la terraza",
    insetPhotoAlt: "Terraza privada de Casa Rocío con vistas a Nerja",
  },
  en: {
    eyebrow: "01 — DISCOVER CASA ROCÍO",
    titleFirstLine: "Your space to",
    titleSecondLine: "enjoy",
    titleAccent: "Nerja.",
    description:
      "An apartment for up to four guests, with two bedrooms, a private terrace and a seasonal swimming pool. Explore its spaces and start imagining your next stay.",
    availability: "Check availability",
    gallery: "Explore the photos",
    photoLabel: "THE APARTMENT · NERJA",
    mainPhotoAlt: "Casa Rocío living and dining area opening onto the terrace",
    insetPhotoAlt: "Casa Rocío private terrace overlooking Nerja",
  },
  fr: {
    eyebrow: "01 — DÉCOUVREZ CASA ROCÍO",
    titleFirstLine: "Votre espace pour",
    titleSecondLine: "profiter de",
    titleAccent: "Nerja.",
    description:
      "Un appartement pour quatre personnes maximum, avec deux chambres, une terrasse privée et une piscine saisonnière. Découvrez ses espaces et imaginez votre prochain séjour.",
    availability: "Voir les disponibilités",
    gallery: "Découvrir les photos",
    photoLabel: "L’APPARTEMENT · NERJA",
    mainPhotoAlt:
      "Salon et salle à manger de Casa Rocío donnant sur la terrasse",
    insetPhotoAlt: "Terrasse privée de Casa Rocío avec vue sur Nerja",
  },
  de: {
    eyebrow: "01 — CASA ROCÍO ENTDECKEN",
    titleFirstLine: "Dein Platz, um",
    titleSecondLine: "Nerja zu",
    titleAccent: "genießen.",
    description:
      "Ein Apartment für bis zu vier Gäste mit zwei Schlafzimmern, privater Terrasse und saisonalem Pool. Entdecke die Räume und freue dich auf deinen nächsten Aufenthalt.",
    availability: "Verfügbarkeit prüfen",
    gallery: "Fotos ansehen",
    photoLabel: "DAS APARTMENT · NERJA",
    mainPhotoAlt: "Wohn- und Essbereich von Casa Rocío mit Zugang zur Terrasse",
    insetPhotoAlt: "Private Terrasse von Casa Rocío mit Blick auf Nerja",
  },
  it: {
    eyebrow: "01 — SCOPRI CASA ROCÍO",
    titleFirstLine: "Il tuo spazio per",
    titleSecondLine: "vivere",
    titleAccent: "Nerja.",
    description:
      "Un appartamento per un massimo di quattro ospiti, con due camere da letto, terrazza privata e piscina stagionale. Scopri gli ambienti e immagina il tuo prossimo soggiorno.",
    availability: "Verifica disponibilità",
    gallery: "Esplora le fotografie",
    photoLabel: "L’APPARTAMENTO · NERJA",
    mainPhotoAlt:
      "Soggiorno e zona pranzo di Casa Rocío con accesso alla terrazza",
    insetPhotoAlt: "Terrazza privata di Casa Rocío con vista su Nerja",
  },
  pt: {
    eyebrow: "01 — CONHEÇA A CASA ROCÍO",
    titleFirstLine: "O seu espaço para",
    titleSecondLine: "desfrutar de",
    titleAccent: "Nerja.",
    description:
      "Um apartamento para até quatro hóspedes, com dois quartos, terraço privado e piscina sazonal. Descubra os seus espaços e imagine a sua próxima estadia.",
    availability: "Consultar disponibilidade",
    gallery: "Explorar as fotografias",
    photoLabel: "O APARTAMENTO · NERJA",
    mainPhotoAlt:
      "Sala de estar e de jantar da Casa Rocío com acesso ao terraço",
    insetPhotoAlt: "Terraço privado da Casa Rocío com vista para Nerja",
  },
  nl: {
    eyebrow: "01 — ONTDEK CASA ROCÍO",
    titleFirstLine: "Jouw plek om",
    titleSecondLine: "te genieten van",
    titleAccent: "Nerja.",
    description:
      "Een appartement voor maximaal vier gasten, met twee slaapkamers, een privéterras en een seizoensgebonden zwembad. Ontdek de ruimtes en verheug je op je volgende verblijf.",
    availability: "Beschikbaarheid bekijken",
    gallery: "Foto’s bekijken",
    photoLabel: "HET APPARTEMENT · NERJA",
    mainPhotoAlt: "Woon- en eetkamer van Casa Rocío met toegang tot het terras",
    insetPhotoAlt: "Privéterras van Casa Rocío met uitzicht op Nerja",
  },
  pl: {
    eyebrow: "01 — POZNAJ CASA ROCÍO",
    titleFirstLine: "Twoje miejsce, by",
    titleSecondLine: "cieszyć się",
    titleAccent: "Nerją.",
    description:
      "Apartament dla maksymalnie czterech osób, z dwiema sypialniami, prywatnym tarasem i sezonowym basenem. Poznaj jego wnętrza i zaplanuj swój kolejny pobyt.",
    availability: "Sprawdź dostępność",
    gallery: "Zobacz zdjęcia",
    photoLabel: "APARTAMENT · NERJA",
    mainPhotoAlt: "Salon z jadalnią w Casa Rocío i wyjściem na taras",
    insetPhotoAlt: "Prywatny taras Casa Rocío z widokiem na Nerję",
  },
} satisfies Record<SupportedLocale, HeroCopy>;

interface ApartmentHeroProps {
  /** Ruta personalizada del botón de disponibilidad. */
  availabilityHref?: string;
  /** Por defecto, dirige a la galería completa de esta página. */
  galleryHref?: string;
  /** Fotografía auténtica del apartamento, situada en public/. */
  mainImageSrc?: string;
  /** Compatibilidad con el componente anterior; ya no se superpone una segunda foto. */
  terraceImageSrc?: string;
}

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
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

function ArrowRight() {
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
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export default function ApartmentHero({
  availabilityHref,
  galleryHref = "#galeria",
  mainImageSrc = "/images/apartment/Salon/Salon.webp",
}: ApartmentHeroProps) {
  const currentLocale = useLocale();
  const language = currentLocale.split("-")[0].toLowerCase();
  const locale: SupportedLocale =
    language in translations ? (language as SupportedLocale) : "es";
  const t = translations[locale];
  const bookingUrl = availabilityHref ?? `/${currentLocale}/disponibilidad`;

  return (
    <section
      id="apartamento-inicio"
      aria-labelledby="apartment-hero-title"
      className="group relative isolate flex min-h-165 w-full items-center overflow-hidden bg-[#19372F] text-[#FFF9EF] sm:min-h-180 lg:min-h-185 2xl:min-h-195"
    >
      {/* La imagen frontal se aleja un 5 % en móvil para mostrar algo más del salón.
          Una copia difuminada solo rellena las estrechas franjas que deja el ajuste,
          evitando bandas vacías sin modificar la composición del Hero. */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={mainImageSrc}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover object-[58%_center] blur-sm sm:hidden"
        />
        <Image
          src={mainImageSrc}
          alt={t.mainPhotoAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center] scale-95 transition-transform duration-700 ease-out sm:scale-100 sm:object-center motion-reduce:transition-none"
        />
      </div>

      {/* Móvil y tablet: contraste en toda la zona de lectura, sin desenfocar la foto. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#092B29]/55 via-[#092B29]/66 to-[#092B29]/66 lg:hidden"
      />

      {/* Escritorio: degradado horizontal que conserva la luz a la derecha. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-linear-to-r from-[#092B29]/88 via-[#092B29]/72 via-55% to-[#092B29]/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-linear-to-t from-[#092B29]/40 via-transparent to-[#092B29]/10 lg:block"
      />

      <div className="relative mx-auto flex w-full max-w-400 items-center px-6 py-18 sm:px-10 sm:py-20 lg:px-16 lg:py-24 2xl:px-20">
        <div className="max-w-230 border-l border-[#D7BE9F] pl-5 sm:pl-8 lg:pl-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F0CCAB] sm:text-xs">
            {t.eyebrow}
          </p>

          <h1
            id="apartment-hero-title"
            className="mt-7 max-w-225 font-serif text-[clamp(2.8rem,8vw,6.7rem)] leading-[1.02] font-normal tracking-[-0.045em] text-[#FFF9EF] [text-shadow:0_2px_12px_rgba(0,0,0,0.28)] sm:mt-8 lg:text-[clamp(4.25rem,5.5vw,7rem)]"
          >
            <span className="block">{t.titleFirstLine}</span>
            <span className="block">
              {t.titleSecondLine}{" "}
              <em className="font-normal text-[#F1C9AE]">{t.titleAccent}</em>
            </span>
          </h1>

          <p className="mt-7 max-w-145 text-sm leading-7 text-[#FFF9EF] sm:mt-8 sm:text-base sm:leading-8 lg:mt-9 lg:text-lg">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5 sm:mt-10">
            <Link
              href={bookingUrl}
              className="group/button inline-flex min-h-14 items-center justify-between gap-6 rounded-sm bg-[#F1D7B3] px-6 py-4 text-sm font-semibold text-[#19342F] transition-colors duration-300 hover:bg-[#FFE0B9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7"
            >
              <span>{t.availability}</span>
              <span className="shrink-0 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 motion-reduce:transform-none">
                <ArrowUpRight />
              </span>
            </Link>

            <Link
              href={galleryHref}
              className="group/link inline-flex min-h-11 items-center gap-3 border-b border-white/70 pb-1 text-sm font-medium text-white transition-colors duration-300 hover:border-[#F0CCAB] hover:text-[#F0CCAB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>{t.gallery}</span>
              <span className="transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:transform-none">
                <ArrowRight />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <p className="pointer-events-none absolute right-6 bottom-6 hidden text-[11px] font-semibold uppercase tracking-[0.17em] text-[#FFF9EF]/85 sm:block lg:right-12 lg:bottom-9">
        {t.photoLabel}
      </p>
    </section>
  );
}
