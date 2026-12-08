"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { privacyPolicyReady } from "@/config/legal";
import AvailabilityCalendar, {
  type AvailabilityDateSelection,
} from "./AvailabilityCalendar";
import AvailabilityForm from "./AvailabilityForm";

/**
 * CASA ROCÍO — RESERVA DIRECTA, CALENDARIO Y FORMULARIO
 * src/components/availability/AvailabilityRequestSection.tsx
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";
type SectionCopy = {
  eyebrow: string;
  first: string;
  accent: string;
  description: string;
  benefits: [string, string, string, string];
};

const translations = {
  es: {
    eyebrow: "01 — RESERVA DIRECTA",
    first: "Reserva",
    accent: "con nosotros.",
    description:
      "Elige tus fechas en el calendario y consulta directamente con el propietario el precio y las condiciones de tu estancia. También puedes escribirnos si tienes alguna pregunta.",
    benefits: [
      "Trato directo con el propietario",
      "Consulta nuestro precio directo",
      "El mismo servicio",
      "La misma calidad que en Booking y Airbnb",
    ],
  },
  en: {
    eyebrow: "01 — DIRECT BOOKING",
    first: "Book",
    accent: "with us.",
    description:
      "Choose your dates in the calendar and ask the owner directly about the price and terms of your stay. You can also get in touch if you have any questions.",
    benefits: [
      "Direct contact with the owner",
      "Ask about our direct booking rate",
      "The same service",
      "The same quality as on Booking and Airbnb",
    ],
  },
  fr: {
    eyebrow: "01 — RÉSERVATION DIRECTE",
    first: "Réservez",
    accent: "avec nous.",
    description:
      "Choisissez vos dates dans le calendrier et renseignez-vous directement auprès du propriétaire sur le tarif et les conditions de votre séjour. Vous pouvez également nous contacter pour toute question.",
    benefits: [
      "Contact direct avec le propriétaire",
      "Demandez notre tarif en direct",
      "Le même service",
      "La même qualité que sur Booking et Airbnb",
    ],
  },
  de: {
    eyebrow: "01 — DIREKTBUCHUNG",
    first: "Buche",
    accent: "bei uns.",
    description:
      "Wähle deine Reisedaten im Kalender und erkundige dich direkt beim Vermieter nach dem Preis und den Bedingungen für deinen Aufenthalt. Bei Fragen kannst du uns ebenfalls kontaktieren.",
    benefits: [
      "Direkter Kontakt zum Vermieter",
      "Frage nach unserem Direktbuchungspreis",
      "Der gleiche Service",
      "Die gleiche Qualität wie bei Booking und Airbnb",
    ],
  },
  it: {
    eyebrow: "01 — PRENOTAZIONE DIRETTA",
    first: "Prenota",
    accent: "con noi.",
    description:
      "Scegli le date nel calendario e chiedi direttamente al proprietario il prezzo e le condizioni del tuo soggiorno. Puoi contattarci anche per qualsiasi domanda.",
    benefits: [
      "Contatto diretto con il proprietario",
      "Richiedi la nostra tariffa diretta",
      "Lo stesso servizio",
      "La stessa qualità di Booking e Airbnb",
    ],
  },
  pt: {
    eyebrow: "01 — RESERVA DIRETA",
    first: "Reserve",
    accent: "connosco.",
    description:
      "Escolha as datas no calendário e consulte diretamente o proprietário sobre o preço e as condições da sua estadia. Também pode contactar-nos para esclarecer dúvidas.",
    benefits: [
      "Contacto direto com o proprietário",
      "Consulte a nossa tarifa direta",
      "O mesmo serviço",
      "A mesma qualidade que na Booking e no Airbnb",
    ],
  },
  nl: {
    eyebrow: "01 — RECHTSTREEKS BOEKEN",
    first: "Boek",
    accent: "bij ons.",
    description:
      "Kies je verblijfsdata in de kalender en vraag de eigenaar rechtstreeks naar de prijs en voorwaarden van je verblijf. Je kunt ook contact opnemen als je vragen hebt.",
    benefits: [
      "Rechtstreeks contact met de eigenaar",
      "Vraag naar ons rechtstreekse tarief",
      "Dezelfde service",
      "Dezelfde kwaliteit als op Booking en Airbnb",
    ],
  },
  pl: {
    eyebrow: "01 — REZERWACJA BEZPOŚREDNIA",
    first: "Zarezerwuj",
    accent: "u nas.",
    description:
      "Wybierz daty w kalendarzu i zapytaj właściciela bezpośrednio o cenę oraz warunki pobytu. Możesz również skontaktować się z nami, jeśli masz pytania.",
    benefits: [
      "Bezpośredni kontakt z właścicielem",
      "Zapytaj o cenę rezerwacji bezpośredniej",
      "Ta sama obsługa",
      "Ta sama jakość co na Booking i Airbnb",
    ],
  },
} satisfies Record<SupportedLocale, SectionCopy>;

export default function AvailabilityRequestSection() {
  const usefulLocale = useLocale();
  const currentLocale = usefulLocale.split("-")[0].toLowerCase();
  const locale =
    currentLocale in translations ? (currentLocale as SupportedLocale) : "es";
  const t = translations[locale];

  // Pruebas exclusivamente en Next.js development, con activación expresa.
  // En producción, el formulario exige la política de privacidad aprobada.
  const localEmailTest =
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_CASA_ROCIO_TEST_EMAIL === "true";
  const privacyPolicyHref =
    privacyPolicyReady || localEmailTest
      ? `/${usefulLocale}/privacidad`
      : undefined;

  const [selection, setSelection] = useState<AvailabilityDateSelection>({
    checkIn: null,
    checkOut: null,
  });
  // Una revisión nueva invalida los resúmenes de fechas anteriores sin borrar
  // nombre, correo o mensaje mientras el huésped cambia el calendario.
  const [selectionRevision, setSelectionRevision] = useState(0);

  function handleSelectionChange(next: AvailabilityDateSelection): void {
    setSelection(next);
    setSelectionRevision((current) => current + 1);
  }

  return (
    <section
      id="consulta-estancia"
      aria-labelledby="availability-request-title"
      className="bg-[#F7F4EE] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto w-full max-w-400 px-5 sm:px-8 lg:px-14">
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#AD7659]">
              {t.eyebrow}
            </p>
            <h2
              id="availability-request-title"
              className="mt-5 max-w-210 font-serif text-[clamp(2.7rem,4.5vw,4.8rem)] leading-[1.08] font-normal tracking-tight text-[#253B33]"
            >
              {t.first}{" "}
              <em className="font-normal text-[#B77B61]">{t.accent}</em>
            </h2>
          </div>
          <p className="max-w-115 text-sm leading-7 text-[#61706B] sm:text-base">
            {t.description}
          </p>
        </div>

        {/* Ventajas de la reserva directa, antes del calendario. */}
        <ul className="mb-9 grid grid-cols-1 gap-x-7 gap-y-4 border-y border-[#D7CFC3] py-6 sm:grid-cols-2 lg:mb-12 lg:grid-cols-4 lg:py-7">
          {t.benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-3 text-sm font-medium leading-6 text-[#29443B]"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#E4E9E0] text-[#29443B]"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-7">
          <AvailabilityCalendar
            value={selection}
            onChange={handleSelectionChange}
          />
          <AvailabilityForm
            selection={selection}
            selectionRevision={selectionRevision}
            // Las pruebas locales se activan con una variable explícita.
            // En producción SOLO se habilita con privacyPolicyReady.
            privacyPolicyHref={privacyPolicyHref}
          />
        </div>
      </div>
    </section>
  );
}
