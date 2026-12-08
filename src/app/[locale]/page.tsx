import CasaRocioJsonLd from "@/components/seo/CasaRocioJsonLd";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import HomeHero from "@/components/home/HomeHero";
import ApartmentIntro from "@/components/home/ApartmentIntro";
import ApartmentGallery from "@/components/home/ApartmentGallery";
import ApartmentLocation from "@/components/home/ApartmentLocation";
import GuestReviews from "@/components/home/GuestReviews";
import BookingCTA from "@/components/layout/BookingCTA";
import Footer from "@/components/layout/Footer";

/* =========================================================
   CASA ROCÍO — HOME

   El layout [locale]/layout.tsx ya define el título, la
   descripción, Open Graph y Twitter en los ocho idiomas.

   Aquí añadimos únicamente la URL canónica y las versiones
   lingüísticas de la portada, evitando duplicar metadatos.
========================================================= */

type Props = {
  params: Promise<{ locale: string }>;
};

const homeLanguages = {
  "es-ES": "/",
  "en-GB": "/en",
  "fr-FR": "/fr",
  "de-DE": "/de",
  "it-IT": "/it",
  "pt-PT": "/pt",
  "nl-NL": "/nl",
  "pl-PL": "/pl",
  "x-default": "/",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    alternates: {
      canonical: locale === "es" ? "/" : `/${locale}`,
      languages: homeLanguages,
    },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
    <>
      <main className="min-h-screen bg-background">
        <CasaRocioJsonLd home />
        <HomeHero />
        <ApartmentIntro />
        <ApartmentGallery />
        <ApartmentLocation />
        <GuestReviews />
        <BookingCTA />
      </main>
      <Footer />
    </>
  );
}
