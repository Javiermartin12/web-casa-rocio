"use client";

import Link from "next/link";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — CTA FINAL
 * - Mantiene la composición y el diseño original.
 * - Textos completos para los ocho idiomas del proyecto.
 * - Enlace a la ruta real /[locale]/disponibilidad.
 */

type Locale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type Copy = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  overline: string;
  button: string;
  footnote: string;
};

const copies: Record<Locale, Copy> = {
  es: {
    eyebrow: "05 — DISPONIBILIDAD Y RESERVAS",
    title: "¿Nos vemos pronto",
    accent: "en Casa Rocío?",
    description:
      "Consulta las fechas disponibles y envía tu solicitud para tu próxima estancia en Casa Rocío.",
    overline: "TU PRÓXIMA ESCAPADA",
    button: "Consultar disponibilidad",
    footnote: "CASA ROCÍO · NERJA",
  },
  en: {
    eyebrow: "05 — AVAILABILITY & BOOKINGS",
    title: "See you soon",
    accent: "at Casa Rocío?",
    description:
      "Check available dates and send an enquiry for your next stay at Casa Rocío.",
    overline: "YOUR NEXT GETAWAY",
    button: "Check availability",
    footnote: "CASA ROCÍO · NERJA",
  },
  fr: {
    eyebrow: "05 — DISPONIBILITÉS ET RÉSERVATIONS",
    title: "À bientôt",
    accent: "à Casa Rocío ?",
    description:
      "Consultez les dates disponibles et envoyez votre demande pour votre prochain séjour à Casa Rocío.",
    overline: "VOTRE PROCHAINE ESCAPADE",
    button: "Voir les disponibilités",
    footnote: "CASA ROCÍO · NERJA",
  },
  de: {
    eyebrow: "05 — VERFÜGBARKEIT & BUCHUNG",
    title: "Bis bald",
    accent: "in Casa Rocío?",
    description:
      "Prüfen Sie verfügbare Termine und senden Sie eine Anfrage für Ihren nächsten Aufenthalt in Casa Rocío.",
    overline: "IHRE NÄCHSTE AUSZEIT",
    button: "Verfügbarkeit prüfen",
    footnote: "CASA ROCÍO · NERJA",
  },
  it: {
    eyebrow: "05 — DISPONIBILITÀ E PRENOTAZIONI",
    title: "Ci vediamo presto",
    accent: "a Casa Rocío?",
    description:
      "Consulta le date disponibili e invia una richiesta per il tuo prossimo soggiorno a Casa Rocío.",
    overline: "LA TUA PROSSIMA VACANZA",
    button: "Verifica disponibilità",
    footnote: "CASA ROCÍO · NERJA",
  },
  pt: {
    eyebrow: "05 — DISPONIBILIDADE E RESERVAS",
    title: "Até breve",
    accent: "na Casa Rocío?",
    description:
      "Consulte as datas disponíveis e envie o seu pedido para a próxima estadia na Casa Rocío.",
    overline: "A SUA PRÓXIMA ESCAPADINHA",
    button: "Consultar disponibilidade",
    footnote: "CASA ROCÍO · NERJA",
  },
  nl: {
    eyebrow: "05 — BESCHIKBAARHEID & RESERVEREN",
    title: "Tot snel",
    accent: "bij Casa Rocío?",
    description:
      "Bekijk de beschikbare data en stuur een aanvraag voor je volgende verblijf bij Casa Rocío.",
    overline: "JE VOLGENDE VAKANTIE",
    button: "Bekijk beschikbaarheid",
    footnote: "CASA ROCÍO · NERJA",
  },
  pl: {
    eyebrow: "05 — DOSTĘPNOŚĆ I REZERWACJE",
    title: "Do zobaczenia wkrótce",
    accent: "w Casa Rocío?",
    description:
      "Sprawdź dostępne terminy i wyślij zapytanie o kolejny pobyt w Casa Rocío.",
    overline: "TWÓJ NASTĘPNY WYJAZD",
    button: "Sprawdź dostępność",
    footnote: "CASA ROCÍO · NERJA",
  },
};

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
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

type BookingCTAProps = {
  /** Permite anular la ruta predeterminada /[locale]/disponibilidad. */
  availabilityHref?: string;
};

export default function BookingCTA({ availabilityHref }: BookingCTAProps) {
  const locale = useLocale().split("-")[0].toLowerCase();
  const t = copies[locale as Locale] ?? copies.es;
  const href = availabilityHref ?? `/${locale}/disponibilidad`;

  return (
    <section
      id="reservas"
      aria-labelledby="booking-cta-title"
      className="w-full bg-[#FAF8F4] px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-18"
    >
      {/* Franja verde centrada y enmarcada por fondo blanco roto. */}
      <div className="relative isolate mx-auto w-full max-w-[1600px] overflow-hidden border-l-4 border-[#B9826A] bg-[#294138] text-[#FAF7F0]">
        {/* Arcos sutiles del sketch, sin añadir altura al componente. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-52 size-97.5 rounded-full border border-white/7.5 sm:size-115 lg:-right-28 lg:-top-56"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 -top-56 size-97.5 rounded-full border border-white/4.5 sm:size-115 lg:-right-40 lg:-top-60"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-9 px-7 py-11 sm:px-12 sm:py-12 lg:min-h-87.5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,370px)] lg:gap-10 lg:px-14 lg:py-12 xl:gap-14 xl:px-[clamp(64px,5.5vw,94px)]">
          {/* Columna izquierda: tipografía editorial menos sobredimensionada. */}
          <div className="min-w-0">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="h-px w-9 shrink-0 bg-[#DAB9A3]/75 sm:w-10"
              />
              <p className="text-[10px] font-semibold uppercase tracking-[0.21em] text-[#E9BBA2] sm:text-[11px]">
                {t.eyebrow}
              </p>
            </div>

            <h2
              id="booking-cta-title"
              className="mt-6 font-serif text-[clamp(2.35rem,3.0vw,3.55rem)] font-normal leading-[1.09] tracking-[-0.045em] text-balance lg:text-pretty"
            >
              {t.title}{" "}
              <em className="font-normal text-[#D6A48C]">{t.accent}</em>
            </h2>

            <p className="mt-5 max-w-150 text-[14px] leading-[1.75] text-[#F6F3ED]/90 sm:text-[15px] lg:max-w-152.5 lg:text-[16px]">
              {t.description}
            </p>
          </div>

          {/* Columna derecha: acción de reservas. */}
          <div className="min-w-0 lg:justify-self-stretch">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.21em] text-[#E9BBA2] sm:text-[11px]">
              {t.overline}
            </p>

            <Link
              href={href}
              className="group flex min-h-17.5 w-full items-center justify-between gap-5 bg-[#F1DFC1] px-6 py-4 text-[14px] font-semibold text-[#20372F] transition-[background-color,box-shadow] duration-300 hover:bg-[#F8E8CB] hover:shadow-[0_12px_24px_rgba(0,0,0,0.10)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:px-7"
            >
              <span>{t.button}</span>
              <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none">
                <ArrowUpRight />
              </span>
            </Link>

            <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.19em] text-[#F4F0E8]/75">
              {t.footnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
