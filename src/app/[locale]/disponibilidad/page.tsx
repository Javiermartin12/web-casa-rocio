import type { Metadata } from "next";

import AvailabilityHero from "@/components/availability/AvailabilityHero";
import AvailabilityRequestSection from "@/components/availability/AvailabilityRequestSection";
import Footer from "@/components/layout/Footer";

/* =========================================================
   CASA ROCÍO — SEO DE LA PÁGINA «DISPONIBILIDAD»

   La URL base (metadataBase) se hereda de
   src/app/[locale]/layout.tsx.
   No se modifica la lógica del calendario ni del formulario.
========================================================= */

const seo = {
  es: {
    title: "Consultar disponibilidad en Nerja | Casa Rocío",
    description:
      "Consulta las fechas de tu próxima estancia en Casa Rocío, un apartamento vacacional en Nerja, y envíanos tu solicitud. Reserva sujeta a confirmación.",
    ogLocale: "es_ES",
  },
  en: {
    title: "Check availability in Nerja | Casa Rocío",
    description:
      "Enquire about dates for your stay at Casa Rocío, a holiday apartment in Nerja. Send us your request; bookings are subject to confirmation.",
    ogLocale: "en_GB",
  },
  fr: {
    title: "Consulter les disponibilités à Nerja | Casa Rocío",
    description:
      "Consultez les dates de votre prochain séjour à Casa Rocío, appartement de vacances à Nerja, et envoyez votre demande. Sous réserve de confirmation.",
    ogLocale: "fr_FR",
  },
  de: {
    title: "Verfügbarkeit in Nerja anfragen | Casa Rocío",
    description:
      "Frage deinen Aufenthalt in Casa Rocío, einer Ferienwohnung in Nerja, an. Wähle deine Reisedaten und sende eine unverbindliche Anfrage.",
    ogLocale: "de_DE",
  },
  it: {
    title: "Verifica disponibilità a Nerja | Casa Rocío",
    description:
      "Consulta le date per il tuo soggiorno a Casa Rocío, appartamento vacanze a Nerja, e invia la tua richiesta. Prenotazione soggetta a conferma.",
    ogLocale: "it_IT",
  },
  pt: {
    title: "Consultar disponibilidade em Nerja | Casa Rocío",
    description:
      "Consulte as datas para a sua estadia na Casa Rocío, apartamento de férias em Nerja, e envie o seu pedido. Reserva sujeita a confirmação.",
    ogLocale: "pt_PT",
  },
  nl: {
    title: "Beschikbaarheid in Nerja bekijken | Casa Rocío",
    description:
      "Vraag een verblijf aan bij Casa Rocío, een vakantieappartement in Nerja. Selecteer je reisdata en stuur een aanvraag; boekingen worden eerst bevestigd.",
    ogLocale: "nl_NL",
  },
  pl: {
    title: "Zarezerwuj pobyt w Nerji | Casa Rocío",
    description: "Sprawdź dostępność apartamentu Casa Rocío w Nerji i wyślij zapytanie bezpośrednio do właściciela. Rezerwacja wymaga potwierdzenia.",
    ogLocale: "pl_PL",
  },
} as const;

type Locale = keyof typeof seo;
type PageProps = { params: Promise<{ locale: string }> };

const alternateLanguages = {
  "es-ES": "/disponibilidad",
  "en-GB": "/en/disponibilidad",
  "fr-FR": "/fr/disponibilidad",
  "de-DE": "/de/disponibilidad",
  "it-IT": "/it/disponibilidad",
  "pt-PT": "/pt/disponibilidad",
  "nl-NL": "/nl/disponibilidad",
  "pl-PL": "/pl/disponibilidad",
  "x-default": "/disponibilidad",
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const language: Locale = locale in seo ? (locale as Locale) : "es";
  const { title, description, ogLocale } = seo[language];
  const pathname = language === "es" ? "/disponibilidad" : `/${language}/disponibilidad`;

  return {
    // El título completo evita duplicar «Casa Rocío» con el template del layout.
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
      locale: ogLocale,
      alternateLocale: Object.values(seo)
        .map((item) => item.ogLocale)
        .filter((value) => value !== ogLocale),
      images: [
        {
          url: "https://casarociodenerja.com/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: "Casa Rocío · Apartamento vacacional en Nerja",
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
   CONTENIDO DE LA PÁGINA — SIN CAMBIOS EN COMPONENTES
========================================================= */

export default function AvailabilityPage() {
  return (
    <>
      <main>
        {/* 01 — HERO DE DISPONIBILIDAD */}
        <AvailabilityHero />

        {/* 02 — CALENDARIO Y FORMULARIO */}
        <AvailabilityRequestSection />
      </main>

      {/* 04 — PIE DE PÁGINA */}
      <Footer />
    </>
  );
}
