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
========================================================= */

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

/* =========================================================
   PÁGINA PRINCIPAL
========================================================= */

export default async function Home({ params }: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
    <main className="min-h-screen bg-background">
      {/* ===============================================
          01 — PORTADA PRINCIPAL
      =============================================== */}

      <HomeHero />

      {/* ===============================================
          02 — PRESENTACIÓN DEL APARTAMENTO
      =============================================== */}

      <ApartmentIntro />

      <ApartmentGallery />
      <ApartmentLocation />
      <GuestReviews />

      <BookingCTA />
      <Footer />
    </main>
  );
}
