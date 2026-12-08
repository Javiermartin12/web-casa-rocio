"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — CALENDARIO DE CONSULTA DE DISPONIBILIDAD
 *
 * Colocar en src/components/availability/AvailabilityCalendar.tsx
 *
 * - Consulta GET /api/disponibilidad?from=YYYY-MM-DD&until=YYYY-MM-DD.
 * - La API solo devuelve noches ocupadas: no identifica huéspedes.
 * - Si no hay datos verificados, no permite seleccionar fechas.
 * - Selección controlada o autónoma, lista para conectarse al formulario.
 * - Fechas civiles basadas en Europe/Madrid, sin errores de cambio horario.
 * - No confirma reservas; la propiedad debe confirmar cada solicitud.
 */

export type AvailabilityDateSelection = {
  checkIn: string | null;
  checkOut: string | null;
};

export interface AvailabilityCalendarProps {
  value?: AvailabilityDateSelection;
  onChange?: (value: AvailabilityDateSelection) => void;
  className?: string;
}

type LoadStatus = "loading" | "ready" | "unavailable";
type Locale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

// La comprobación de TypeScript exige las mismas claves en los ocho idiomas.
type CalendarCopy = {
  eyebrow: string;
  title: string;
  previous: string;
  next: string;
  entry: string;
  departure: string;
  noDate: string;
  clear: string;
  retry: string;
  refresh: string;
  loading: string;
  unavailableTitle: string;
  unavailableText: string;
  available: string;
  occupied: string;
  selected: string;
  checkout: string;
  guideStart: string;
  guideEnd: string;
  guideDone: string;
  blockedRange: string;
  provisional: string;
  updated: string;
  today: string;
};

const EMPTY_SELECTION: AvailabilityDateSelection = {
  checkIn: null,
  checkOut: null,
};

// 12 meses, dentro del límite de 550 días de la API actual.
const MONTHS_TO_SHOW = 12;
const DAY_MS = 86_400_000;

const intlLocales: Record<Locale, string> = {
  es: "es-ES",
  en: "en-GB",
  fr: "fr-FR",
  de: "de-DE",
  it: "it-IT",
  pt: "pt-PT",
  nl: "nl-NL",
  pl: "pl-PL",
};

