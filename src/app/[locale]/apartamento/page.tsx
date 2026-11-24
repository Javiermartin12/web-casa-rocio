import ApartmentDetails from "@/components/apartment/ApartmentDetails";
import ApartmentExploreNerja from "@/components/apartment/ApartmentExploreNerja";
import ApartmentHero from "@/components/apartment/ApartmentHero";
import ApartmentLocationAccess from "@/components/apartment/ApartmentLocationAccess";
import ApartmentPhotoGallery from "@/components/apartment/ApartmentPhotoGallery";
import ApartmentUsefulInfo from "@/components/apartment/ApartmentUsefulInfo";
import BookingCTA from "@/components/layout/BookingCTA";
import Footer from "@/components/layout/Footer";

export default function ApartmentPage() {
  return (
    <main>
      <ApartmentHero />
      <ApartmentDetails />
      <ApartmentPhotoGallery />
      <ApartmentExploreNerja />
      <ApartmentLocationAccess />
      <ApartmentUsefulInfo />
      <BookingCTA />
      <Footer />
    </main>
  );
}
