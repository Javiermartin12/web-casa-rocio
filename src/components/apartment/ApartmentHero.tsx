"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — HERO DE LA PÁGINA «APARTAMENTO»
 *
 * - Basado en el boceto de la web: texto editorial + salón + terraza superpuesta.
 * - Adaptado a móvil, tablet y escritorio.
 * - Traducciones incluidas para los siete idiomas, sin modificar messages/*.json.
 * - Enlaces configurables mediante props, por si las rutas reales son distintas.
 *
 * Imágenes existentes en el proyecto:
 *   /public/images/home/salon.webp
 *   /public/images/home/terraza-mobile.webp
 */

const translations = {
  es: {
    eyebrow: "01 — CONOCE CASA ROCÍO",
    titleFirstLine: "Tu espacio para",
    titleSecondLine: "disfrutar",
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
} as const;

type SupportedLocale = keyof typeof translations;

interface ApartmentHeroProps {
  /** Ruta del botón de reservas; por defecto /[locale]/availability. */
  availabilityHref?: string;
  /** Ancla de la galería en la página del apartamento; por defecto #galeria. */
  galleryHref?: string;
  /** Se pueden sustituir las fotos sin modificar el componente. */
  mainImageSrc?: string;
  terraceImageSrc?: string;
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

export default function ApartmentHero({
  availabilityHref,
  galleryHref = "#galeria",
  mainImageSrc = "/images/home/salon.webp",
  terraceImageSrc = "/images/home/terraza-mobile.webp",
}: ApartmentHeroProps) {
  const currentLocale = useLocale();
  const locale = currentLocale.split("-")[0] as SupportedLocale;
  const t = translations[locale] ?? translations.es;
  const bookingUrl = availabilityHref ?? `/${currentLocale}/availability`;

  return (
    <section
      id="apartamento-inicio"
      aria-labelledby="apartment-hero-title"
      className="relative isolate overflow-hidden bg-[#F7F4EE]"
    >
      <div className="mx-auto grid w-full max-w-[1780px] grid-cols-1 items-center gap-12 px-6 py-16 sm:px-9 sm:py-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.12fr)] lg:gap-[clamp(50px,6vw,112px)] lg:px-[clamp(52px,5vw,96px)] lg:py-[clamp(64px,8svh,112px)] 2xl:gap-24">
        {/* COLUMNA DE TEXTO */}
        <div className="relative z-10 max-w-177.5 lg:pr-2">
          <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.27em] text-[#AD7659] sm:text-[11px] lg:mb-8">
            {t.eyebrow}
          </p>

          <h1
            id="apartment-hero-title"
            className="font-serif text-[clamp(3.15rem,6.2vw,5.9rem)] leading-[1.015] font-normal tracking-[-0.052em] text-[#253B33] lg:text-[clamp(3.7rem,5vw,6.1rem)]"
          >
            <span className="block">{t.titleFirstLine}</span>
            <span className="block">
              {t.titleSecondLine}{" "}
              <em className="font-normal text-[#B77B61]">{t.titleAccent}</em>
            </span>
          </h1>

          <p className="mt-8 max-w-147.5 text-[15px] leading-[1.85] text-[#61706B] sm:mt-9 sm:text-[17px] lg:mt-9 lg:text-[clamp(16px,1.07vw,19px)]">
            {t.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5 sm:mt-10">
            <Link
              href={bookingUrl}
              className="group inline-flex min-h-14 items-center justify-between gap-7 bg-[#29443B] px-6 py-4 text-[13px] font-semibold text-[#FAF7F0] transition-colors duration-300 hover:bg-[#38584C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61] sm:px-7"
            >
              <span>{t.availability}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none">
                <ArrowUpRight />
              </span>
            </Link>

            <Link
              href={galleryHref}
              className="group inline-flex min-h-11 items-center border-b border-[#B77B61] text-[13px] font-medium text-[#29443B] transition-colors duration-300 hover:border-[#29443B] hover:text-[#B77B61] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
            >
              {t.gallery}
            </Link>
          </div>
        </div>

        {/* COMPOSICIÓN FOTOGRÁFICA: salón principal + terraza superpuesta */}
        <div className="relative mx-auto w-full max-w-206.25 pb-[7%] pr-[3.7%] lg:mx-0">
          <div className="relative aspect-3/2 w-full overflow-hidden bg-[#E0D7CD]">
            <Image
              src={mainImageSrc}
              alt={t.mainPhotoAlt}
              fill
              priority
              sizes="(max-width: 1023px) 94vw, (max-width: 1500px) 49vw, 780px"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute top-4 left-4 z-10 bg-[#F7F4EE] px-4 py-2.5 sm:top-5 sm:left-5 sm:px-5 sm:py-3">
            <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#29443B] sm:text-[11px]">
              {t.photoLabel}
            </span>
          </div>

          <div className="absolute right-0 bottom-0 z-20 w-[44%] border-[7px] border-[#F7F4EE] bg-[#E0D7CD] shadow-[0_18px_40px_rgba(20,42,33,0.09)] sm:border-[9px]">
            <div className="relative aspect-[1.36] w-full overflow-hidden">
              <Image
                src={terraceImageSrc}
                alt={t.insetPhotoAlt}
                fill
                sizes="(max-width: 639px) 42vw, (max-width: 1023px) 39vw, 340px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
