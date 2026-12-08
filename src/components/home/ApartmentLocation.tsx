"use client";

import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — UBICACIÓN EN LA HOME
 *
 * Ocho idiomas: es, en, fr, de, it, nl, pl y pt.
 * Ubicación pública: C/ Sorolla 5, 29780 Nerja (Málaga).
 *
 * La Home utiliza un bloque editorial con el mapa como protagonista.
 * La página «Apartamento» muestra la misma dirección pública.
 * El mapa señala el edificio, no la puerta interior.
 */

const MAP_QUERY = "Calle Sorolla 5, 29780 Nerja, Málaga, España";
const ADDRESS_STREET = "C/ Sorolla 5";

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "nl" | "pl" | "pt";

interface Copy {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  locationLabel: string;
  addressTitle: string;
  addressDetail: string;
  action: string;
  mapTitle: string;
}

// Tipado exhaustivo: si falta uno de los ocho idiomas, TypeScript lo señalará.
const copies: Record<SupportedLocale, Copy> = {
  es: {
    eyebrow: "03 — DÓNDE ESTAMOS",
    title: "Todo empieza en",
    accent: "Casa Rocío.",
    description:
      "Encuentra el apartamento y prepara tu llegada. Consulta su ubicación en el mapa y descubre cómo llegar directamente a Casa Rocío.",
    locationLabel: "DIRECCIÓN DEL APARTAMENTO",
    addressTitle: "Apartamento Casa Rocío de Nerja",
    addressDetail: "29780 Nerja (Málaga)",
    action: "CÓMO LLEGAR",
    mapTitle: "Ubicación de Casa Rocío en Calle Sorolla 5, Nerja",
  },
  en: {
    eyebrow: "03 — FIND US",
    title: "It all starts at",
    accent: "Casa Rocío.",
    description:
      "Find the apartment and plan your arrival. Explore its location on the map and get directions straight to Casa Rocío.",
    locationLabel: "APARTMENT ADDRESS",
    addressTitle: "Casa Rocío de Nerja Apartment",
    addressDetail: "29780 Nerja (Málaga)",
    action: "GET DIRECTIONS",
    mapTitle: "Casa Rocío location at Calle Sorolla 5, Nerja",
  },
  fr: {
    eyebrow: "03 — NOUS TROUVER",
    title: "Tout commence à",
    accent: "Casa Rocío.",
    description:
      "Repérez l’appartement et préparez votre arrivée. Consultez son emplacement sur la carte et obtenez votre itinéraire jusqu’à Casa Rocío.",
    locationLabel: "ADRESSE DE L’APPARTEMENT",
    addressTitle: "Appartement Casa Rocío de Nerja",
    addressDetail: "29780 Nerja (Málaga)",
    action: "OBTENIR L’ITINÉRAIRE",
    mapTitle: "Emplacement de Casa Rocío, Calle Sorolla 5, Nerja",
  },
  de: {
    eyebrow: "03 — SO FINDEN SIE UNS",
    title: "Alles beginnt in",
    accent: "Casa Rocío.",
    description:
      "Finden Sie das Apartment und planen Sie Ihre Anreise. Sehen Sie sich die Lage auf der Karte an und lassen Sie sich direkt zu Casa Rocío führen.",
    locationLabel: "ADRESSE DES APARTMENTS",
    addressTitle: "Ferienwohnung Casa Rocío de Nerja",
    addressDetail: "29780 Nerja (Málaga)",
    action: "ROUTE ANZEIGEN",
    mapTitle: "Lage von Casa Rocío, Calle Sorolla 5, Nerja",
  },
  it: {
    eyebrow: "03 — DOVE SIAMO",
    title: "Tutto inizia a",
    accent: "Casa Rocío.",
    description:
      "Trova l’appartamento e organizza il tuo arrivo. Consulta la posizione sulla mappa e ottieni le indicazioni per raggiungere Casa Rocío.",
    locationLabel: "INDIRIZZO DELL’APPARTAMENTO",
    addressTitle: "Appartamento Casa Rocío de Nerja",
    addressDetail: "29780 Nerja (Málaga)",
    action: "INDICAZIONI STRADALI",
    mapTitle: "Posizione di Casa Rocío, Calle Sorolla 5, Nerja",
  },
  nl: {
    eyebrow: "03 — WAAR VIND JE ONS",
    title: "Alles begint bij",
    accent: "Casa Rocío.",
    description:
      "Vind het appartement en plan je aankomst. Bekijk de locatie op de kaart en vraag een routebeschrijving naar Casa Rocío op.",
    locationLabel: "ADRES VAN HET APPARTEMENT",
    addressTitle: "Appartement Casa Rocío de Nerja",
    addressDetail: "29780 Nerja (Málaga)",
    action: "ROUTEBESCHRIJVING",
    mapTitle: "Locatie van Casa Rocío, Calle Sorolla 5, Nerja",
  },
  pl: {
    eyebrow: "03 — GDZIE NAS ZNALEŹĆ",
    title: "Wszystko zaczyna się w",
    accent: "Casa Rocío.",
    description:
      "Znajdź apartament i zaplanuj przyjazd. Sprawdź jego położenie na mapie i wyznacz trasę bezpośrednio do Casa Rocío.",
    locationLabel: "ADRES APARTAMENTU",
    addressTitle: "Apartament Casa Rocío de Nerja",
    addressDetail: "29780 Nerja (Málaga)",
    action: "WYZNACZ TRASĘ",
    mapTitle: "Lokalizacja Casa Rocío przy Calle Sorolla 5 w Nerja",
  },
  pt: {
    eyebrow: "03 — ONDE ESTAMOS",
    title: "Tudo começa na",
    accent: "Casa Rocío.",
    description:
      "Encontre o apartamento e prepare a sua chegada. Consulte a localização no mapa e obtenha indicações para chegar diretamente à Casa Rocío.",
    locationLabel: "MORADA DO APARTAMENTO",
    addressTitle: "Apartamento Casa Rocío de Nerja",
    addressDetail: "29780 Nerja (Málaga)",
    action: "COMO CHEGAR",
    mapTitle: "Localização da Casa Rocío, Calle Sorolla 5, Nerja",
  },
};

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      <path
        d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ApartmentLocation() {
  const locale = useLocale().split("-")[0].toLowerCase();
  const t = Object.prototype.hasOwnProperty.call(copies, locale)
    ? copies[locale as SupportedLocale]
    : copies.es;

  const encodedQuery = encodeURIComponent(MAP_QUERY);
  const embedUrl = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;

  return (
    <section
      id="ubicacion"
      aria-labelledby="apartment-location-title"
      className="relative isolate overflow-hidden bg-[#F4F0E9] text-[#183A32]"
    >
      <div className="mx-auto grid w-full max-w-[1900px] lg:min-h-svh lg:grid-cols-[minmax(0,0.93fr)_minmax(0,1.07fr)]">
        {/* TEXTO: COMPACTO Y CENTRADO EN EL APARTAMENTO */}
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:px-[clamp(48px,6vw,112px)] lg:py-16">
          <div className="max-w-152.5">
            <div className="flex items-center gap-4">
              <span className="h-px w-9 bg-[#BC7B5C]" aria-hidden="true" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A56A4E] sm:text-xs">
                {t.eyebrow}
              </p>
            </div>

            <h2
              id="apartment-location-title"
              className="mt-8 font-serif text-[clamp(3.25rem,5vw,6.5rem)] font-normal leading-[0.99] tracking-[-0.045em]"
            >
              {t.title}
              <span className="block italic text-[#BD795A]">{t.accent}</span>
            </h2>

            <p className="mt-8 max-w-122.5 text-[15px] leading-[1.85] text-[#54655E] sm:text-[17px]">
              {t.description}
            </p>

            <div className="mt-10 border-y border-[#C9C3B8] py-6 sm:mt-12">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AD7D61]">
                {t.locationLabel}
              </p>

              <div className="mt-4 flex items-start gap-3">
                <span className="mt-1">
                  <PinIcon />
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-xl leading-tight sm:text-2xl">
                    {t.addressTitle}
                  </p>
                  <p className="mt-1.5 text-[15px] font-medium text-[#3D544C]">
                    {ADDRESS_STREET}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#66756C]">
                    {t.addressDetail}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex min-h-13 items-center gap-5 border-b border-[#183A32] pb-3 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 hover:border-[#BD795A] hover:text-[#BD795A] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {t.action}
              <span className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                <ArrowIcon />
              </span>
            </a>
          </div>
        </div>

        {/* MAPA INTEGRADO: SOLO LA LOCALIZACIÓN, SIN DUPLICAR EL BLOQUE DE APARTAMENTO */}
        <div className="relative min-h-102.5 overflow-hidden bg-[#DDDCD3] sm:min-h-130 lg:min-h-svh">
          <iframe
            title={t.mapTitle}
            src={embedUrl}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
