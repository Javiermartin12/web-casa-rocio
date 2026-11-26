/**
 * CASA ROCÍO — Disponibilidad orientativa a partir de dos archivos iCal.
 *
 * Solo para uso en el servidor (por ejemplo, desde app/api/disponibilidad/route.ts).
 * No importar desde un componente con "use client": las URL iCal son privadas.
 *
 * Dependencia: npm install node-ical
 * Variables de entorno (en .env.local o en Vercel):
 *   AIRBNB_ICAL_URL=https://www.airbnb.com/calendar/ical/...
 *   BOOKING_ICAL_URL=https://admin.booking.com/...
 *
 * IMPORTANTE: una respuesta correcta significa que los feeds se han podido
 * consultar, NO que se garantice disponibilidad en tiempo real. La reserva
 * siempre deberá confirmarse por la propiedad.
 */

import ical, { type VEvent } from "node-ical";

const PROPERTY_TIME_ZONE = "Europe/Madrid";
const MAX_DAYS_PER_QUERY = 550;
const MAX_FEED_CHARACTERS = 2_000_000;
const FETCH_TIMEOUT_MS = 12_000;

export type BlockedNight = string; // YYYY-MM-DD: noche que empieza en esa fecha

export interface AvailabilitySnapshot {
  /** Unión de noches ocupadas de Airbnb y Booking, sin datos personales. */
  blockedDates: BlockedNight[];
  /** Momento de finalización de la consulta a las fuentes, en UTC. */
  checkedAt: string;
  /** Recordatorio: iCal no es un sistema de disponibilidad instantánea. */
  provisional: true;
}

export class AvailabilityError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AvailabilityError";
  }
}

/** Valida días de calendario, sin depender de la zona horaria del servidor. */
function parseISODate(value: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new AvailabilityError("Las fechas deben tener formato YYYY-MM-DD.");
  }

  const milliseconds = Date.parse(`${value}T00:00:00.000Z`);
  if (
    !Number.isFinite(milliseconds) ||
    new Date(milliseconds).toISOString().slice(0, 10) !== value
  ) {
    throw new AvailabilityError("Se ha recibido una fecha no válida.");
  }
  return milliseconds;
}

function isoNextDay(day: string): string {
  return new Date(parseISODate(day) + 86_400_000).toISOString().slice(0, 10);
}

/** Devuelve YYYY-MM-DD en la zona local del alojamiento. */
function getLocalDay(value: Date): string {
  if (Number.isNaN(value.getTime())) {
    throw new AvailabilityError("El calendario contiene una fecha no válida.");
  }

  const dateWithMetadata = value as Date & {
    tz?: string;
    dateOnly?: boolean;
  };

  // En los eventos sin hora, respetamos la zona del propio calendario si existe.
  const timeZone = dateWithMetadata.dateOnly
    ? dateWithMetadata.tz || "UTC"
    : PROPERTY_TIME_ZONE;

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(value);

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  if (!year || !month || !day) {
    throw new AvailabilityError(
      "No se pudo interpretar una fecha del calendario.",
    );
  }

  return `${year}-${month}-${day}`;
}

/**
 * Convierte un evento en noches ocupadas dentro de [from, until).
 * iCal utiliza DTEND exclusivo: el día de salida NO se bloquea como noche.
 */
function addEventNights(
  target: Set<string>,
  start: Date,
  end: Date,
  from: string,
  until: string,
): void {
  const firstNight = getLocalDay(start);
  let checkoutDay = getLocalDay(end);

  // Defensa ante eventos horarios cortos que suceden en el mismo día.
  if (checkoutDay === firstNight && end > start) {
    checkoutDay = isoNextDay(firstNight);
  }

  if (end <= start || checkoutDay <= firstNight) {
    throw new AvailabilityError(
      "El calendario contiene un intervalo incorrecto.",
    );
  }

  const lowerBound = firstNight > from ? firstNight : from;
  const upperBound = checkoutDay < until ? checkoutDay : until;

  for (let night = lowerBound; night < upperBound; night = isoNextDay(night)) {
    target.add(night);
  }
}

/**
 * Filtro de tipo seguro para los componentes devueltos por node-ical.
 * Descarta metadatos, zonas horarias y entradas vacías.
 */
function isVEvent(value: unknown): value is VEvent {
  return (
    value !== null &&
    typeof value === "object" &&
    "type" in value &&
    value.type === "VEVENT"
  );
}

/**
 * Interpreta un archivo iCal localmente. Se exporta para poder probarlo
 * con archivos .ics de ejemplo antes de disponer de las URL reales.
 */