const copy = {
  es: {
    eyebrow: "CALENDARIO DE CONSULTA",
    title: "Elige tus fechas",
    previous: "Mes anterior",
    next: "Mes siguiente",
    entry: "Entrada",
    departure: "Salida",
    noDate: "Por elegir",
    clear: "Limpiar fechas",
    retry: "Reintentar",
    refresh: "Actualizar",
    loading: "Comprobando los calendarios de Airbnb y Booking…",
    unavailableTitle: "No podemos comprobar las fechas ahora mismo",
    unavailableText:
      "El calendario todavía no tiene acceso a todas las reservas. Para evitar errores, no permitimos seleccionar fechas hasta poder verificarlas.",
    available: "Noche sin bloqueo registrado",
    occupied: "Noche ocupada",
    selected: "Fechas seleccionadas",
    checkout: "Posible fecha de salida",
    guideStart: "Selecciona primero la fecha de entrada.",
    guideEnd: "Ahora elige la fecha de salida.",
    guideDone: "Fechas elegidas. Continúa con el formulario de consulta.",
    blockedRange:
      "Ese periodo incluye noches ocupadas. Prueba con otras fechas.",
    provisional:
      "Calendario orientativo: la disponibilidad puede cambiar. La propiedad confirmará tu solicitud.",
    updated: "Última consulta",
    today: "Hoy",
  },
  en: {
    eyebrow: "AVAILABILITY CALENDAR",
    title: "Choose your dates",
    previous: "Previous month",
    next: "Next month",
    entry: "Check-in",
    departure: "Check-out",
    noDate: "Not selected",
    clear: "Clear dates",
    retry: "Try again",
    refresh: "Refresh",
    loading: "Checking Airbnb and Booking calendars…",
    unavailableTitle: "We can't check availability right now",
    unavailableText:
      "The calendar cannot access all bookings yet. Date selection is disabled until availability can be checked.",
    available: "Night without a recorded block",
    occupied: "Booked night",
    selected: "Selected dates",
    checkout: "Possible check-out date",
    guideStart: "Choose your check-in date first.",
    guideEnd: "Now select your check-out date.",
    guideDone: "Dates selected. Continue with the enquiry form.",
    blockedRange:
      "Your chosen period includes booked nights. Please try other dates.",
    provisional:
      "Availability is indicative and may change. The host will confirm your enquiry.",
    updated: "Last checked",
    today: "Today",
  },
  fr: {
    eyebrow: "CALENDRIER DES DISPONIBILITÉS",
    title: "Choisissez vos dates",
    previous: "Mois précédent",
    next: "Mois suivant",
    entry: "Arrivée",
    departure: "Départ",
    noDate: "À choisir",
    clear: "Effacer les dates",
    retry: "Réessayer",
    refresh: "Actualiser",
    loading: "Vérification des calendriers Airbnb et Booking…",
    unavailableTitle: "Impossible de vérifier les disponibilités actuellement",
    unavailableText:
      "Le calendrier n'a pas encore accès à toutes les réservations. La sélection des dates reste désactivée jusqu'à leur vérification.",
    available: "Nuit sans blocage enregistré",
    occupied: "Nuit réservée",
    selected: "Dates sélectionnées",
    checkout: "Date de départ possible",
    guideStart: "Choisissez d'abord votre date d'arrivée.",
    guideEnd: "Choisissez maintenant votre date de départ.",
    guideDone: "Dates choisies. Poursuivez avec le formulaire de demande.",
    blockedRange:
      "Cette période comprend des nuits réservées. Choisissez d'autres dates.",
    provisional:
      "Disponibilités indicatives et susceptibles de changer. L'hôte confirmera votre demande.",
    updated: "Dernière vérification",
    today: "Aujourd'hui",
  },
  de: {
    eyebrow: "VERFÜGBARKEITSKALENDER",
    title: "Wähle deine Reisedaten",
    previous: "Vorheriger Monat",
    next: "Nächster Monat",
    entry: "Anreise",
    departure: "Abreise",
    noDate: "Noch offen",
    clear: "Daten löschen",
    retry: "Erneut versuchen",
    refresh: "Aktualisieren",
    loading: "Airbnb- und Booking-Kalender werden geprüft…",
    unavailableTitle: "Die Verfügbarkeit kann derzeit nicht geprüft werden",
    unavailableText:
      "Noch können nicht alle Buchungen abgerufen werden. Die Datumsauswahl bleibt bis zur Prüfung deaktiviert.",
    available: "Nacht ohne vermerkte Sperrung",
    occupied: "Belegte Nacht",
    selected: "Ausgewählte Daten",
    checkout: "Möglicher Abreisetag",
    guideStart: "Wähle zuerst deinen Anreisetag.",
    guideEnd: "Wähle jetzt deinen Abreisetag.",
    guideDone: "Daten ausgewählt. Weiter zum Anfrageformular.",
    blockedRange:
      "In diesem Zeitraum liegen belegte Nächte. Wähle andere Daten.",
    provisional:
      "Die Verfügbarkeit ist unverbindlich und kann sich ändern. Der Gastgeber bestätigt deine Anfrage.",
    updated: "Zuletzt geprüft",
    today: "Heute",
  },
  it: {
    eyebrow: "CALENDARIO DISPONIBILITÀ",
    title: "Scegli le tue date",
    previous: "Mese precedente",
    next: "Mese successivo",
    entry: "Arrivo",
    departure: "Partenza",
    noDate: "Da scegliere",
    clear: "Cancella le date",
    retry: "Riprova",
    refresh: "Aggiorna",
    loading: "Verifica dei calendari Airbnb e Booking…",
    unavailableTitle: "Al momento non possiamo verificare la disponibilità",
    unavailableText:
      "Il calendario non riesce ancora a consultare tutte le prenotazioni. La selezione delle date è disattivata fino alla verifica.",
    available: "Notte senza blocchi registrati",
    occupied: "Notte occupata",
    selected: "Date selezionate",
    checkout: "Possibile data di partenza",
    guideStart: "Seleziona prima la data di arrivo.",
    guideEnd: "Ora seleziona la data di partenza.",
    guideDone: "Date selezionate. Prosegui con il modulo di richiesta.",
    blockedRange: "Il periodo comprende notti occupate. Scegli altre date.",
    provisional:
      "Disponibilità indicativa e soggetta a variazioni. L'host confermerà la richiesta.",
    updated: "Ultima verifica",
    today: "Oggi",
  },
  pt: {
    eyebrow: "CALENDÁRIO DE DISPONIBILIDADE",
    title: "Escolha as suas datas",
    previous: "Mês anterior",
    next: "Mês seguinte",
    entry: "Entrada",
    departure: "Saída",
    noDate: "Por escolher",
    clear: "Limpar datas",
    retry: "Tentar novamente",
    refresh: "Atualizar",
    loading: "A verificar os calendários Airbnb e Booking…",
    unavailableTitle:
      "Não é possível confirmar a disponibilidade neste momento",
    unavailableText:
      "O calendário ainda não consegue consultar todas as reservas. A seleção de datas fica desativada até à verificação.",
    available: "Noite sem bloqueio registado",
    occupied: "Noite ocupada",
    selected: "Datas selecionadas",
    checkout: "Possível data de saída",
    guideStart: "Escolha primeiro a data de entrada.",
    guideEnd: "Agora escolha a data de saída.",
    guideDone: "Datas escolhidas. Continue com o formulário de contacto.",
    blockedRange: "O período inclui noites ocupadas. Escolha outras datas.",
    provisional:
      "A disponibilidade é indicativa e pode mudar. O anfitrião confirmará o pedido.",
    updated: "Última verificação",
    today: "Hoje",
  },
  nl: {
    eyebrow: "BESCHIKBAARHEIDSKALENDER",
    title: "Kies je data",
    previous: "Vorige maand",
    next: "Volgende maand",
    entry: "Aankomst",
    departure: "Vertrek",
    noDate: "Nog te kiezen",
    clear: "Datums wissen",
    retry: "Opnieuw proberen",
    refresh: "Vernieuwen",
    loading: "Airbnb- en Booking-kalenders worden gecontroleerd…",
    unavailableTitle: "We kunnen de beschikbaarheid nu niet controleren",
    unavailableText:
      "De kalender kan nog niet alle boekingen ophalen. Datumselectie blijft uitgeschakeld totdat dit gecontroleerd is.",
    available: "Nacht zonder geregistreerde blokkering",
    occupied: "Bezetting geregistreerd",
    selected: "Geselecteerde data",
    checkout: "Mogelijke vertrekdatum",
    guideStart: "Kies eerst je aankomstdatum.",
    guideEnd: "Kies nu je vertrekdatum.",
    guideDone: "Datums gekozen. Ga verder met het aanvraagformulier.",
    blockedRange: "In deze periode vallen bezette nachten. Kies andere data.",
    provisional:
      "Beschikbaarheid is indicatief en kan veranderen. De verhuurder bevestigt je aanvraag.",
    updated: "Laatst gecontroleerd",
    today: "Vandaag",
  },
  pl: {
    eyebrow: "KALENDARZ DOSTĘPNOŚCI",
    title: "Wybierz daty",
    previous: "Poprzedni miesiąc",
    next: "Następny miesiąc",
    entry: "Przyjazd",
    departure: "Wyjazd",
    noDate: "Nie wybrano",
    clear: "Wyczyść daty",
    retry: "Spróbuj ponownie",
    refresh: "Odśwież",
    loading: "Sprawdzamy kalendarze Airbnb i Booking…",
    unavailableTitle: "Nie możemy teraz sprawdzić dostępności",
    unavailableText:
      "Kalendarz nie ma jeszcze dostępu do wszystkich rezerwacji. Aby uniknąć pomyłek, wybór dat pozostaje zablokowany do czasu ich weryfikacji.",
    available: "Noc bez zarejestrowanej blokady",
    occupied: "Zajęta noc",
    selected: "Wybrane daty",
    checkout: "Możliwa data wyjazdu",
    guideStart: "Najpierw wybierz datę przyjazdu.",
    guideEnd: "Teraz wybierz datę wyjazdu.",
    guideDone: "Daty zostały wybrane. Przejdź do formularza zapytania.",
    blockedRange: "Wybrany termin obejmuje zajęte noce. Wybierz inne daty.",
    provisional:
      "Kalendarz ma charakter orientacyjny; dostępność może się zmienić. Gospodarz potwierdzi Twoje zapytanie.",
    updated: "Ostatnia aktualizacja",
    today: "Dzisiaj",
  },
} satisfies Record<Locale, CalendarCopy>;

