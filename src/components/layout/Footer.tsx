"use client";

import Link from "next/link";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — FOOTER
 *
 * Pie de página para toda la web.
 * - Misma línea visual que la Home: crema, verde pino y detalles discretos.
 * - Responsive y traducido a los 7 idiomas del proyecto.
 * - Utiliza la locale activa mediante next-intl.
 * - Rutas sobreescribibles si la estructura del proyecto es diferente.
 *
 * Uso básico: <Footer />
 * Uso con rutas personalizadas:
 *   <Footer apartmentHref={`/${locale}/apartamento`} />
 */

type FooterCopy = {
  subtitle: string;
  navigationLabel: string;
  home: string;
  apartment: string;
  availability: string;
  contact: string;
  location: string;
  credit: string;
};

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl";

const copies: Record<SupportedLocale, FooterCopy> = {
  es: {
    subtitle: "APARTAMENTO VACACIONAL · NERJA",
    navigationLabel: "Navegación del pie de página",
    home: "Inicio",
    apartment: "El apartamento",
    availability: "Disponibilidad",
    contact: "Contacto",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    credit: "DISEÑO Y DESARROLLO · NOVASCODE",
  },
  en: {
    subtitle: "HOLIDAY APARTMENT · NERJA",
    navigationLabel: "Footer navigation",
    home: "Home",
    apartment: "The apartment",
    availability: "Availability",
    contact: "Contact",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    credit: "DESIGN & DEVELOPMENT · NOVASCODE",
  },
  fr: {
    subtitle: "APPARTEMENT DE VACANCES · NERJA",
    navigationLabel: "Navigation du pied de page",
    home: "Accueil",
    apartment: "L’appartement",
    availability: "Disponibilités",
    contact: "Contact",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    credit: "CONCEPTION ET DÉVELOPPEMENT · NOVASCODE",
  },
  de: {
    subtitle: "FERIENWOHNUNG · NERJA",
    navigationLabel: "Footernavigation",
    home: "Startseite",
    apartment: "Die Wohnung",
    availability: "Verfügbarkeit",
    contact: "Kontakt",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    credit: "DESIGN UND ENTWICKLUNG · NOVASCODE",
  },
  it: {
    subtitle: "APPARTAMENTO VACANZE · NERJA",
    navigationLabel: "Navigazione a piè di pagina",
    home: "Home",
    apartment: "L’appartamento",
    availability: "Disponibilità",
    contact: "Contatti",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    credit: "DESIGN E SVILUPPO · NOVASCODE",
  },
  pt: {
    subtitle: "APARTAMENTO DE FÉRIAS · NERJA",
    navigationLabel: "Navegação do rodapé",
    home: "Início",
    apartment: "O apartamento",
    availability: "Disponibilidade",
    contact: "Contacto",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    credit: "DESIGN E DESENVOLVIMENTO · NOVASCODE",
  },
  nl: {
    subtitle: "VAKANTIEAPPARTEMENT · NERJA",
    navigationLabel: "Voettekstnavigatie",
    home: "Home",
    apartment: "Het appartement",
    availability: "Beschikbaarheid",
    contact: "Contact",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    credit: "ONTWERP EN ONTWIKKELING · NOVASCODE",
  },
};

type FooterProps = {
  /** Si no se especifican, se utilizan /[locale] y rutas inglesas. */
  homeHref?: string;
  apartmentHref?: string;
  availabilityHref?: string;
  contactHref?: string;
  /** Para sustituir el texto inferior derecho sin tocar las traducciones. */
  creditText?: string;
};

export default function Footer({
  homeHref,
  apartmentHref,
  availabilityHref,
  contactHref,
  creditText,
}: FooterProps) {
  const locale = useLocale();
  const dictionaryKey = locale.split("-")[0] as SupportedLocale;
  const t = copies[dictionaryKey] ?? copies.es;
  const base = `/${locale}`;

  const links = [
    { label: t.home, href: homeHref ?? base },
    { label: t.apartment, href: apartmentHref ?? `${base}/apartment` },
    {
      label: t.availability,
      href: availabilityHref ?? `${base}/availability`,
    },
    { label: t.contact, href: contactHref ?? `${base}/contact` },
  ];

  return (
    <footer
      className="w-full border-t border-[#DFD9D0] bg-[#F7F4EE] text-[#294239]"
      aria-label="Casa Rocío"
    >
      <div className="mx-auto w-full max-w-[1760px] px-6 sm:px-10 lg:px-6">
        {/* MARCA + NAVEGACIÓN */}
        <div className="flex flex-col gap-10 pt-12 pb-11 sm:pt-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:pt-16 lg:pb-14">
          <Link
            href={homeHref ?? base}
            aria-label="Casa Rocío — Home"
            className="group inline-flex w-fit items-center gap-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4775D]"
          >
            <span
              aria-hidden="true"
              className="flex size-14.5 shrink-0 items-center justify-center rounded-full border border-[#748A80] font-serif text-[31px] italic leading-none text-[#294239] transition-colors duration-300 group-hover:border-[#B4775D] group-hover:text-[#B4775D]"
            >
              R
            </span>
            <span className="flex min-w-0 flex-col gap-1.5">
              <span className="font-serif text-[29px] leading-[1.05] tracking-[-0.03em] text-[#233A32] sm:text-[31px]">
                Casa Rocío.
              </span>
              <span className="text-[9px] font-medium tracking-[0.22em] text-[#988D7C] sm:text-[10px]">
                {t.subtitle}
              </span>
            </span>
          </Link>

          <nav aria-label={t.navigationLabel} className="lg:shrink-0">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-5 sm:gap-x-10 lg:gap-x-12">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center border-b border-transparent text-[14px] leading-5 text-[#395448] transition-colors duration-300 hover:border-[#B4775D] hover:text-[#B4775D] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4775D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* LÍNEA Y FIRMA INFERIOR */}
        <div className="flex flex-col gap-3 border-t border-[#DED8CD] py-6 sm:gap-4 lg:flex-row lg:items-center lg:justify-between lg:py-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.17em] text-[#A29482] sm:text-[11px]">
            {t.location}
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.17em] text-[#A29482] sm:text-[11px]">
            {creditText ?? t.credit}
          </p>
        </div>
      </div>
    </footer>
  );
}
