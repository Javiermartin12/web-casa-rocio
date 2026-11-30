import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

/**
 * CASA ROCÍO — SITEMAP MULTIDIOMA
 *
 * Publica solo las páginas que ya existen y tienen contenido público.
 * Las páginas legales provisionales y Contacto quedan excluidas.
 *
 * SITE_URL debe contener una URL completa, por ejemplo https://dominio.es.
 * En Vercel, mientras no haya dominio propio, se utiliza automáticamente
 * VERCEL_PROJECT_PRODUCTION_URL. En desarrollo local se usa localhost.
 */

const languageTags: Record<string, string> = {
  es: "es-ES",
  en: "en-GB",
  fr: "fr-FR",
  de: "de-DE",
  it: "it-IT",
  pt: "pt-PT",
  nl: "nl-NL",
};

const publicPages = [
  { pathname: "", priority: 1 },
  { pathname: "/apartamento", priority: 0.9 },
  { pathname: "/nerja", priority: 0.8 },
  { pathname: "/disponibilidad", priority: 0.7 },
] as const;

function getSiteOrigin(): string {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit) {
    // Igual que metadataBase en src/app/[locale]/layout.tsx.
    return new URL(explicit).origin;
  }

  const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionDomain) {
    return new URL(`https://${productionDomain}`).origin;
  }

  // Solo para las pruebas locales antes de configurar el dominio.
  return "http://localhost:3000";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  const locales = routing.locales;

  return publicPages.flatMap(({ pathname, priority }) => {
    const languages: Record<string, string> = Object.fromEntries(
      locales.map((locale) => [
        languageTags[locale] ?? locale,
        `${origin}/${locale}${pathname}`,
      ]),
    );

    languages["x-default"] = `${origin}/es${pathname}`;

    return locales.map((locale) => ({
      url: `${origin}/${locale}${pathname}`,
      priority,
      alternates: { languages },
    }));
  });
}
