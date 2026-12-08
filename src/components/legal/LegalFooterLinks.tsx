"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { legalPagesReady, privacyPolicyReady } from "@/config/legal";

type LegalLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";
type LegalLabels = {
  navigation: string;
  notice: string;
  privacy: string;
  cookies: string;
};

const labels: Record<LegalLocale, LegalLabels> = {
  es: {
    navigation: "Información legal",
    notice: "Aviso legal",
    privacy: "Política de privacidad",
    cookies: "Política de cookies",
  },
  en: {
    navigation: "Legal information",
    notice: "Legal notice",
    privacy: "Privacy policy",
    cookies: "Cookie policy",
  },
  fr: {
    navigation: "Informations légales",
    notice: "Mentions légales",
    privacy: "Politique de confidentialité",
    cookies: "Politique de cookies",
  },
  de: {
    navigation: "Rechtliche Informationen",
    notice: "Impressum",
    privacy: "Datenschutzerklärung",
    cookies: "Cookie-Richtlinie",
  },
  it: {
    navigation: "Informazioni legali",
    notice: "Note legali",
    privacy: "Informativa sulla privacy",
    cookies: "Informativa sui cookie",
  },
  pt: {
    navigation: "Informação legal",
    notice: "Aviso legal",
    privacy: "Política de privacidade",
    cookies: "Política de cookies",
  },
  nl: {
    navigation: "Juridische informatie",
    notice: "Juridische informatie",
    privacy: "Privacyverklaring",
    cookies: "Cookiebeleid",
  },
  pl: {
    navigation: "Informacje prawne",
    notice: "Informacje prawne",
    privacy: "Polityka prywatności",
    cookies: "Polityka plików cookie",
  },
};

const legalPaths = ["aviso-legal", "privacidad", "cookies"] as const;

/** En desarrollo muestra los borradores; en producción solo cuando se hayan aprobado. */
export default function LegalFooterLinks() {
  const currentLocale = useLocale();
  const language = currentLocale.split("-")[0].toLowerCase();
  const locale: LegalLocale =
    language in labels ? (language as LegalLocale) : "es";
  const t = labels[locale];

  if (process.env.NODE_ENV === "production" && !legalPagesReady && !privacyPolicyReady) {
    return null;
  }

  const linkLabels = [t.notice, t.privacy, t.cookies];

  return (
    <nav
      aria-label={t.navigation}
      className="flex flex-wrap items-center gap-x-6 gap-y-2"
    >
      {legalPaths.map((path, index) => ({
        path,
        label: linkLabels[index]
      })).filter(({ path }) =>
        process.env.NODE_ENV !== "production" ||
        (path === "privacidad" ? privacyPolicyReady : legalPagesReady)
      ).map(({ path, label }) => (
        <Link
          key={path}
          href={`/${currentLocale}/${path}`}
          className="border-b border-transparent py-1 text-xs text-[#7C7F72] transition-colors hover:border-[#B77B61] hover:text-[#29443B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77B61]"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
