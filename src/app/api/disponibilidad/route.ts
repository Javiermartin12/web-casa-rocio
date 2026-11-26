/**
 * CASA ROCÍO — API de disponibilidad.
 *
 * Colocar en: src/app/api/disponibilidad/route.ts
 *
 * GET /api/disponibilidad
 *   Consulta los cuatro meses de calendario desde el mes actual.
 *
 * GET /api/disponibilidad?from=2026-12-01&until=2027-01-01
 *   Consulta las noches desde `from` (incluida) hasta `until` (excluida).
 *
 * Requiere src/lib/availability.ts y las variables AIRBNB_ICAL_URL
 * y BOOKING_ICAL_URL en .env.local o en Vercel.
 *
 * Nunca convierte un fallo de iCal en "fechas libres".
 */

import { getBlockedDates } from "@/lib/availability";

// El runtime por defecto de Next.js es Node.js.
// No se usan opciones de segmento incompatibles con cacheComponents.

const MAX_DAYS_PER_QUERY = 550; // Debe coincidir con availability.ts.
const DAY_IN_MS = 86_400_000;

const RESPONSE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
};

function sendJson(body: unknown, status: number): Response {
  return Response.json(body, {
    status,
    headers: RESPONSE_HEADERS,
  });
}

/** Fecha YYYY-MM-DD válida, interpretada como día civil en UTC. */
function parseDate(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const timestamp = Date.parse(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(timestamp)) return null;

  const restored = new Date(timestamp).toISOString().slice(0, 10);
  return restored === value ? timestamp : null;
}

/**
 * Rango inicial: mes actual y tres meses siguientes, en el huso del alojamiento.
 * Si no se reciben parámetros, el navegador ya puede probar el endpoint.
 */
function defaultRange(): { from: string; until: string } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(new Date());

  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);

  const from = `${year}-${String(month).padStart(2, "0")}-01`;
  const nextFourMonths = new Date(Date.UTC(year, month - 1 + 4, 1));
  const until = nextFourMonths.toISOString().slice(0, 10);

  return { from, until };
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const requestedFrom = url.searchParams.get("from");
  const requestedUntil = url.searchParams.get("until");

  // Permite omitir ambos parámetros, pero no uno solo.
  if ((requestedFrom === null) !== (requestedUntil === null)) {
    return sendJson(
      {
        status: "error",
        code: "INVALID_RANGE",
        message: "Indica ambas fechas: from y until.",
      },
      400,
    );
  }

  const range =
    requestedFrom !== null && requestedUntil !== null
      ? { from: requestedFrom, until: requestedUntil }
      : defaultRange();

  const start = parseDate(range.from);
  const end = parseDate(range.until);
  const days = start === null || end === null ? 0 : (end - start) / DAY_IN_MS;

  if (days < 1 || days > MAX_DAYS_PER_QUERY) {
    return sendJson(
      {
        status: "error",
        code: "INVALID_RANGE",
        message:
          "El intervalo debe tener fechas válidas (YYYY-MM-DD) y abarcar entre 1 y 550 días.",
      },
      400,
    );
  }

  try {
    const snapshot = await getBlockedDates(range.from, range.until);

    return sendJson(
      {
        status: "ok",
        from: range.from,
        until: range.until,
        blockedDates: snapshot.blockedDates,
        checkedAt: snapshot.checkedAt,
        provisional: snapshot.provisional,
      },
      200,
    );
  } catch {
    // No se devuelven fechas libres ni se exponen URLs privadas o detalles del feed.
    return sendJson(
      {
        status: "unavailable",
        code: "CALENDAR_UNAVAILABLE",
        message:
          "Ahora mismo no podemos comprobar la disponibilidad. Inténtalo de nuevo más tarde.",
      },
      503,
    );
  }
}
