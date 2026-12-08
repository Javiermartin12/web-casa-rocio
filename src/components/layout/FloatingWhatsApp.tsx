"use client";

import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — ACCESO FLOTANTE A WHATSAPP
 *
 * Oculto hasta que el titular confirme el número y se configure:
 * NEXT_PUBLIC_CASA_ROCIO_WHATSAPP_NUMBER=346XXXXXXXX
 *
 * Nunca se añaden datos del formulario al mensaje predefinido.
 * Montar dentro de NextIntlClientProvider, preferiblemente en [locale]/layout.tsx.
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type WhatsAppCopy = { label: string; aria: string; message: string };

const copies: Record<SupportedLocale, WhatsAppCopy> = {
  es: {
    label: "WhatsApp",
    aria: "Consultar Casa Rocío por WhatsApp (se abre otra aplicación)",
    message: "Hola, me gustaría hacer una consulta sobre Casa Rocío en Nerja.",
  },
  en: {
    label: "WhatsApp",
    aria: "Contact Casa Rocío on WhatsApp (opens another app)",
    message: "Hello, I would like to ask a question about Casa Rocío in Nerja.",
  },
  fr: {
    label: "WhatsApp",
    aria: "Contacter Casa Rocío sur WhatsApp (ouvre une autre application)",
    message: "Bonjour, je souhaiterais poser une question concernant Casa Rocío à Nerja.",
  },
  de: {
    label: "WhatsApp",
    aria: "Casa Rocío über WhatsApp kontaktieren (öffnet eine andere App)",
    message: "Hallo, ich habe eine Frage zu Casa Rocío in Nerja.",
  },
  it: {
    label: "WhatsApp",
    aria: "Contatta Casa Rocío su WhatsApp (apre un'altra applicazione)",
    message: "Salve, vorrei chiedere informazioni su Casa Rocío a Nerja.",
  },
  pt: {
    label: "WhatsApp",
    aria: "Contactar a Casa Rocío pelo WhatsApp (abre outra aplicação)",
    message: "Olá, gostaria de pedir informações sobre a Casa Rocío em Nerja.",
  },
  nl: {
    label: "WhatsApp",
    aria: "Contact opnemen met Casa Rocío via WhatsApp (opent een andere app)",
    message: "Hallo, ik heb een vraag over Casa Rocío in Nerja.",
  },
  pl: {
    label: "WhatsApp",
    aria: "Skontaktuj się z Casa Rocío przez WhatsApp (otwiera inną aplikację)",
    message: "Dzień dobry, mam pytanie dotyczące Casa Rocío w Nerja.",
  },
};

export default function FloatingWhatsApp() {
  const rawLocale = useLocale().split("-")[0].toLowerCase();
  const locale: SupportedLocale = rawLocale in copies ? (rawLocale as SupportedLocale) : "es";
  const t = copies[locale];

  // Next.js incorpora al cliente el valor público definido en compilación.
  const rawNumber = process.env.NEXT_PUBLIC_CASA_ROCIO_WHATSAPP_NUMBER ?? "";
  const phone = rawNumber.replace(/\D/g, "");

  // Formato internacional sin + ni espacios, entre 9 y 15 dígitos.
  // Sin número válido no mostramos ningún enlace.
  if (!/^[1-9]\d{8,14}$/.test(phone)) return null;

  const href = `https://wa.me/${phone}?text=${encodeURIComponent(t.message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.aria}
      title={t.aria}
      className="group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex min-h-13 items-center gap-2.5 rounded-full border border-[#B6D7D3] bg-[#176A79] px-4 py-3 text-white shadow-[0_8px_24px_rgba(16,54,49,0.22)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#125969] hover:shadow-[0_12px_28px_rgba(16,54,49,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176A79] motion-reduce:transform-none sm:right-6 sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]"
    >
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.3 11.5a8.3 8.3 0 0 1-12.1 7.4L3.5 20l1.2-4.5a8.3 8.3 0 1 1 15.6-4Z" />
        <path d="M8.8 8.4c-.5.3-.7 1-.4 1.7 1 2.5 3 4.4 5.5 5.3.8.2 1.5 0 1.8-.5l.5-.9-2.1-.9-.8 1c-1.6-.6-2.7-1.7-3.4-3.4l1-.7-1-2Z" />
      </svg>
      <span className="text-[13px] font-semibold tracking-[0.01em]">{t.label}</span>
      <span className="sr-only"> — {t.aria}</span>
    </a>
  );
}
