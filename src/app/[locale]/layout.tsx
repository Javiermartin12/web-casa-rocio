import type { Metadata } from "next";

import { Manrope, Cormorant_Garamond } from "next/font/google";

import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";

import "../globals.css";
import Header from "@/components/layout/Header";

/* =========================================================
   TIPOGRAFÍAS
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
   METADATOS INICIALES
========================================================= */

export const metadata: Metadata = {
  title: "Casa Rocío | Apartamento vacacional en Nerja",

  description:
    "Descubre Casa Rocío, un apartamento vacacional en Nerja, Málaga. Conoce el alojamiento y consulta disponibilidad para tu estancia.",
};

/* =========================================================
   RUTAS ESTÁTICAS POR IDIOMA
========================================================= */

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

/* =========================================================
   TIPOS
========================================================= */

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

/* =========================================================
   LAYOUT PRINCIPAL MULTILINGÜE
========================================================= */

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Rechazar idiomas que no estén configurados.
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Mantener el renderizado estático con next-intl.
  setRequestLocale(locale);

  const messages = await getMessages({ locale });

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${cormorant.variable}`}
    >
      <body
        className="
          min-h-screen
          bg-background
          font-sans
          text-foreground
          antialiased
        "
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          {/* CABECERA COMPARTIDA */}
          <Header />

          {/* CONTENIDO DE CADA PÁGINA */}
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
