import CasaRocioJsonLd from "@/components/seo/CasaRocioJsonLd";
import ApartmentDetails from "@/components/apartment/ApartmentDetails";
import ApartmentHero from "@/components/apartment/ApartmentHero";
import ApartmentLocationAccess from "@/components/apartment/ApartmentLocationAccess";
import ApartmentPhotoGallery from "@/components/apartment/ApartmentPhotoGallery";
import ApartmentUsefulInfo from "@/components/apartment/ApartmentUsefulInfo";
import BookingCTA from "@/components/layout/BookingCTA";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { getApartmentMetadata } from "@/lib/apartment-metadata";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getApartmentMetadata(locale);
}
export default function ApartmentPage() {
  return (
    <main>
        <CasaRocioJsonLd />
      <ApartmentHero />
      <ApartmentPhotoGallery />
      <ApartmentDetails />
      <ApartmentUsefulInfo />
      <ApartmentLocationAccess />

      <BookingCTA />
      <Footer />
    </main>
  );
}
