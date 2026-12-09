import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import type { Metadata } from "next";

import { Manrope, Cormorant_Garamond } from "next/font/google";

import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";

import "../globals.css";
import Header from "@/components/layout/Header";

/* =========================================================
   CASA ROCÍO — TIPOGRAFÍAS
========================================================= */

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-manrope",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-cormorant",
});

/* =========================================================
   SEO GENERAL — OCHO IDIOMAS

   Los metadatos específicos de Apartamento, Nerja y
   Disponibilidad se definirán en sus propias page.tsx.
========================================================= */

const seo = {
  es: {
    title: "Casa Rocío | Apartamento vacacional en Nerja",
    description:
      "Descubre Casa Rocío, un apartamento vacacional en Nerja para hasta cuatro personas, con dos dormitorios, terraza privada y piscina de temporada. Consulta tu estancia.",
    ogLocale: "es_ES",
  },
  en: {
    title: "Casa Rocío | Holiday apartment in Nerja",
    description:
      "Discover Casa Rocío, a holiday apartment in Nerja for up to four guests, with two bedrooms, a private terrace and a seasonal swimming pool. Enquire about your stay.",
    ogLocale: "en_GB",
  },
  fr: {
    title: "Casa Rocío | Appartement de vacances à Nerja",
    description:
      "Découvrez Casa Rocío, un appartement de vacances à Nerja pour quatre personnes maximum, avec deux chambres, une terrasse privée et une piscine saisonnière.",
    ogLocale: "fr_FR",
  },
  de: {
    title: "Casa Rocío | Ferienwohnung in Nerja",
    description:
      "Entdecken Sie Casa Rocío, eine Ferienwohnung in Nerja für bis zu vier Gäste mit zwei Schlafzimmern, privater Terrasse und saisonalem Pool. Aufenthalt anfragen.",
    ogLocale: "de_DE",
  },
  it: {
    title: "Casa Rocío | Appartamento vacanze a Nerja",
    description:
      "Scopri Casa Rocío, un appartamento vacanze a Nerja per un massimo di quattro ospiti, con due camere da letto, terrazza privata e piscina stagionale.",
    ogLocale: "it_IT",
  },
  pt: {
    title: "Casa Rocío | Apartamento de férias em Nerja",
    description:
      "Descubra a Casa Rocío, um apartamento de férias em Nerja para até quatro hóspedes, com dois quartos, terraço privado e piscina sazonal. Consulte a sua estadia.",
    ogLocale: "pt_PT",
  },
  nl: {
    title: "Casa Rocío | Vakantieappartement in Nerja",
    description:
      "Ontdek Casa Rocío, een vakantieappartement in Nerja voor maximaal vier gasten, met twee slaapkamers, een privéterras en een seizoensgebonden zwembad.",
    ogLocale: "nl_NL",
  },
  pl: {
    title: "Casa Rocío | Apartament wakacyjny w Nerji",
    description:
      "Odkryj Casa Rocío, apartament wakacyjny w Nerji dla maksymalnie czterech osób, z dwiema sypialniami, prywatnym tarasem i sezonowym basenem.",
    ogLocale: "pl_PL",
  },
} as const;

function siteUrl(): URL {
  return new URL("https://casarociodenerja.com");
}

/* =========================================================
   METADATOS EN FUNCIÓN DEL IDIOMA
========================================================= */

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const selected = seo[locale as keyof typeof seo] ?? seo.es;

  return {
    metadataBase: siteUrl(),
    applicationName: "Casa Rocío",
    title: {
      default: selected.title,
      template: "%s | Casa Rocío",
    },
    description: selected.description,
    openGraph: {
      type: "website",
      siteName: "Casa Rocío",
      images: [
        {
          url: "https://casarociodenerja.com/opengraph-image.jpg",
          alt: "Casa Rocío - Nerja",
        },
      ],
      title: selected.title,
      description: selected.description,
      locale: selected.ogLocale,
      alternateLocale: Object.values(seo)
        .map((item) => item.ogLocale)
        .filter((value) => value !== selected.ogLocale),
    },
    twitter: {
      card: "summary_large_image",
      images: ["https://casarociodenerja.com/opengraph-image.jpg"],
      title: selected.title,
      description: selected.description,
    },
    // Imagen social compartida ubicada en public/.
    // Los canonical y hreflang se configurarán en cada página,
    // para no apuntar todas las rutas a la portada.
  };
}

/* =========================================================
   RUTAS ESTÁTICAS POR IDIOMA
========================================================= */

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/* =========================================================
   LAYOUT PRINCIPAL MULTILINGÜE — SIN CAMBIOS FUNCIONALES
========================================================= */

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages({ locale });

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          {children}
        <FloatingWhatsApp />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
