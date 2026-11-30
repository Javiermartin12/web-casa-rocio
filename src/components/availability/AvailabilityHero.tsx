"use client";

import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — DISPONIBILIDAD / HERO
 *
 * Cabecera editorial con un calendario ILUSTRATIVO (no muestra fechas reales).
 * El calendario de disponibilidad y el formulario deben ir en el siguiente bloque.
 * Tailwind CSS 4: medidas y espaciados con clases canónicas.
 * Traducciones incluidas para los ocho idiomas de la web.
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type HeroCopy = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  sectionLabel: string;
  calendarLabel: string;
  stampTop: string;
  stampMiddle: string;
  stampBottom: string;
};

const translations = {
  es: {
    eyebrow: "PLANIFICA TU ESTANCIA",
    titleLead: "El mejor plan,",
    titleAccent: "estar aquí.",
    description:
      "Consulta el calendario orientativo y cuéntanos cuándo te gustaría visitar Casa Rocío. Tu escapada a Nerja empieza con una sencilla solicitud.",
    sectionLabel: "01 / DISPONIBILIDAD Y RESERVAS",
    calendarLabel: "CASA ROCÍO · RESERVAS",
    stampTop: "UNOS DÍAS",
    stampMiddle: "EN NERJA",
    stampBottom: "CASA ROCÍO",
  },
  en: {
    eyebrow: "PLAN YOUR STAY",
    titleLead: "The best plan,",
    titleAccent: "being here.",
    description:
      "Check the indicative calendar and tell us when you would like to stay at Casa Rocío. Your trip to Nerja starts with a simple enquiry.",
    sectionLabel: "01 / AVAILABILITY & BOOKINGS",
    calendarLabel: "CASA ROCÍO · BOOKINGS",
    stampTop: "A FEW DAYS",
    stampMiddle: "IN NERJA",
    stampBottom: "CASA ROCÍO",
  },
  fr: {
    eyebrow: "PRÉPAREZ VOTRE SÉJOUR",
    titleLead: "Le meilleur programme,",
    titleAccent: "c’est d’être ici.",
    description:
      "Consultez le calendrier indicatif et indiquez-nous les dates auxquelles vous aimeriez séjourner à Casa Rocío. Votre escapade à Nerja commence par une simple demande.",
    sectionLabel: "01 / DISPONIBILITÉS ET RÉSERVATIONS",
    calendarLabel: "CASA ROCÍO · RÉSERVATIONS",
    stampTop: "QUELQUES JOURS",
    stampMiddle: "À NERJA",
    stampBottom: "CASA ROCÍO",
  },
  de: {
    eyebrow: "AUFENTHALT PLANEN",
    titleLead: "Der beste Plan:",
    titleAccent: "einfach hier sein.",
    description:
      "Wirf einen Blick auf den unverbindlichen Kalender und teile uns mit, wann du im Casa Rocío übernachten möchtest. Deine Reise nach Nerja beginnt mit einer einfachen Anfrage.",
    sectionLabel: "01 / VERFÜGBARKEIT & BUCHUNGEN",
    calendarLabel: "CASA ROCÍO · BUCHUNGEN",
    stampTop: "EIN PAAR TAGE",
    stampMiddle: "IN NERJA",
    stampBottom: "CASA ROCÍO",
  },
  it: {
    eyebrow: "ORGANIZZA IL TUO SOGGIORNO",
    titleLead: "Il programma migliore?",
    titleAccent: "Essere qui.",
    description:
      "Consulta il calendario indicativo e raccontaci quando vorresti soggiornare a Casa Rocío. La tua vacanza a Nerja comincia con una semplice richiesta.",
    sectionLabel: "01 / DISPONIBILITÀ E PRENOTAZIONI",
    calendarLabel: "CASA ROCÍO · PRENOTAZIONI",
    stampTop: "QUALCHE GIORNO",
    stampMiddle: "A NERJA",
    stampBottom: "CASA ROCÍO",
  },
  pt: {
    eyebrow: "PLANEIE A SUA ESTADIA",
    titleLead: "O melhor plano é",
    titleAccent: "estar aqui.",
    description:
      "Consulte o calendário indicativo e diga-nos quando gostaria de ficar na Casa Rocío. A sua escapadinha a Nerja começa com um simples pedido de informação.",
    sectionLabel: "01 / DISPONIBILIDADE E RESERVAS",
    calendarLabel: "CASA ROCÍO · RESERVAS",
    stampTop: "UNS DIAS",
    stampMiddle: "EM NERJA",
    stampBottom: "CASA ROCÍO",
  },
  nl: {
    eyebrow: "PLAN JE VERBLIJF",
    titleLead: "Het beste plan?",
    titleAccent: "Hier zijn.",
    description:
      "Bekijk de indicatieve kalender en laat ons weten wanneer je graag in Casa Rocío wilt verblijven. Je bezoek aan Nerja begint met een eenvoudige aanvraag.",
    sectionLabel: "01 / BESCHIKBAARHEID EN RESERVERINGEN",
    calendarLabel: "CASA ROCÍO · RESERVERINGEN",
    stampTop: "EEN PAAR DAGEN",
    stampMiddle: "IN NERJA",
    stampBottom: "CASA ROCÍO",
  },
  pl: {
    eyebrow: "ZAPLANUJ SWÓJ POBYT",
    titleLead: "Najlepszy plan to",
    titleAccent: "być tutaj.",
    description:
      "Sprawdź orientacyjny kalendarz i napisz nam, kiedy chcesz zatrzymać się w Casa Rocío. Twój pobyt w Nerji zaczyna się od prostego zapytania.",
    sectionLabel: "01 / DOSTĘPNOŚĆ I REZERWACJE",
    calendarLabel: "CASA ROCÍO · REZERWACJE",
    stampTop: "KILKA DNI",
    stampMiddle: "W NERJI",
    stampBottom: "CASA ROCÍO",
  },
} satisfies Record<SupportedLocale, HeroCopy>;

