import type { Metadata } from "next";

/**
 * Casa Rocío — Metadatos SEO de la página Apartamento.
 *
 * Se utiliza desde src/app/[locale]/apartamento/page.tsx.
 * No incluye URL canónica: se añadirá al confirmar el dominio público.
 */
const translations = {
  es: {
    title: "El apartamento en Nerja",
    description:
      "Conoce Casa Rocío: apartamento vacacional en Nerja para hasta cuatro huéspedes, con dos dormitorios, terraza privada y piscina de temporada. Descubre sus espacios.",
    ogLocale: "es_ES",
  },
  en: {
    title: "Holiday apartment in Nerja",
    description:
      "Explore Casa Rocío, a holiday apartment in Nerja for up to four guests, with two bedrooms, a private terrace and a seasonal swimming pool.",
    ogLocale: "en_GB",
  },
  fr: {
    title: "Appartement de vacances à Nerja",
    description:
      "Découvrez Casa Rocío, un appartement de vacances à Nerja pour quatre personnes maximum, avec deux chambres, une terrasse privée et une piscine saisonnière.",
    ogLocale: "fr_FR",
  },
  de: {
    title: "Ferienwohnung in Nerja",
    description:
      "Entdecken Sie Casa Rocío, eine Ferienwohnung in Nerja für bis zu vier Gäste mit zwei Schlafzimmern, privater Terrasse und saisonalem Pool.",
    ogLocale: "de_DE",
  },
  it: {
    title: "Appartamento vacanze a Nerja",
    description:
      "Scopri Casa Rocío, un appartamento vacanze a Nerja per un massimo di quattro ospiti, con due camere da letto, terrazza privata e piscina stagionale.",
    ogLocale: "it_IT",
  },
  pt: {
    title: "Apartamento de férias em Nerja",
    description:
      "Conheça a Casa Rocío, um apartamento de férias em Nerja para até quatro hóspedes, com dois quartos, terraço privado e piscina sazonal.",
    ogLocale: "pt_PT",
  },
  nl: {
    title: "Vakantieappartement in Nerja",
    description:
      "Ontdek Casa Rocío, een vakantieappartement in Nerja voor maximaal vier gasten, met twee slaapkamers, een privéterras en een seizoensgebonden zwembad.",
    ogLocale: "nl_NL",
  },
} as const;

export function getApartmentMetadata(locale: string): Metadata {
  const key = locale.split("-")[0] as keyof typeof translations;
  const selected = translations[key] ?? translations.es;

  return {
    // El layout añade automáticamente « | Casa Rocío».
    title: selected.title,
    description: selected.description,
    openGraph: {
      title: `${selected.title} | Casa Rocío`,
      description: selected.description,
      siteName: "Casa Rocío",
      locale: selected.ogLocale,
      type: "website",
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: "Casa Rocío, apartamento vacacional en Nerja",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${selected.title} | Casa Rocío`,
      description: selected.description,
      images: ["/opengraph-image.jpg"],
    },
  };
}
