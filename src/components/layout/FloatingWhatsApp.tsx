"use client";

import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — BOTÓN FLOTANTE DE WHATSAPP
 *
 * Botón circular, compacto y responsive.
 * Mensajes personalizados en los ocho idiomas.
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type WhatsAppCopy = {
  aria: string;
  message: string;
};

const copies: Record<SupportedLocale, WhatsAppCopy> = {
  es: {
    aria: "Contactar con Casa Rocío por WhatsApp",
    message: "Hola, me gustaría hacer una consulta sobre Casa Rocío en Nerja.",
  },
  en: {
    aria: "Contact Casa Rocío on WhatsApp",
    message: "Hello, I would like to ask a question about Casa Rocío in Nerja.",
  },
  fr: {
    aria: "Contacter Casa Rocío sur WhatsApp",
    message:
      "Bonjour, je souhaiterais poser une question concernant Casa Rocío à Nerja.",
  },
  de: {
    aria: "Casa Rocío über WhatsApp kontaktieren",
    message: "Hallo, ich habe eine Frage zu Casa Rocío in Nerja.",
  },
  it: {
    aria: "Contatta Casa Rocío su WhatsApp",
    message: "Salve, vorrei chiedere informazioni su Casa Rocío a Nerja.",
  },
  pt: {
    aria: "Contactar a Casa Rocío pelo WhatsApp",
    message: "Olá, gostaria de pedir informações sobre a Casa Rocío em Nerja.",
  },
  nl: {
    aria: "Contact opnemen met Casa Rocío via WhatsApp",
    message: "Hallo, ik heb een vraag over Casa Rocío in Nerja.",
  },
  pl: {
    aria: "Skontaktuj się z Casa Rocío przez WhatsApp",
    message: "Dzień dobry, mam pytanie dotyczące Casa Rocío w Nerja.",
  },
};

export default function FloatingWhatsApp() {
  const rawLocale = useLocale().split("-")[0].toLowerCase();

  const locale: SupportedLocale = Object.prototype.hasOwnProperty.call(
    copies,
    rawLocale,
  )
    ? (rawLocale as SupportedLocale)
    : "es";

  const t = copies[locale];

  const rawNumber = process.env.NEXT_PUBLIC_CASA_ROCIO_WHATSAPP_NUMBER ?? "";

  const phone = rawNumber.replace(/\D/g, "");

  // Ocultar el botón si no hay un número válido.
  if (!/^[1-9]\d{8,14}$/.test(phone)) return null;

  const href = `https://wa.me/${phone}?text=${encodeURIComponent(t.message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.aria}
      title={t.aria}
      className="
        fixed
        bottom-[calc(1rem+env(safe-area-inset-bottom))]
        right-4
        z-40
        flex size-12
        items-center justify-center
        rounded-full
        border border-[#B6D7D3]
        bg-[#176A79]
        text-white
        shadow-[0_6px_20px_rgba(16,54,49,0.22)]
        transition-[background-color,transform,box-shadow]
        duration-200
        hover:scale-105
        hover:bg-[#125969]
        hover:shadow-[0_10px_24px_rgba(16,54,49,0.28)]
        active:scale-95
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#176A79]
        motion-reduce:transform-none
        motion-reduce:transition-none
        sm:size-14
        sm:right-6
        sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]
      "
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-6 sm:size-7"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.85L2 22l5.3-1.39A9.9 9.9 0 1 0 12.04 2zm0 17.98a8.08 8.08 0 0 1-4.12-1.13l-.29-.17-3.15.83.84-3.07-.19-.31A8.08 8.08 0 1 1 12.04 19.98z" />
      </svg>
    </a>
  );
}
