import BookingCTA from "@/components/layout/BookingCTA";
import Footer from "@/components/layout/Footer";
import DiscoverNerjaCoastalDay from "@/components/nerja/DiscoverNerjaCoastalDay";
import DiscoverNerjaHero from "@/components/nerja/DiscoverNerjaHero";
import DiscoverNerjaIntro from "@/components/nerja/DiscoverNerjaIntro";
import DiscoverNerjaPlaces from "@/components/nerja/DiscoverNerjaPlaces";

export default function DiscoverNerjaPage() {
  return (
    <main>
      <DiscoverNerjaHero />
      <DiscoverNerjaIntro />
      <DiscoverNerjaPlaces />
      <DiscoverNerjaCoastalDay />
      <BookingCTA />
      <Footer />
    </main>
  );
}
