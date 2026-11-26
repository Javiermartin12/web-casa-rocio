import AvailabilityHero from "@/components/availability/AvailabilityHero";
import BookingCTA from "@/components/layout/BookingCTA";
import Footer from "@/components/layout/Footer";
import React from "react";

function page() {
  return (
    <main>
      <AvailabilityHero />
      <BookingCTA />
      <Footer />
    </main>
  );
}

export default page;
