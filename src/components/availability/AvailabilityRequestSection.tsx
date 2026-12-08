"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { legalPagesReady } from "@/config/legal";
import AvailabilityCalendar, {
  type AvailabilityDateSelection,
} from "./AvailabilityCalendar";
import AvailabilityForm from "./AvailabilityForm";

/**
 * CASA ROCÍO — SECCIÓN QUE CONECTA CALENDARIO Y FORMULARIO
 *
 * Colocar en src/components/availability/AvailabilityRequestSection.tsx
 * Solo este componente debe añadirse a la página, debajo de AvailabilityHero.
 * Un único calendario: reutilizamos AvailabilityCalendar, no copiamos su código.
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";
type SectionCopy = {
  eyebrow: string;
  first: string;
  accent: string;
  description: string;
};

const translations = {
  es: {
    eyebrow: "01 — FECHAS Y SOLICITUDES",
    first: "Encuentra tu momento",
    accent: "para desconectar.",
    description:
      "Elige tus fechas en el calendario o escríbenos directamente si tienes alguna pregunta sobre Casa Rocío.",
  },
  en: {
    eyebrow: "01 — DATES & ENQUIRIES",
    first: "Find your moment",
    accent: "to unwind.",
    description:
      "Choose your dates in the calendar, or get in touch directly if you have a question about Casa Rocío.",
  },
  fr: {
    eyebrow: "01 — DATES ET DEMANDES",
    first: "Trouvez votre moment",
    accent: "de détente.",
    description:
      "Choisissez vos dates dans le calendrier ou contactez-nous pour toute question sur Casa Rocío.",
  },
  de: {
    eyebrow: "01 — REISEDATEN & ANFRAGEN",
    first: "Zeit für deine",
    accent: "Auszeit.",
    description:
      "Wähle deine Reisedaten im Kalender oder schreibe uns bei Fragen zu Casa Rocío.",
  },
  it: {
    eyebrow: "01 — DATE E RICHIESTE",
    first: "Trova il momento giusto",
    accent: "per rilassarti.",
    description:
      "Scegli le date nel calendario oppure contattaci per qualsiasi domanda su Casa Rocío.",
  },
  pt: {
    eyebrow: "01 — DATAS E PEDIDOS",
    first: "Encontre o momento",
    accent: "para descansar.",
    description:
      "Escolha as suas datas no calendário ou contacte-nos para esclarecer dúvidas sobre a Casa Rocío.",
  },
  nl: {
    eyebrow: "01 — DATA EN AANVRAGEN",
    first: "Vind jouw moment",
    accent: "om te ontspannen.",
    description:
      "Kies je data in de kalender of neem contact op als je vragen hebt over Casa Rocío.",
  },
  pl: {
    eyebrow: "01 — TERMINY I ZAPYTANIA",
    first: "Znajdź chwilę",
    accent: "na odpoczynek.",
    description:
      "Wybierz daty w kalendarzu lub napisz do nas, jeśli masz pytania dotyczące Casa Rocío.",
  },
} satisfies Record<SupportedLocale, SectionCopy>;

export default function AvailabilityRequestSection() {
  const usefulLocale = useLocale();
  const currentLocale = usefulLocale.split("-")[0].toLowerCase();
  const locale =
    currentLocale in translations ? (currentLocale as SupportedLocale) : "es";
  const t = translations[locale];

  // Pruebas exclusivamente en Next.js development, con activación expresa.
  // En producción, el formulario exige páginas legales revisadas y aprobadas.
  const localEmailTest =
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_CASA_ROCIO_TEST_EMAIL === "true";
  const privacyPolicyHref =
    legalPagesReady || localEmailTest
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
        <div className="mb-9 grid grid-cols-1 gap-6 lg:mb-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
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
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-7">
          <AvailabilityCalendar
            value={selection}
            onChange={handleSelectionChange}
          />
          <AvailabilityForm
            selection={selection}
            selectionRevision={selectionRevision}
            // Las pruebas locales se activan con una variable explícita.
            // En producción SOLO se habilita con legalPagesReady.
            privacyPolicyHref={privacyPolicyHref}
          />
        </div>
      </div>
    </section>
  );
}
