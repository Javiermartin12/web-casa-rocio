import type { Metadata } from "next";

import BookingCTA from "@/components/layout/BookingCTA";
import Footer from "@/components/layout/Footer";
import DiscoverNerjaCoastalDay from "@/components/nerja/DiscoverNerjaCoastalDay";
import DiscoverNerjaFrigiliana from "@/components/nerja/DiscoverNerjaFrigiliana";
import DiscoverNerjaHero from "@/components/nerja/DiscoverNerjaHero";
import DiscoverNerjaIntro from "@/components/nerja/DiscoverNerjaIntro";
import DiscoverNerjaPlaces from "@/components/nerja/DiscoverNerjaPlaces";
import DiscoverNerjaThreeMoments from "@/components/nerja/DiscoverNerjaThreeMoments";
import DiscoverNerjaUsefulLinks from "@/components/nerja/DiscoverNerjaUsefulLinks";

/* =========================================================
   CASA ROCÍO — SEO DE «DESCUBRE NERJA»
   La URL base (metadataBase) se hereda de [locale]/layout.tsx.
========================================================= */

const seo = {
  es: {
    title: "Qué ver y hacer en Nerja | Casa Rocío",
    description:
      "Descubre qué ver en Nerja: Balcón de Europa, Cueva de Nerja, playas, Maro y Frigiliana. Ideas para disfrutar tu estancia en Casa Rocío.",
  },
  en: {
    title: "Things to do in Nerja | Casa Rocío",
    description:
      "Explore Nerja's Balcón de Europa, caves, beaches, Maro and Frigiliana. Find ideas for enjoying the coast during your stay at Casa Rocío.",
  },
  fr: {
    title: "Que voir et faire à Nerja | Casa Rocío",
    description:
      "Découvrez Nerja : Balcón de Europa, grottes, plages, Maro et Frigiliana. Des idées de visites pendant votre séjour à Casa Rocío.",
  },
  de: {
    title: "Nerja entdecken: Sehenswürdigkeiten | Casa Rocío",
    description:
      "Entdecke Nerja mit dem Balcón de Europa, den Höhlen, Stränden, Maro und Frigiliana. Ausflugsideen für deinen Aufenthalt in Casa Rocío.",
  },
  it: {
    title: "Cosa vedere e fare a Nerja | Casa Rocío",
    description:
      "Scopri Nerja: Balcón de Europa, grotte, spiagge, Maro e Frigiliana. Idee per vivere la costa durante il soggiorno a Casa Rocío.",
  },
  pt: {
    title: "O que ver e fazer em Nerja | Casa Rocío",
    description:
      "Descubra Nerja: Balcón de Europa, grutas, praias, Maro e Frigiliana. Sugestões para aproveitar a sua estadia na Casa Rocío.",
  },
  nl: {
    title: "Wat te doen in Nerja | Casa Rocío",
    description:
      "Ontdek Nerja: Balcón de Europa, grotten, stranden, Maro en Frigiliana. Tips voor uitstapjes tijdens je verblijf bij Casa Rocío.",
  },
  pl: {
    title: "Co zobaczyć i co robić w Nerji | Casa Rocío",
    description: "Odkryj Nerję: Balcón de Europa, jaskinie, plaże, Maro i Frigiliana. Zaplanuj pobyt w Casa Rocío.",
  },
} as const;

type Locale = keyof typeof seo;
type PageProps = { params: Promise<{ locale: string }> };

const alternateLanguages = {
  "es-ES": "/nerja",
  "en-GB": "/en/nerja",
  "fr-FR": "/fr/nerja",
  "de-DE": "/de/nerja",
  "it-IT": "/it/nerja",
  "pt-PT": "/pt/nerja",
  "nl-NL": "/nl/nerja",
  "pl-PL": "/pl/nerja",
  "x-default": "/nerja",
};

const openGraphLocales: Record<Locale, string> = {
  es: "es_ES",
  en: "en_GB",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
  pt: "pt_PT",
  nl: "nl_NL",
  pl: "pl_PL",
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const language: Locale = locale in seo ? (locale as Locale) : "es";
  const { title, description } = seo[language];
  const pathname = language === "es" ? "/nerja" : `/${language}/nerja`;

  return {
    // Evita duplicar «Casa Rocío» si el layout usa una plantilla de título.
    title: { absolute: title },
    description,
    alternates: {
      canonical: pathname,
      languages: alternateLanguages,
    },
    openGraph: {
      type: "website",
      siteName: "Casa Rocío",
      title,
      description,
      url: pathname,
      locale: openGraphLocales[language],
      alternateLocale: Object.values(openGraphLocales)
        .filter((value) => value !== openGraphLocales[language]),
      images: [
        {
          url: "https://casarociodenerja.com/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: "Casa Rocío · Nerja, Málaga",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://casarociodenerja.com/opengraph-image.jpg"],
    },
  };
}

/* =========================================================
   CONTENIDO ORIGINAL: COMPONENTES SIN CAMBIOS
========================================================= */

export default function DiscoverNerjaPage() {
  return (
    <main>
      <DiscoverNerjaHero />
      <DiscoverNerjaIntro />
      <DiscoverNerjaPlaces />
      <DiscoverNerjaCoastalDay />
      <DiscoverNerjaThreeMoments />
      <DiscoverNerjaFrigiliana />
      <DiscoverNerjaUsefulLinks />
      <BookingCTA />
      <Footer />
    </main>
  );
}
