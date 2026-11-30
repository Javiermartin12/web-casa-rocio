import type { MetadataRoute } from "next";

/**
 * CASA ROCÍO — robots.txt
 *
 * Utiliza el mismo dominio base que src/app/sitemap.ts.
 * Bloquea los despliegues de vista previa de Vercel para evitar
 * que compitan en buscadores con la web de producción.
 */
function getSiteOrigin(): string {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit) return new URL(explicit).origin;

  const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionDomain) return new URL(`https://${productionDomain}`).origin;

  return "http://localhost:3000";
}

export default function robots(): MetadataRoute.Robots {
  // Los despliegues Preview/Development de Vercel no deben rastrearse.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${getSiteOrigin()}/sitemap.xml`,
  };
}
