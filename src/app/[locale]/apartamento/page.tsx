import ApartmentDetails from "@/components/apartment/ApartmentDetails";
import ApartmentHero from "@/components/apartment/ApartmentHero";
import ApartmentPhotoGallery from "@/components/apartment/ApartmentPhotoGallery";
import BookingCTA from "@/components/layout/BookingCTA";
import Footer from "@/components/layout/Footer";

export default function ApartmentPage() {
  return (
    <main>
      <ApartmentHero />
      <ApartmentDetails />
      <ApartmentPhotoGallery />
      <BookingCTA />
      <Footer />
    </main>
  );
}