export function parseIcalBlockedDates(
  ics: string,
  from: string,
  until: string,
): string[] {
  const startMs = parseISODate(from);
  const endMs = parseISODate(until);
  const duration = (endMs - startMs) / 86_400_000;

  if (duration < 1 || duration > MAX_DAYS_PER_QUERY) {
    throw new AvailabilityError("El periodo solicitado no es válido.");
  }

  if (
    ics.length > MAX_FEED_CHARACTERS ||
    !/BEGIN:VCALENDAR/i.test(ics) ||
    !/END:VCALENDAR/i.test(ics)
  ) {
    throw new AvailabilityError(
      "La fuente no ha proporcionado un iCal válido.",
    );
  }

  const blocked = new Set<string>();
  const parsed = ical.sync.parseICS(ics);

  // parseICS también puede incluir metadatos y componentes distintos de VEVENT.
  // Se comprueba explícitamente el tipo antes de acceder a sus propiedades.
  for (const entry of Object.values(parsed)) {
    if (!isVEvent(entry)) continue;
    const component = entry;
    if (component.status?.toUpperCase() === "CANCELLED") continue;

    if (component.rrule) {
      // El parser aplica las exclusiones (EXDATE) y excepciones de recurrencia.
      const instances = ical.expandRecurringEvent(component, {
        from: new Date(startMs),
        to: new Date(endMs),
        expandOngoing: true,
        maxIterations: 10_000,
      });

      for (const instance of instances) {
        if (
          !(instance.start instanceof Date) ||
          !(instance.end instanceof Date)
        ) {
          throw new AvailabilityError("Evento recurrente incompleto en iCal.");
        }
        addEventNights(blocked, instance.start, instance.end, from, until);
      }
    } else {
      if (
        !(component.start instanceof Date) ||
        !(component.end instanceof Date)
      ) {
        throw new AvailabilityError("Evento incompleto en iCal.");
      }
      addEventNights(blocked, component.start, component.end, from, until);
    }
  }

  return [...blocked].sort();
}

/**
 * Los enlaces se establecen únicamente desde variables de entorno del servidor.
 * Se restringe el dominio para impedir peticiones a direcciones arbitrarias.
 */
function getFeedUrl(source: "airbnb" | "booking"): string {
  const value =
    source === "airbnb"
      ? process.env.AIRBNB_ICAL_URL
      : process.env.BOOKING_ICAL_URL;

  if (!value) {
    throw new AvailabilityError("Aún faltan calendarios por configurar.");
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new AvailabilityError("Una URL iCal no tiene un formato válido.");
  }

  const allowedDomain = source === "airbnb" ? "airbnb.com" : "booking.com";
  const hostname = url.hostname.toLowerCase();
  const validHost =
    hostname === allowedDomain || hostname.endsWith(`.${allowedDomain}`);

  if (
    url.protocol !== "https:" ||
    !validHost ||
    url.username ||
    url.password ||
    url.port
  ) {
    throw new AvailabilityError(
      "La URL iCal no pertenece a la plataforma esperada.",
    );
  }

  return url.toString();
}

async function readFeed(source: "airbnb" | "booking"): Promise<string> {
  const url = getFeedUrl(source);

  try {
    const response = await fetch(url, {
      headers: { Accept: "text/calendar, text/plain;q=0.9, */*;q=0.1" },
      redirect: "error", // No reenviar URL privadas a otros dominios.
      cache: "no-store",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    if (!response.ok) {
      throw new AvailabilityError("No se pudo descargar un calendario.");
    }

    const length = Number(response.headers.get("content-length"));
    if (length > MAX_FEED_CHARACTERS) {
      throw new AvailabilityError(
        "Uno de los calendarios es demasiado grande.",
      );
    }

    const content = await response.text();
    if (content.length > MAX_FEED_CHARACTERS) {
      throw new AvailabilityError(
        "Uno de los calendarios es demasiado grande.",
      );
    }
    return content;
  } catch {
    // No registrar aquí la URL ni los datos del feed: contienen tokens privados.
    throw new AvailabilityError(
      "No se pudo consultar uno de los calendarios iCal.",
    );
  }
}

/**
 * Consulta ambas plataformas y devuelve las noches ocupadas combinadas.
 * Si una plataforma falla, lanza una excepción: NO asumir fechas libres.
 *
 * @param from Primer día visible, YYYY-MM-DD (incluido).
 * @param until Día siguiente al último mostrado, YYYY-MM-DD (excluido).
 */
export async function getBlockedDates(
  from: string,
  until: string,
): Promise<AvailabilitySnapshot> {
  const start = parseISODate(from);
  const end = parseISODate(until);
  const days = (end - start) / 86_400_000;

  if (days < 1 || days > MAX_DAYS_PER_QUERY) {
    throw new AvailabilityError("El rango de consulta no es válido.");
  }

  // Ambas deben funcionar: una sola no describe toda la ocupación.
  const [airbnbICS, bookingICS] = await Promise.all([
    readFeed("airbnb"),
    readFeed("booking"),
  ]);

  const blocked = new Set<string>([
    ...parseIcalBlockedDates(airbnbICS, from, until),
    ...parseIcalBlockedDates(bookingICS, from, until),
  ]);

  return {
    blockedDates: [...blocked].sort(),
    checkedAt: new Date().toISOString(),
    provisional: true,
  };
}

/** Comprueba si todas las noches de [checkIn, checkOut) están libres. */
export function areNightsFree(
  checkIn: string,
  checkOut: string,
  blockedDates: readonly string[],
): boolean {
  const first = parseISODate(checkIn);
  const last = parseISODate(checkOut);
  const nights = (last - first) / 86_400_000;

  if (nights < 1 || nights > MAX_DAYS_PER_QUERY) return false;

  const blocked = new Set(blockedDates);
  for (let date = checkIn; date < checkOut; date = isoNextDay(date)) {
    if (blocked.has(date)) return false;
  }
  return true;
}
