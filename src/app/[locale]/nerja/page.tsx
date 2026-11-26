import BookingCTA from "@/components/layout/BookingCTA";
import Footer from "@/components/layout/Footer";
import DiscoverNerjaCoastalDay from "@/components/nerja/DiscoverNerjaCoastalDay";
import DiscoverNerjaFrigiliana from "@/components/nerja/DiscoverNerjaFrigiliana";
import DiscoverNerjaHero from "@/components/nerja/DiscoverNerjaHero";
import DiscoverNerjaIntro from "@/components/nerja/DiscoverNerjaIntro";
import DiscoverNerjaPlaces from "@/components/nerja/DiscoverNerjaPlaces";
import DiscoverNerjaThreeMoments from "@/components/nerja/DiscoverNerjaThreeMoments";
import DiscoverNerjaUsefulLinks from "@/components/nerja/DiscoverNerjaUsefulLinks";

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