interface ApiAvailability {
  status: "ok";
  from: string;
  until: string;
  blockedDates: string[];
  checkedAt: string;
  provisional: true;
}

function isApiAvailability(value: unknown): value is ApiAvailability {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  return (
    data.status === "ok" &&
    typeof data.from === "string" &&
    typeof data.until === "string" &&
    typeof data.checkedAt === "string" &&
    !Number.isNaN(Date.parse(data.checkedAt)) &&
    data.provisional === true &&
    Array.isArray(data.blockedDates) &&
    data.blockedDates.every(
      (date: unknown) =>
        typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date),
    )
  );
}

function todayInNerja(): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

/**
 * El día actual es un dato del navegador, no del HTML estático de Next.js.
 * useSyncExternalStore proporciona `null` al prerender/SSR y el día real tras
 * la hidratación. Al mantener una instantánea primitiva (YYYY-MM-DD) evitamos
 * hidratar fechas distintas y no necesitamos setState dentro de useEffect.
 */
function subscribeToLocalDay(onChange: () => void): () => void {
  const interval = window.setInterval(onChange, 60_000);
  window.addEventListener("focus", onChange);
  return () => {
    window.clearInterval(interval);
    window.removeEventListener("focus", onChange);
  };
}

function getServerLocalDay(): null {
  return null;
}

