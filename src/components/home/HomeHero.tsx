import { getImageProps } from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

/* =========================================================
   CASA ROCÍO — HOME HERO
   Fotografía responsive + presentación principal
========================================================= */

function ArrowRight({
  size = 24,
  strokeWidth = 2,
  className,
}: {
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ArrowUpRight({
  size = 24,
  strokeWidth = 2,
  className,
}: {
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

/* =========================================================
   TRADUCCIONES DE RESPALDO — LOS 8 IDIOMAS DE CASA ROCÍO

   Se priorizan los mensajes existentes de next-intl.
   Solo se usa este diccionario si falta alguna clave de HomeHero
   en messages/[idioma].json. De ese modo no se cambian los textos
   ya revisados del proyecto.
========================================================= */

type HeroLocale = "es" | "en" | "fr" | "de" | "it" | "nl" | "pl" | "pt";

type HeroCopy = {
  eyebrow: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  primaryAction: string;
  secondaryAction: string;
  imageAlt: string;
};

const heroFallbacks: Record<HeroLocale, HeroCopy> = {
  es: {
    eyebrow: "NERJA · COSTA DEL SOL",
    titleTop: "Tu refugio en",
    titleAccent: "Nerja.",
    description:
      "Descubre Casa Rocío, un apartamento para hasta cuatro huéspedes, con dos dormitorios, terraza privada y piscina de temporada. Un lugar para disfrutar de Nerja a tu ritmo.",
    primaryAction: "Consultar disponibilidad",
    secondaryAction: "Conocer el apartamento",
    imageAlt: "Vistas desde la terraza de Casa Rocío en Nerja",
  },
  en: {
    eyebrow: "NERJA · SUNSHINE COAST",
    titleTop: "Your retreat in",
    titleAccent: "Nerja.",
    description:
      "Discover Casa Rocío, an apartment for up to four guests with two bedrooms, a private terrace and a seasonal swimming pool. A place to enjoy Nerja at your own pace.",
    primaryAction: "Check availability",
    secondaryAction: "Explore the apartment",
    imageAlt: "View from Casa Rocío's terrace in Nerja",
  },
  fr: {
    eyebrow: "NERJA · CÔTE DU SOLEIL",
    titleTop: "Votre refuge à",
    titleAccent: "Nerja.",
    description:
      "Découvrez Casa Rocío, un appartement pouvant accueillir jusqu’à quatre personnes, avec deux chambres, une terrasse privée et une piscine ouverte en saison. Profitez de Nerja à votre rythme.",
    primaryAction: "Voir les disponibilités",
    secondaryAction: "Découvrir l’appartement",
    imageAlt: "Vue depuis la terrasse de Casa Rocío à Nerja",
  },
  de: {
    eyebrow: "NERJA · SONNENKÜSTE",
    titleTop: "Deine Auszeit in",
    titleAccent: "Nerja.",
    description:
      "Entdecke Casa Rocío: ein Apartment für bis zu vier Gäste mit zwei Schlafzimmern, privater Terrasse und saisonal geöffnetem Pool. Genieße Nerja in deinem eigenen Tempo.",
    primaryAction: "Verfügbarkeit prüfen",
    secondaryAction: "Apartment entdecken",
    imageAlt: "Blick von der Terrasse der Casa Rocío in Nerja",
  },
  it: {
    eyebrow: "NERJA · COSTA DEL SOLE",
    titleTop: "Il tuo rifugio a",
    titleAccent: "Nerja.",
    description:
      "Scopri Casa Rocío, un appartamento per un massimo di quattro ospiti con due camere da letto, terrazza privata e piscina stagionale. Vivi Nerja secondo i tuoi ritmi.",
    primaryAction: "Verifica la disponibilità",
    secondaryAction: "Scopri l’appartamento",
    imageAlt: "Vista dalla terrazza di Casa Rocío a Nerja",
  },
  nl: {
    eyebrow: "NERJA · ZONNEKUST",
    titleTop: "Jouw plek in",
    titleAccent: "Nerja.",
    description:
      "Ontdek Casa Rocío, een appartement voor maximaal vier gasten met twee slaapkamers, een privéterras en een seizoensgebonden zwembad. Geniet van Nerja in je eigen tempo.",
    primaryAction: "Beschikbaarheid bekijken",
    secondaryAction: "Bekijk het appartement",
    imageAlt: "Uitzicht vanaf het terras van Casa Rocío in Nerja",
  },
  pl: {
    eyebrow: "NERJA · SŁONECZNE WYBRZEŻE",
    titleTop: "Twój azyl w",
    titleAccent: "Nerja.",
    description:
      "Odkryj Casa Rocío — apartament dla maksymalnie czterech osób, z dwiema sypialniami, prywatnym tarasem i sezonowym basenem. Poznaj Nerję we własnym tempie.",
    primaryAction: "Sprawdź dostępność",
    secondaryAction: "Poznaj apartament",
    imageAlt: "Widok z tarasu Casa Rocío w Nerja",
  },
  pt: {
    eyebrow: "NERJA · COSTA DO SOL",
    titleTop: "O seu refúgio em",
    titleAccent: "Nerja.",
    description:
      "Descubra a Casa Rocío, um apartamento para até quatro hóspedes, com dois quartos, terraço privado e piscina sazonal. Aproveite Nerja ao seu ritmo.",
    primaryAction: "Consultar disponibilidade",
    secondaryAction: "Conhecer o apartamento",
    imageAlt: "Vista a partir do terraço da Casa Rocío em Nerja",
  },
};

/* =========================================================
   HOME HERO
========================================================= */

export default async function HomeHero() {
  const [rawLocale, t] = await Promise.all([
    getLocale(),
    getTranslations("HomeHero"),
  ]);
  const shortLocale = rawLocale.split("-")[0];
  const locale: HeroLocale =
    shortLocale in heroFallbacks ? (shortLocale as HeroLocale) : "es";
  const fallback = heroFallbacks[locale];

  // El encabezado geográfico se traduce aquí en los ocho idiomas,
  // incluso si messages/*.json conserva la antigua versión en español.
  // Los demás textos siguen usando las traducciones existentes.
  const translate = (key: keyof HeroCopy): string => {
    if (key === "eyebrow") return fallback.eyebrow;
    return t.has(key) ? t(key) : fallback[key];
  };

  /* =======================================================
     FOTOGRAFÍAS RESPONSIVE

     Móvil: Terraza
     Tablet / Desktop: Vista panorámica

     getImageProps genera las variantes optimizadas
     para que el navegador seleccione la adecuada.
  ======================================================= */

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: "/images/home/vistas-desde-terraza.webp",
    alt: translate("imageAlt"),
    width: 1920,
    height: 1080,
    sizes: "100vw",
  });

  const { props: mobileImageProps } = getImageProps({
    src: "/images/home/terraza-mobile.webp",
    alt: translate("imageAlt"),
    width: 900,
    height: 1200,
    sizes: "100vw",
  });

  return (
    <section
      id="inicio"
      aria-labelledby="casa-rocio-hero-title"
      className="
        group relative isolate flex
        min-h-170 w-full
        overflow-hidden bg-pine
        text-white
        sm:min-h-182.5
        lg:min-h-195
        2xl:min-h-205
      "
    >
      {/* =====================================================
          FOTOGRAFÍAS DE FONDO RESPONSIVE
      ===================================================== */}

      <div className="absolute inset-0 -z-20 overflow-hidden">
        <picture className="absolute inset-0 block h-full w-full">
          {/* TABLET Y ESCRITORIO */}

          <source
            media="(min-width: 768px)"
            srcSet={desktopSrcSet}
            sizes="100vw"
          />

          {/* MÓVIL: FOTOGRAFÍA DE LA TERRAZA */}

          <img
            {...mobileImageProps}
            alt={translate("imageAlt")}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="
              h-full w-full
              object-cover
              object-center
              transition-transform
              duration-1000 ease-out
              group-hover:scale-[1.025]
              md:object-[58%_center]
              lg:object-center
              motion-reduce:transition-none
            "
          />
        </picture>
      </div>

      {/* =====================================================
          CAPAS DE CONTRASTE
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-linear-to-r
          from-[#092B29]/90
          via-[#123430]/60
          to-[#102A26]/15
          lg:from-[#092B29]/85
          lg:via-[#123430]/45
          lg:to-transparent
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-linear-to-t
          from-[#092B29]/55
          via-transparent
          to-[#092B29]/10
        "
      />

      {/* =====================================================
          CONTENEDOR PRINCIPAL
      ===================================================== */}

      <div
        className="
          relative mx-auto flex
          w-full max-w-[1600px]
          items-center
          px-5 py-20
          sm:px-8 sm:py-24
          lg:px-12 lg:py-28
          2xl:px-16
        "
      >
        {/* ===================================================
            BLOQUE EDITORIAL
        =================================================== */}

        <div
          className="
            w-full max-w-280
            border-l border-[#D7BE9F]
            pl-5
            sm:pl-8
            lg:pl-10
          "
        >
          {/* ETIQUETA SUPERIOR */}

          <p
            className="
              mb-7 text-[11px]
              font-semibold uppercase
              tracking-[0.22em]
              text-[#F0CCAB]
              sm:mb-9 sm:text-[13px]
              lg:tracking-[0.3em]
            "
          >
            {translate("eyebrow")}
          </p>

          {/* =================================================
              TITULAR
          ================================================= */}

          <h1
            id="casa-rocio-hero-title"
            className="
              max-w-262.5
              font-serif font-medium
              leading-[0.94]
              tracking-tight
              text-[#FFF9EF]
              [text-shadow:0_3px_25px_rgba(0,0,0,0.12)]
            "
          >
            <span
              className="
                block
                text-[clamp(3.2rem,7.5vw,8.6rem)]
              "
            >
              {translate("titleTop")}
            </span>

            <span
              className="
                mt-2 block
                text-[clamp(3rem,7.2vw,8.25rem)]
                italic text-[#EDBEA5]
                sm:mt-3
              "
            >
              {translate("titleAccent")}
            </span>
          </h1>

          {/* =================================================
              DESCRIPCIÓN
          ================================================= */}

          <p
            className="
              mt-9 max-w-137.5
              text-[15px] leading-7
              text-[#FFF9EF]
              sm:mt-10 sm:text-[17px]
              sm:leading-8
              lg:mt-12 lg:text-[18px]
            "
          >
            {translate("description")}
          </p>

          {/* =================================================
              LLAMADAS A LA ACCIÓN
          ================================================= */}

          <div
            className="
              mt-9 flex flex-col
              items-start gap-5
              sm:mt-10 sm:flex-row
              sm:items-center sm:gap-7
            "
          >
            {/* BOTÓN PRINCIPAL */}

            <Link
              href="/disponibilidad"
              className="
                group/button inline-flex
                min-h-14 items-center
                justify-between gap-7
                rounded-md bg-[#F1D7B3]
                px-6 py-4
                text-[14px] font-semibold
                text-[#19342F]
                no-underline
                shadow-[0_12px_35px_-15px_rgba(0,0,0,0.4)]
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#FFE0B9]
                hover:shadow-[0_18px_40px_-15px_rgba(0,0,0,0.5)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
                motion-reduce:transform-none
              "
            >
              <span>{translate("primaryAction")}</span>

              <ArrowUpRight
                size={19}
                strokeWidth={1.7}
                className="
                  shrink-0
                  transition-transform duration-300
                  group-hover/button:translate-x-0.5
                  group-hover/button:-translate-y-0.5
                "
              />
            </Link>

            {/* ENLACE SECUNDARIO */}

            <Link
              href="/#apartamento"
              className="
                group/link inline-flex
                min-h-12 items-center
                gap-3 border-b
                border-white/70
                text-[14px] font-medium
                text-white no-underline
                transition-colors duration-300
                hover:border-[#F0CCAB]
                hover:text-[#F0CCAB]
                sm:text-[15px]
              "
            >
              {translate("secondaryAction")}

              <ArrowRight
                size={17}
                className="
                  transition-transform duration-300
                  group-hover/link:translate-x-1
                "
              />
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================
          IDENTIFICACIÓN INFERIOR
      ===================================================== */}

      <div
        className="
          pointer-events-none absolute
          bottom-7 right-8
          hidden items-center gap-5
          text-[11px] font-semibold
          uppercase tracking-[0.17em]
          text-[#FFF9EF]/90
          sm:flex
          lg:bottom-9 lg:right-12
          2xl:right-20
        "
      >
        <span>Casa Rocío</span>

        <span
          aria-hidden="true"
          className="
            h-1 w-1 rounded-full
            bg-[#F1D7B3]
          "
        />

        <span>Nerja, Málaga</span>
      </div>
    </section>
  );
}
