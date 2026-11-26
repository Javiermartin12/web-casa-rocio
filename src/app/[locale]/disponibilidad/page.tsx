import AvailabilityHero from "@/components/availability/AvailabilityHero";
import AvailabilityRequestSection from "@/components/availability/AvailabilityRequestSection";
import BookingCTA from "@/components/layout/BookingCTA";
import Footer from "@/components/layout/Footer";

export default function AvailabilityPage() {
  return (
    <main>
      {/* 01 — HERO DE DISPONIBILIDAD */}
      <AvailabilityHero />

      {/* 02 — CALENDARIO Y FORMULARIO */}
      <AvailabilityRequestSection />

      {/* 03 — RESERVAS Y CONTACTO */}
      <BookingCTA />

      {/* 04 — PIE DE PÁGINA */}
      <Footer />
    </main>
  );
}