function dateFromISO(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

function isoFromDate(value: Date): string {
  return value.toISOString().slice(0, 10);
}

function addMonths(firstOfMonth: string, amount: number): string {
  const date = dateFromISO(firstOfMonth);
  date.setUTCMonth(date.getUTCMonth() + amount);
  return isoFromDate(date);
}

function nextDay(value: string): string {
  return isoFromDate(new Date(dateFromISO(value).getTime() + DAY_MS));
}

function monthDays(firstOfMonth: string): (string | null)[] {
  const first = dateFromISO(firstOfMonth);
  const leadingBlanks = (first.getUTCDay() + 6) % 7; // lunes = 0
  const year = first.getUTCFullYear();
  const month = first.getUTCMonth();
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells: (string | null)[] = Array.from(
    { length: leadingBlanks },
    () => null,
  );
  for (let day = 1; day <= count; day += 1) {
    cells.push(isoFromDate(new Date(Date.UTC(year, month, day))));
  }
  return cells;
}

function intervalHasBlockedNights(
  checkIn: string,
  checkOut: string,
  blocked: ReadonlySet<string>,
): boolean {
  for (let date = checkIn; date < checkOut; date = nextDay(date)) {
    if (blocked.has(date)) return true;
  }
  return false;
}

function Arrow({ left = false }: { left?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={left ? "rotate-180" : ""}
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export default function AvailabilityCalendar(props: AvailabilityCalendarProps) {
  const today = useSyncExternalStore<string | null>(
    subscribeToLocalDay,
    todayInNerja,
    getServerLocalDay,
  );
  const currentLocale = useLocale().split("-")[0].toLowerCase();
  const locale: Locale =
    currentLocale in copy ? (currentLocale as Locale) : "es";
  const t = copy[locale];

  // Durante el prerender, HTML y primera hidratación coinciden.
  // El calendario real aparece después de conocer la fecha en el navegador.
  if (today === null) {
    return (
      <section
        id="calendario-disponibilidad"
        aria-label={t.title}
        aria-busy="true"
        className={`min-w-0 border border-[#E1D8CB] bg-[#FFFCF8] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 ${props.className ?? ""}`}
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AD7659] sm:text-[11px]">
          {t.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#253B33] sm:text-4xl">
          {t.title}
        </h2>
        <div
          role="status"
          className="mt-6 bg-[#F5F1EB] px-4 py-4 text-sm text-[#61706B]"
        >
          {t.loading}
        </div>
      </section>
    );
  }

  return <AvailabilityCalendarContent {...props} today={today} key={today} />;
}

function AvailabilityCalendarContent({
  value,
  onChange,
  className = "",
  today,
}: AvailabilityCalendarProps & { today: string }) {
  const currentLocale = useLocale().split("-")[0].toLowerCase();
  const locale: Locale =
    currentLocale in copy ? (currentLocale as Locale) : "es";
  const t = copy[locale];
  const intlLocale = intlLocales[locale];
  const firstMonth = `${today.slice(0, 7)}-01`;
  const until = addMonths(firstMonth, MONTHS_TO_SHOW);
  const [monthIndex, setMonthIndex] = useState(0);
  const [localSelection, setLocalSelection] =
    useState<AvailabilityDateSelection>(EMPTY_SELECTION);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");
  const [availability, setAvailability] = useState<ApiAvailability | null>(
    null,
  );
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectionError, setSelectionError] = useState(false);
  const selection = value ?? localSelection;

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      setLoadStatus("loading");
      setAvailability(null);
      try {
        const query = new URLSearchParams({ from: firstMonth, until });
        const response = await fetch(
          `/api/disponibilidad?${query.toString()}`,
          {
            method: "GET",
            cache: "no-store",
            signal: controller.signal,
          },
        );
        if (!response.ok) throw new Error("Unavailable");
        const result: unknown = await response.json();
        if (
          !isApiAvailability(result) ||
          result.from !== firstMonth ||
          result.until !== until
        ) {
          throw new Error("Invalid availability response");
        }
        if (!controller.signal.aborted) {
          setAvailability(result);
          setLoadStatus("ready");
        }
      } catch {
        if (!controller.signal.aborted) {
          setAvailability(null);
          setLoadStatus("unavailable");
        }
      }
    }
    void load();
    return () => controller.abort();
  }, [firstMonth, until, refreshKey]);

  const blocked = useMemo(
    () =>
      new Set(loadStatus === "ready" ? (availability?.blockedDates ?? []) : []),
    [availability, loadStatus],
  );

  const activeMonth = addMonths(firstMonth, monthIndex);
  const cells = useMemo(() => monthDays(activeMonth), [activeMonth]);
  const monthTitle = useMemo(() => {
    const title = new Intl.DateTimeFormat(intlLocale, {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(dateFromISO(activeMonth));
    return title.charAt(0).toLocaleUpperCase(intlLocale) + title.slice(1);
  }, [activeMonth, intlLocale]);

  const weekdays = useMemo(() => {
    const monday = Date.UTC(2024, 0, 1);
    return Array.from({ length: 7 }, (_, index) =>
      new Intl.DateTimeFormat(intlLocale, {
        weekday: "short",
        timeZone: "UTC",
      }).format(new Date(monday + index * DAY_MS)),
    );
  }, [intlLocale]);

  function formatDate(value: string | null): string {
    if (!value) return t.noDate;
    return new Intl.DateTimeFormat(intlLocale, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(dateFromISO(value));
  }

  function updateSelection(next: AvailabilityDateSelection): void {
    if (value === undefined) setLocalSelection(next);
    onChange?.(next);
    setSelectionError(false);
  }

  const isReady = loadStatus === "ready" && availability !== null;

  function canUseAsCheckout(day: string): boolean {
    return (
      isReady &&
      !!selection.checkIn &&
      !selection.checkOut &&
      day > selection.checkIn &&
      day < until &&
      !intervalHasBlockedNights(selection.checkIn, day, blocked)
    );
  }

  function selectDay(day: string): void {
    if (!isReady || day < today || day >= until) return;
    const isBlocked = blocked.has(day);

    // Después de elegir ambas fechas, un nuevo clic inicia otra selección.
    if (!selection.checkIn || selection.checkOut) {
      if (!isBlocked) updateSelection({ checkIn: day, checkOut: null });
      return;
    }

    if (day <= selection.checkIn) {
      if (!isBlocked) updateSelection({ checkIn: day, checkOut: null });
      return;
    }

    if (intervalHasBlockedNights(selection.checkIn, day, blocked)) {
      if (!isBlocked) {
        // Si hay reservas intermedias, comenzar una nueva selección
        // desde la fecha libre que acaba de pulsar el usuario.
        updateSelection({ checkIn: day, checkOut: null });
      } else {
        setSelectionError(true);
      }

      return;
    }

    // El día de salida puede coincidir con el inicio de otra reserva:
    // la noche del día de salida no forma parte de la estancia solicitada.
    updateSelection({ checkIn: selection.checkIn, checkOut: day });
  }

  const guide = !selection.checkIn
    ? t.guideStart
    : selection.checkOut
      ? t.guideDone
      : t.guideEnd;

  const updatedLabel =
    availability && isReady
      ? new Intl.DateTimeFormat(intlLocale, {
          dateStyle: "short",
          timeStyle: "short",
          timeZone: "Europe/Madrid",
        }).format(new Date(availability.checkedAt))
      : null;

  return (
    <section
      id="calendario-disponibilidad"
      aria-labelledby="availability-calendar-title"
      className={`min-w-0 border border-[#E1D8CB] bg-[#FFFCF8] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 ${className}`}
    >
      <header className="flex flex-wrap items-end justify-between gap-5 border-b border-[#E2D9CF] pb-6">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AD7659] sm:text-[11px]">
            {t.eyebrow}
          </p>
          <h2
            id="availability-calendar-title"
            className="mt-3 font-serif text-3xl font-normal leading-tight text-[#253B33] sm:text-4xl"
          >
            {t.title}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMonthIndex((current) => Math.max(0, current - 1))}
            disabled={monthIndex === 0}
            aria-label={t.previous}
            className="flex size-11 items-center justify-center rounded-full border border-[#D8D6CC] text-[#29443B] transition-colors hover:bg-[#EEE9E0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77B61] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Arrow left />
          </button>
          <button
            type="button"
            onClick={() =>
              setMonthIndex((current) =>
                Math.min(MONTHS_TO_SHOW - 1, current + 1),
              )
            }
            disabled={monthIndex >= MONTHS_TO_SHOW - 1}
            aria-label={t.next}
            className="flex size-11 items-center justify-center rounded-full border border-[#D8D6CC] text-[#29443B] transition-colors hover:bg-[#EEE9E0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77B61] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Arrow />
          </button>
        </div>
      </header>

      <div className="pt-6">
        <h3
          aria-live="polite"
          className="font-serif text-2xl text-[#253B33] sm:text-3xl"
        >
          {monthTitle}
        </h3>

        <div className="mt-5 grid grid-cols-7 gap-1.5 border-b border-[#E7DFD4] pb-3 sm:gap-2">
          {weekdays.map((weekday, index) => (
            <span
              key={index}
              className="text-center text-[10px] font-semibold uppercase tracking-[0.06em] text-[#7C8A81] sm:text-xs"
            >
              {weekday}
            </span>
          ))}
        </div>

        <div
          className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2"
          aria-busy={loadStatus === "loading"}
        >
          {cells.map((day, index) => {
            if (!day) return <div key={`blank-${index}`} aria-hidden="true" />;

            const isPast = day < today;
            const isBlocked = blocked.has(day);
            const isCheckIn = selection.checkIn === day;
            const isCheckOut = selection.checkOut === day;
            const isBetween =
              !!selection.checkIn &&
              !!selection.checkOut &&
              day > selection.checkIn &&
              day < selection.checkOut;
            const checkoutAllowed = isBlocked && canUseAsCheckout(day);
            const disabled =
              !isReady || isPast || (isBlocked && !checkoutAllowed);
            const dayNumber = Number(day.slice(-2));
            const isToday = day === today;
            const ariaDate = new Intl.DateTimeFormat(intlLocale, {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            }).format(dateFromISO(day));
            const statusLabel =
              isBlocked && checkoutAllowed
                ? t.checkout
                : isBlocked
                  ? t.occupied
                  : isCheckIn || isCheckOut || isBetween
                    ? t.selected
                    : t.available;

            return (
              <button
                key={day}
                type="button"
                onClick={() => selectDay(day)}
                disabled={disabled}
                aria-label={`${ariaDate}. ${isReady ? statusLabel : t.unavailableTitle}`}
                aria-pressed={isCheckIn || isCheckOut || isBetween}
                className={`relative flex aspect-square min-h-10 w-full items-center justify-center rounded-sm text-sm transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77B61] sm:min-h-12 sm:text-base ${
                  isCheckIn || isCheckOut
                    ? "bg-[#29443B] font-semibold text-white"
                    : isBetween
                      ? "bg-[#DCE7DD] font-medium text-[#29443B]"
                      : isBlocked
                        ? `bg-[#EEE8E1] text-[#A27767] ${checkoutAllowed ? "cursor-pointer hover:bg-[#E1D5C8]" : "line-through"}`
                        : disabled
                          ? "text-[#B6BEB7]"
                          : "text-[#29443B] hover:bg-[#E6EDE6]"
                } ${isToday && !isCheckIn && !isCheckOut ? "ring-1 ring-inset ring-[#A87A62]" : ""} ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                {dayNumber}
                {isToday && <span className="sr-only">{t.today}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 border-t border-[#E2D9CF] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#63736A]">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-[#29443B]"
              />
              {t.selected}
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-[#D4B2A0]"
              />
              {t.occupied}
            </span>
          </div>
          <button
            type="button"
            onClick={() => updateSelection(EMPTY_SELECTION)}
            disabled={!selection.checkIn && !selection.checkOut}
            className="border-b border-[#BA8974] pb-1 text-xs font-medium text-[#9E6148] transition-colors hover:text-[#29443B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77B61] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t.clear}
          </button>
        </div>

        {loadStatus === "unavailable" ? (
          <div
            role="alert"
            className="mt-6 border-l-3 border-[#AD7659] bg-[#F5EFE6] px-4 py-4"
          >
            <p className="text-sm font-semibold text-[#29443B]">
              {t.unavailableTitle}
            </p>
            <p className="mt-2 text-sm leading-6 text-[#67746D]">
              {t.unavailableText}
            </p>
            <button
              type="button"
              onClick={() => setRefreshKey((current) => current + 1)}
              className="mt-3 border-b border-[#A46F54] pb-1 text-xs font-semibold text-[#89583F] hover:text-[#29443B]"
            >
              {t.retry} ↗
            </button>
          </div>
        ) : loadStatus === "loading" ? (
          <div
            role="status"
            className="mt-6 bg-[#F5F1EB] px-4 py-4 text-sm text-[#61706B]"
          >
            {t.loading}
          </div>
        ) : (
          <div className="mt-6">
            <p
              className="text-sm font-semibold text-[#29443B]"
              aria-live="polite"
            >
              {selectionError ? t.blockedRange : guide}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border border-[#E1D8CB] bg-[#FAF7F1] px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AC785D]">
                  {t.entry}
                </p>
                <p className="mt-1 text-sm font-medium text-[#29443B]">
                  {formatDate(selection.checkIn)}
                </p>
              </div>
              <div className="border border-[#E1D8CB] bg-[#FAF7F1] px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AC785D]">
                  {t.departure}
                </p>
                <p className="mt-1 text-sm font-medium text-[#29443B]">
                  {formatDate(selection.checkOut)}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-5 text-[#6B7A71]">
              {t.provisional}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#809087]">
              <span>
                {t.updated}: {updatedLabel}
              </span>
              <button
                type="button"
                onClick={() => setRefreshKey((current) => current + 1)}
                className="border-b border-[#B6B0A5] pb-0.5 font-medium text-[#29443B] hover:border-[#29443B]"
              >
                {t.refresh}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
