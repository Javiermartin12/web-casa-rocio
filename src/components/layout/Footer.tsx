"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import LegalFooterLinks from "@/components/legal/LegalFooterLinks";

/**
 * CASA ROCÍO — FOOTER
 *
 * Rutas reales del proyecto: /[locale], /apartamento, /nerja y /disponibilidad.
 * Incluye los ocho idiomas y conserva los enlaces legales existentes.
 */

type FooterCopy = {
  subtitle: string;
  navigationLabel: string;
  home: string;
  apartment: string;
  nerja: string;
  availability: string;
  location: string;
  licenseLabel: string;
  credit: string;
};

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

const TOURIST_LICENSE = "VUT/MA/03996";
const NOVASCODE_URL = "https://novascode.es/";

const REVIEW_URL = "https://g.page/r/CVIUWSi99GXfEAE/review";

const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/casarocionerja/" },
  { name: "Facebook", href: "https://www.facebook.com/CasaRocioNerja/" },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCmVFJtCfPrhKObO0XZwuxKQ",
  },
] as const;

type SocialNetwork = (typeof socialLinks)[number]["name"];

const socialCopy: Record<
  SupportedLocale,
  { follow: string; review: string; invitation: string }
> = {
  es: {
    follow: "Síguenos en redes",
    review: "Escribir una reseña en Google",
    invitation: "¿Te has alojado en Casa Rocío? Cuéntanos tu experiencia.",
  },
  en: {
    follow: "Follow us",
    review: "Write a Google review",
    invitation: "Have you stayed at Casa Rocío? Tell us about your experience.",
  },
  fr: {
    follow: "Suivez-nous",
    review: "Laisser un avis sur Google",
    invitation: "Vous avez séjourné à Casa Rocío ? Partagez votre expérience.",
  },
  de: {
    follow: "Folge uns",
    review: "Eine Google-Bewertung schreiben",
    invitation: "Warst du zu Gast in Casa Rocío? Teile deine Erfahrungen.",
  },
  it: {
    follow: "Seguici sui social",
    review: "Scrivi una recensione su Google",
    invitation: "Hai soggiornato a Casa Rocío? Raccontaci la tua esperienza.",
  },
  pt: {
    follow: "Siga-nos nas redes sociais",
    review: "Escrever uma avaliação no Google",
    invitation: "Ficou alojado na Casa Rocío? Partilhe a sua experiência.",
  },
  nl: {
    follow: "Volg ons",
    review: "Schrijf een Google-review",
    invitation: "Heb je in Casa Rocío verbleven? Deel je ervaring.",
  },
  pl: {
    follow: "Obserwuj nas",
    review: "Napisz opinię w Google",
    invitation: "Czy gościłeś w Casa Rocío? Podziel się swoim doświadczeniem.",
  },
};

function SocialIcon({ name }: { name: SocialNetwork }) {
  if (name === "Instagram") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "Facebook") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5"
        fill="currentColor"
      >
        <path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.6 1.6-1.6H17V3.8c-.3 0-1.2-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.4v8H14Z" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const copies: Record<SupportedLocale, FooterCopy> = {
  es: {
    subtitle: "APARTAMENTO VACACIONAL · NERJA",
    navigationLabel: "Navegación del pie de página",
    home: "Inicio",
    apartment: "El apartamento",
    nerja: "Descubre Nerja",
    availability: "Disponibilidad",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    licenseLabel: "REGISTRO TURÍSTICO",
    credit: "DISEÑO Y DESARROLLO · NOVASCODE",
  },
  en: {
    subtitle: "HOLIDAY APARTMENT · NERJA",
    navigationLabel: "Footer navigation",
    home: "Home",
    apartment: "The apartment",
    nerja: "Discover Nerja",
    availability: "Availability",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    licenseLabel: "TOURIST REGISTRATION",
    credit: "DESIGN & DEVELOPMENT · NOVASCODE",
  },
  fr: {
    subtitle: "APPARTEMENT DE VACANCES · NERJA",
    navigationLabel: "Navigation du pied de page",
    home: "Accueil",
    apartment: "L’appartement",
    nerja: "Découvrir Nerja",
    availability: "Disponibilités",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    licenseLabel: "ENREGISTREMENT TOURISTIQUE",
    credit: "CONCEPTION ET DÉVELOPPEMENT · NOVASCODE",
  },
  de: {
    subtitle: "FERIENWOHNUNG · NERJA",
    navigationLabel: "Footernavigation",
    home: "Startseite",
    apartment: "Die Ferienwohnung",
    nerja: "Nerja entdecken",
    availability: "Verfügbarkeit",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    licenseLabel: "TOURISTISCHE REGISTRIERUNG",
    credit: "DESIGN UND ENTWICKLUNG · NOVASCODE",
  },
  it: {
    subtitle: "APPARTAMENTO VACANZE · NERJA",
    navigationLabel: "Navigazione del piè di pagina",
    home: "Home",
    apartment: "L’appartamento",
    nerja: "Scopri Nerja",
    availability: "Disponibilità",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    licenseLabel: "REGISTRAZIONE TURISTICA",
    credit: "DESIGN E SVILUPPO · NOVASCODE",
  },
  pt: {
    subtitle: "APARTAMENTO DE FÉRIAS · NERJA",
    navigationLabel: "Navegação do rodapé",
    home: "Início",
    apartment: "O apartamento",
    nerja: "Descobrir Nerja",
    availability: "Disponibilidade",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    licenseLabel: "REGISTO TURÍSTICO",
    credit: "DESIGN E DESENVOLVIMENTO · NOVASCODE",
  },
  nl: {
    subtitle: "VAKANTIEAPPARTEMENT · NERJA",
    navigationLabel: "Voettekstnavigatie",
    home: "Home",
    apartment: "Het appartement",
    nerja: "Ontdek Nerja",
    availability: "Beschikbaarheid",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    licenseLabel: "TOERISTISCHE REGISTRATIE",
    credit: "ONTWERP EN ONTWIKKELING · NOVASCODE",
  },
  pl: {
    subtitle: "APARTAMENT WAKACYJNY · NERJA",
    navigationLabel: "Nawigacja w stopce",
    home: "Strona główna",
    apartment: "Apartament",
    nerja: "Odkryj Nerję",
    availability: "Dostępność",
    location: "CASA ROCÍO · NERJA, MÁLAGA",
    licenseLabel: "REJESTR TURYSTYCZNY",
    credit: "PROJEKT I REALIZACJA · NOVASCODE",
  },
};