/** Solo decoración: no implica disponibilidad ni fechas de reserva. */
const calendarCells = Array.from({ length: 20 }, (_, index) => index);

function CalendarIllustration({
  label,
  stampTop,
  stampMiddle,
  stampBottom,
}: {
  label: string;
  stampTop: string;
  stampMiddle: string;
  stampBottom: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex size-70 shrink-0 items-center justify-center sm:size-86 lg:ml-auto lg:mr-10 lg:size-91 xl:mr-15 xl:size-96"
    >
      {/* Sello circular de la esquina superior derecha */}
      <div className="absolute -top-6 -right-6 z-20 flex size-29 rotate-8 flex-col items-center justify-center rounded-full border border-[#AEB5A6] bg-[#F7F4EE] text-center text-[9px] leading-4 font-medium tracking-[0.12em] text-[#29443B] sm:-top-6 sm:-right-14 sm:size-34 sm:text-[11px] lg:-right-16">
        <span>{stampTop}</span>
        <span>{stampMiddle}</span>
        <span className="my-1 text-base leading-none text-[#B77B61]">✳</span>
        <span>{stampBottom}</span>
      </div>

      {/* Medallón de fondo */}
      <div className="absolute inset-0 rounded-full border-18 border-[#E9E2D6] bg-[#EEE8DD]" />
      <div className="absolute inset-5 rounded-full border border-[#CCBEAA] sm:inset-6" />

      {/* Sombra desplazada del pequeño almanaque */}
      <div className="absolute left-1/2 top-1/2 h-43 w-39 -translate-x-2/5 -translate-y-2/5 -rotate-5 bg-[#D6DDCF] sm:h-49 sm:w-46" />

      {/* Calendario ilustrativo, sin fechas reales */}
      <div className="relative z-10 w-39 -rotate-5 border border-[#A7ADA0] bg-[#F9F7F1] shadow-[0_12px_28px_rgba(34,54,45,0.08)] sm:w-46">
        <div className="flex h-11 items-center justify-center bg-[#335547] px-2 text-center text-[8px] font-semibold tracking-widest text-[#F6E8CC] sm:h-12 sm:text-[9px]">
          {label}
        </div>
        <div className="grid grid-cols-5 gap-2 px-4 py-5 sm:gap-2.5 sm:px-5 sm:py-6">
          {calendarCells.map((cell) => (
            <span
              key={cell}
              className={`block h-2.5 w-full sm:h-3 ${
                cell >= 11 && cell <= 13 ? "bg-[#AA7A63]" : "bg-[#DCDAD0]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AvailabilityHero() {
  const currentLocale = useLocale();
  const language = currentLocale.split("-")[0].toLowerCase();
  const locale: SupportedLocale =
    language in translations ? (language as SupportedLocale) : "es";
  const t = translations[locale];

  return (
    <section
      id="disponibilidad-inicio"
      aria-labelledby="availability-hero-title"
      className="relative isolate overflow-hidden bg-[#F7F4EE]"
    >
      <div className="relative mx-auto grid w-full max-w-480 grid-cols-1 items-center gap-12 px-6 pt-16 pb-11 sm:px-10 sm:pt-20 sm:pb-14 lg:min-h-160 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.8fr)] lg:gap-10 lg:px-20 lg:py-19 xl:gap-14">
        {/* Contenido principal */}
        <div className="relative z-10 min-w-0 lg:pb-7">
          <div className="mb-10 flex items-center gap-5 sm:mb-11">
            <span className="h-px w-14 shrink-0 bg-[#B77B61]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#A66E51] sm:text-xs">
              {t.eyebrow}
            </p>
          </div>

          <h1
            id="availability-hero-title"
            className="max-w-247.5 font-serif text-[clamp(3.65rem,7vw,7.1rem)] leading-[1.03] font-normal tracking-[-0.048em] text-[#253B33] lg:text-[clamp(4.3rem,5.9vw,7.1rem)]"
          >
            {t.titleLead}{" "}
            <em className="font-normal text-[#B77B61]">{t.titleAccent}</em>
          </h1>

          <p className="mt-9 max-w-169 text-[15px] leading-[1.85] text-[#61706B] sm:mt-10 sm:text-[18px] lg:text-[19px]">
            {t.description}
          </p>
        </div>

        {/* Elemento decorativo, no un calendario funcional */}
        <div className="relative flex min-w-0 items-center justify-center pb-5 lg:pb-0">
          <CalendarIllustration
            label={t.calendarLabel}
            stampTop={t.stampTop}
            stampMiddle={t.stampMiddle}
            stampBottom={t.stampBottom}
          />
        </div>

        {/* Rótulo inferior de la sección, alineado con la columna izquierda */}
        <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.17em] text-[#A58F7B] sm:text-xs lg:absolute lg:bottom-10 lg:left-20 lg:mt-0">
          {t.sectionLabel}
        </p>
      </div>
    </section>
  );
}
