/**
 * CASA ROCÍO — API de consultas.
 *
 * Destino: src/app/api/consultas/route.ts
 * POST /api/consultas
 *
 * - Comprueba los datos y el consentimiento de privacidad.
 * - Valida Cloudflare Turnstile en servidor (obligatorio para el envío).
 * - Para consultas de estancia, revalida las noches en Airbnb y Booking.
 * - Envía un correo a la propiedad con Resend. NO confirma reservas.
 * - Evita exponer credenciales, enlaces iCal y detalles de errores internos.
 *
 * Compatible con Next.js 16 y cacheComponents: no exportar `dynamic`.
 * No requiere instalar el SDK de Resend (se usa su API HTTP).
 */

import { getBlockedDates } from "@/lib/availability";
import { privacyPolicyReady } from "@/config/legal";

type EnquiryKind = "stay" | "general";
type Locale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type Enquiry = {
  kind: EnquiryKind;
  locale: Locale;
  fullName: string;
  email: string;
  phone: string;
  message: string;
  guests: number | null;
  checkIn: string | null;
  checkOut: string | null;
  requestId: string;
  turnstileToken: string;
};

const NO_CACHE = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
};

function json(code: string, message: string, status: number): Response {
  return Response.json(
    { status: "error", code, message },
    { status, headers: NO_CACHE },
  );
}

function textField(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string" || value.length > maxLength) return null;
  return value.trim();
}

function validDay(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const timestamp = Date.parse(`${value}T00:00:00.000Z`);
  return Number.isFinite(timestamp) &&
    new Date(timestamp).toISOString().slice(0, 10) === value
    ? timestamp
    : null;
}

function todayInNerja(): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (kind: string) =>
    parts.find((p) => p.type === kind)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function parseEnquiry(value: unknown): Enquiry | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const form = value as Record<string, unknown>;
  if (form.kind !== "stay" && form.kind !== "general") return null;

  const locale: Locale =
    typeof form.locale === "string" &&
    ["es", "en", "fr", "de", "it", "pt", "nl", "pl"].includes(form.locale)
      ? (form.locale as Locale)
      : "es";

  const fullName = textField(form.fullName, 120);
  const email = textField(form.email, 254);
  const phone = textField(form.phone ?? "", 30);
  const message = textField(form.message ?? "", 2000);
  const requestId = textField(form.requestId, 50);
  const turnstileToken = textField(form.turnstileToken, 2048);
  const website = textField(form.website ?? "", 150);

  if (
    !fullName ||
    fullName.length < 2 ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone === null ||
    message === null ||
    !requestId ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      requestId,
    ) ||
    !turnstileToken ||
    website !== "" ||
    form.privacyAccepted !== true
  )
    return null;

  if (form.kind === "general") {
    if (!message) return null;
    return {
      kind: "general",
      locale,
      fullName,
      email,
      phone,
      message,
      guests: null,
      checkIn: null,
      checkOut: null,
      requestId,
      turnstileToken,
    };
  }

  const checkIn = textField(form.checkIn, 10);
  const checkOut = textField(form.checkOut, 10);
  const guests = form.guests;
  if (
    !checkIn ||
    !checkOut ||
    !Number.isInteger(guests) ||
    typeof guests !== "number" ||
    guests < 1 ||
    guests > 4
  )
    return null;

  const from = validDay(checkIn);
  const until = validDay(checkOut);
  if (from === null || until === null || checkIn < todayInNerja()) return null;
  const nights = (until - from) / 86_400_000;
  if (!Number.isInteger(nights) || nights < 1 || nights > 365) return null;

  return {
    kind: "stay",
    locale,
    fullName,
    email,
    phone,
    message,
    guests,
    checkIn,
    checkOut,
    requestId,
    turnstileToken,
  };
}

async function verifyTurnstile(
  token: string,
  hostname: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false;

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (!response.ok) return false;
    const data: unknown = await response.json();
    if (!data || typeof data !== "object") return false;
    const result = data as Record<string, unknown>;
    // Restringimos el token al dominio donde se ha usado el formulario.
    return result.success === true && result.hostname === hostname;
  } catch {
    return false;
  }
}