type FooterProps = {
  homeHref?: string;
  apartmentHref?: string;
  nerjaHref?: string;
  availabilityHref?: string;
  creditText?: string;
};

export default function Footer({
  homeHref,
  apartmentHref,
  nerjaHref,
  availabilityHref,
  creditText,
}: FooterProps) {
  const locale = useLocale();
  const dictionaryKey = locale.split("-")[0] as SupportedLocale;
  const t = copies[dictionaryKey] ?? copies.es;
  const social = socialCopy[dictionaryKey] ?? socialCopy.es;
  const base = `/${locale}`;
  const credit = creditText ?? t.credit;
  const creditParts = credit.split(/(NOVASCODE)/gi);

  const links = [
    { label: t.home, href: homeHref ?? base },
    { label: t.apartment, href: apartmentHref ?? `${base}/apartamento` },
    { label: t.nerja, href: nerjaHref ?? `${base}/nerja` },
    {
      label: t.availability,
      href: availabilityHref ?? `${base}/disponibilidad`,
    },
  ];

  return (
    <footer
      className="w-full border-t border-[#B6D7D3] bg-[#F7F4EE] text-[#294239]"
      aria-label="Casa Rocío"
    >
      <div className="mx-auto w-full max-w-440 px-6 sm:px-10 lg:px-6">
        {/* Marca y navegación */}
        <div className="flex flex-col gap-10 pt-12 pb-11 sm:pt-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:pt-16 lg:pb-14">
          <Link
            href={homeHref ?? base}
            aria-label="Casa Rocío — Inicio"
            className="group inline-flex w-fit items-center gap-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176A79]"
          >
            <span
              aria-hidden="true"
              className="flex size-14.5 shrink-0 items-center justify-center rounded-full border border-[#748A80] font-serif text-[31px] italic leading-none text-[#294239] transition-colors duration-300 group-hover:border-[#176A79] group-hover:text-[#176A79]"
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
              <span
                aria-hidden="true"
                className="mt-1 h-0.5 w-14 bg-[#B6D7D3] transition-colors duration-300 group-hover:bg-[#176A79]"
              />
            </span>
          </Link>

          <nav aria-label={t.navigationLabel} className="lg:shrink-0">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-5 sm:gap-x-10 lg:gap-x-9 xl:gap-x-12">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center border-b border-transparent text-[14px] leading-5 text-[#395448] transition-colors duration-300 hover:border-[#176A79] hover:text-[#176A79] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176A79]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Redes sociales y reseñas: enlaces externos, sin scripts de terceros. */}
        <div className="flex flex-col gap-6 border-t border-[#B6D7D3] py-7 sm:py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#395448]">
              {social.follow}
            </p>
            <nav aria-label={social.follow} className="flex flex-wrap gap-2">
              {socialLinks.map((network) => (
                <a
                  key={network.name}
                  href={network.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={network.name}
                  title={network.name}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-[#B6D7D3] text-[#176A79] transition-colors duration-200 hover:border-[#176A79] hover:bg-[#176A79] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176A79]"
                >
                  <SocialIcon name={network.name} />
                </a>
              ))}
            </nav>
          </div>
          <div className="flex flex-col items-start gap-2 lg:items-end lg:text-right">
            <p className="text-sm leading-6 text-[#395448]">
              {social.invitation}
            </p>
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#176A79] px-4 py-2 text-sm font-semibold text-[#176A79] transition-colors duration-200 hover:bg-[#176A79] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176A79]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 shrink-0"
              >
                <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
              </svg>
              {social.review}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 shrink-0"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>

        {/* Páginas legales: se mantiene su lógica actual de publicación. */}
        <div className="border-t border-[#B6D7D3] bg-[#EAF4F1] px-4 py-5 sm:px-5 sm:py-6">
          <LegalFooterLinks />
        </div>

        {/* Ubicación, registro turístico y crédito. */}
        <div className="grid grid-cols-1 gap-4 border-t border-[#CADDD7] py-6 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-8 lg:py-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.17em] text-[#A29482] sm:text-[11px]">
            {t.location}
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#176A79] sm:text-[11px] lg:text-center">
            {t.licenseLabel} · {TOURIST_LICENSE}
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.17em] text-[#A29482] sm:text-[11px] lg:text-right">
            {creditParts.map((part, index) =>
              part.toUpperCase() === "NOVASCODE" ? (
                <a
                  key={index}
                  href={NOVASCODE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#176A79] underline decoration-[#B6D7D3] underline-offset-4 transition-colors duration-200 hover:text-[#125969] hover:decoration-[#125969] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176A79]"
                >
                  {part}
                </a>
              ) : (
                part
              ),
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
