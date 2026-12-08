"use client";

import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — 05 / UBICACIÓN Y ACCESO
 * Página Apartamento · Next.js + Tailwind CSS 4.
 *
 * Los ocho idiomas se incluyen en el componente sin requerir
 * cambios en messages/*.json.
 *
 * IMPORTANTE: confirmar el teléfono y su uso para WhatsApp con Manuel
 * antes de publicar la web definitiva.
 */

const ADDRESS_FOR_MAP =
  "Calle Sorolla 5, Edificio Morasol, 29780 Nerja, Málaga, España";
const PHONE_NUMBER = "+34658501189";
const PHONE_DISPLAY = "+34 658 50 11 89";

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type LocationCopy = {
  eyebrow: string;
  heading: string;
  headingAccent: string;
  addressTitle: string;
  street: string;
  floor: string;
  whatsapp: string;
  call: string;
  mapTitle: string;
  mapNote: string;
  openMaps: string;
};

const translations: Record<SupportedLocale, LocationCopy> = {
  es: {
    eyebrow: "05 — UBICACIÓN Y ACCESO",
    heading: "Cómo",
    headingAccent: "llegar.",
    addressTitle: "Casa Rocío en Nerja",
    street: "Calle Sorolla, 5 · Edificio Morasol",
    floor: "6.ª planta, puerta 15 · 29780 Nerja (Málaga)",
    whatsapp: "WhatsApp",
    call: "Llamar al",
    mapTitle: "Mapa de Casa Rocío, Calle Sorolla 5, Nerja",
    mapNote: "El mapa señala la dirección del edificio.",
    openMaps: "Abrir en Google Maps",
  },
  en: {
    eyebrow: "05 — LOCATION & DIRECTIONS",
    heading: "How to",
    headingAccent: "get here.",
    addressTitle: "Casa Rocío in Nerja",
    street: "Calle Sorolla, 5 · Edificio Morasol",
    floor: "6th floor, apartment 15 · 29780 Nerja (Málaga)",
    whatsapp: "WhatsApp",
    call: "Call",
    mapTitle: "Map showing Casa Rocío at Calle Sorolla 5, Nerja",
    mapNote: "The map shows the building’s address.",
    openMaps: "Open in Google Maps",
  },
  fr: {
    eyebrow: "05 — LOCALISATION ET ACCÈS",
    heading: "Comment",
    headingAccent: "venir.",
    addressTitle: "Casa Rocío à Nerja",
    street: "Calle Sorolla, 5 · Edificio Morasol",
    floor: "6e étage, appartement 15 · 29780 Nerja (Málaga)",
    whatsapp: "WhatsApp",
    call: "Appeler le",
    mapTitle: "Carte de Casa Rocío, Calle Sorolla 5, Nerja",
    mapNote: "La carte indique l’adresse de l’immeuble.",
    openMaps: "Ouvrir dans Google Maps",
  },
  de: {
    eyebrow: "05 — LAGE UND ANREISE",
    heading: "So finden",
    headingAccent: "Sie uns.",
    addressTitle: "Casa Rocío in Nerja",
    street: "Calle Sorolla, 5 · Edificio Morasol",
    floor: "6. Etage, Apartment 15 · 29780 Nerja (Málaga)",
    whatsapp: "WhatsApp",
    call: "Anrufen:",
    mapTitle: "Karte von Casa Rocío, Calle Sorolla 5, Nerja",
    mapNote: "Die Karte zeigt die Adresse des Gebäudes.",
    openMaps: "In Google Maps öffnen",
  },
  it: {
    eyebrow: "05 — POSIZIONE E COME ARRIVARE",
    heading: "Come",
    headingAccent: "arrivare.",
    addressTitle: "Casa Rocío a Nerja",
    street: "Calle Sorolla, 5 · Edificio Morasol",
    floor: "6° piano, appartamento 15 · 29780 Nerja (Málaga)",
    whatsapp: "WhatsApp",
    call: "Chiama il",
    mapTitle: "Mappa di Casa Rocío, Calle Sorolla 5, Nerja",
    mapNote: "La mappa indica l’indirizzo dell’edificio.",
    openMaps: "Apri in Google Maps",
  },
  pt: {
    eyebrow: "05 — LOCALIZAÇÃO E ACESSO",
    heading: "Como",
    headingAccent: "chegar.",
    addressTitle: "Casa Rocío em Nerja",
    street: "Calle Sorolla, 5 · Edificio Morasol",
    floor: "6.º andar, apartamento 15 · 29780 Nerja (Málaga)",
    whatsapp: "WhatsApp",
    call: "Ligar para",
    mapTitle: "Mapa da Casa Rocío, Calle Sorolla 5, Nerja",
    mapNote: "O mapa indica a morada do edifício.",
    openMaps: "Abrir no Google Maps",
  },
  nl: {
    eyebrow: "05 — LOCATIE EN ROUTE",
    heading: "Zo kom",
    headingAccent: "je er.",
    addressTitle: "Casa Rocío in Nerja",
    street: "Calle Sorolla, 5 · Edificio Morasol",
    floor: "6e verdieping, appartement 15 · 29780 Nerja (Málaga)",
    whatsapp: "WhatsApp",
    call: "Bel",
    mapTitle: "Kaart van Casa Rocío, Calle Sorolla 5, Nerja",
    mapNote: "De kaart toont het adres van het gebouw.",
    openMaps: "Openen in Google Maps",
  },
  pl: {
    eyebrow: "05 — LOKALIZACJA I DOJAZD",
    heading: "Jak do nas",
    headingAccent: "dotrzeć.",
    addressTitle: "Casa Rocío w Nerji",
    street: "Calle Sorolla, 5 · Edificio Morasol",
    floor: "6. piętro, apartament 15 · 29780 Nerja (Málaga)",
    whatsapp: "WhatsApp",
    call: "Zadzwoń:",
    mapTitle: "Mapa lokalizacji Casa Rocío przy Calle Sorolla 5 w Nerji",
    mapNote: "Mapa wskazuje adres budynku.",
    openMaps: "Otwórz w Google Maps",
  },
};

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export default function ApartmentLocationAccess() {
  const currentLocale = useLocale();
  const language = currentLocale.split("-")[0].toLowerCase();
  const locale: SupportedLocale =
    language in translations ? (language as SupportedLocale) : "es";
  const t = translations[locale];

  const encodedAddress = encodeURIComponent(ADDRESS_FOR_MAP);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedAddress}&z=15&output=embed&hl=${locale}`;
  const whatsAppUrl = `https://wa.me/${PHONE_NUMBER.replace(/\D/g, "")}`;

  return (
    <section
      id="ubicacion-acceso"
      aria-labelledby="apartment-access-title"
      className="bg-[#F7F4EE] py-16 text-[#253B33] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-400 px-6 sm:px-10 lg:px-20">
        <p className="text-xs font-semibold uppercase tracking-[0.23em] text-[#AD7659]">
          {t.eyebrow}
        </p>

        <h2
          id="apartment-access-title"
          className="mt-5 font-serif text-5xl leading-tight font-normal tracking-tight sm:text-6xl"
        >
          {t.heading}{" "}
          <em className="font-normal text-[#B77B61]">{t.headingAccent}</em>
        </h2>

        <div className="mt-9 flex flex-col gap-7 border-l-4 border-[#B77B61] bg-[#ECE3D3] px-6 py-7 sm:px-9 sm:py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-[#253B33] sm:text-xl">
              {t.addressTitle}
            </h3>
            <address className="mt-3 not-italic text-sm leading-7 text-[#53645C] sm:text-base">
              <span className="block">{t.street}</span>
              <span className="block">{t.floor}</span>
            </address>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-2 bg-[#29443B] px-5 py-3 text-sm font-semibold text-[#FAF7F0] transition-colors duration-300 hover:bg-[#38584C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
            >
              {t.whatsapp}
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none">
                <ArrowUpRight />
              </span>
            </a>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex min-h-12 items-center justify-center border border-[#29443B] px-5 py-3 text-sm font-medium text-[#29443B] transition-colors duration-300 hover:bg-[#29443B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
            >
              {t.call} {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <div className="mt-4 overflow-hidden bg-[#E2E6E1]">
          <iframe
            title={t.mapTitle}
            src={mapEmbedUrl}
            className="block h-90 w-full border-0 sm:h-105 lg:h-115"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-[#738079]">
          <p>{t.mapNote}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors duration-300 hover:text-[#29443B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
          >
            {t.openMaps}
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