function buildMessage(form: Enquiry): string {
  const kindLabel =
    form.kind === "stay" ? "Consulta de estancia" : "Consulta general";
  return [
    "CASA ROCÍO — NUEVA CONSULTA",
    "",
    `Tipo: ${kindLabel}`,
    `Nombre: ${form.fullName}`,
    `Correo de contacto: ${form.email}`,
    `Teléfono: ${form.phone || "No indicado"}`,
    `Idioma de la web: ${form.locale}`,
    ...(form.kind === "stay"
      ? [
          `Entrada: ${form.checkIn}`,
          `Salida: ${form.checkOut}`,
          `Huéspedes: ${form.guests}`,
        ]
      : []),
    "",
    "Mensaje:",
    form.message || "Sin mensaje adicional.",
    "",
    "Esta solicitud NO confirma una reserva ni bloquea las fechas.",
    `Referencia: ${form.requestId}`,
  ].join("\n");
}

async function sendToProperty(form: Enquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return false;

  const subject =
    form.kind === "stay"
      ? `Casa Rocío — consulta de estancia (${form.checkIn} a ${form.checkOut})`
      : "Casa Rocío — nueva consulta general";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `casa-rocio/${form.requestId}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: form.email,
        subject,
        text: buildMessage(form),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) {
      // Solo el estado HTTP: no registrar claves, correos ni datos personales.
      console.error(`[Casa Rocío consultas] Resend HTTP ${response.status}`);
      return false;
    }
    return true;
  } catch {
    console.error("[Casa Rocío consultas] No se pudo contactar con Resend.");
    return false;
  }
}

export async function POST(request: Request): Promise<Response> {
  // Protección en servidor: no basta con ocultar el botón del navegador.
  // Las pruebas locales pueden hacerse con datos propios o ficticios,
  // pero en producción no se reciben consultas sin política aprobada.
  if (process.env.NODE_ENV === "production" && !privacyPolicyReady) {
    return json(
      "SEND_NOT_CONFIGURED",
      "El envío está pendiente de publicar la política de privacidad.",
      503,
    );
  }

  // El formulario funciona en el mismo origen. No se habilita CORS.
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  if (!origin || origin !== requestUrl.origin) {
    return json("INVALID_ORIGIN", "Origen de solicitud no permitido.", 403);
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return json("INVALID_CONTENT_TYPE", "Se requiere JSON.", 415);
  }
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 12_000) {
    return json("REQUEST_TOO_LARGE", "La solicitud es demasiado grande.", 413);
  }

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 12_000) {
      return json(
        "REQUEST_TOO_LARGE",
        "La solicitud es demasiado grande.",
        413,
      );
    }
    payload = JSON.parse(raw) as unknown;
  } catch {
    return json("INVALID_JSON", "Datos de solicitud incorrectos.", 400);
  }

  const form = parseEnquiry(payload);
  if (!form) {
    return json(
      "INVALID_FORM",
      "Revisa los campos y acepta la política de privacidad.",
      400,
    );
  }

  if (
    !process.env.RESEND_API_KEY ||
    !process.env.CONTACT_TO_EMAIL ||
    !process.env.CONTACT_FROM_EMAIL ||
    !process.env.TURNSTILE_SECRET_KEY
  ) {
    // No aceptar mensajes en una instalación que aún no está configurada.
    return json(
      "SEND_NOT_CONFIGURED",
      "El envío de consultas aún no está disponible.",
      503,
    );
  }

  if (!(await verifyTurnstile(form.turnstileToken, requestUrl.hostname))) {
    return json(
      "VERIFICATION_FAILED",
      "No se pudo verificar la solicitud. Vuelve a intentarlo.",
      403,
    );
  }

  if (form.kind === "stay" && form.checkIn && form.checkOut) {
    try {
      // Segunda comprobación en servidor: no fiarse del calendario del navegador.
      const availability = await getBlockedDates(form.checkIn, form.checkOut);
      if (
        availability.blockedDates.some(
          (night) => night >= form.checkIn! && night < form.checkOut!,
        )
      ) {
        return json(
          "DATES_UNAVAILABLE",
          "Las fechas solicitadas ya no están libres.",
          409,
        );
      }
    } catch {
      return json(
        "CALENDAR_UNAVAILABLE",
        "No podemos comprobar estas fechas ahora mismo.",
        503,
      );
    }
  }

  const delivered = await sendToProperty(form);
  if (!delivered) {
    return json("SEND_FAILED", "No se ha podido tramitar la consulta.", 502);
  }

  return Response.json(
    {
      status: "ok",
      message:
        "Consulta enviada. Casa Rocío deberá confirmar cualquier estancia.",
      reference: form.requestId,
    },
    { status: 200, headers: NO_CACHE },
  );
}
