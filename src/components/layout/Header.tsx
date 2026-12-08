"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";

/* =========================================================
   CASA ROCÍO — HEADER INTELIGENTE

   Se oculta al bajar y aparece al subir.
   Mantiene navegación, idiomas y menú responsive.
   Azul #176A79: navegación y acciones; turquesa #B6D7D3: detalles.
========================================================= */

const languages: {
  code: Locale;
  name: string;
  flag: string;
}[] = [
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "nl", name: "Nederlands", flag: "🇳🇱" },
  { code: "pl", name: "Polski", flag: "🇵🇱" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
];

/* =========================================================
   UBICACIÓN — TEXTO DEL PANEL FOTOGRÁFICO DEL MENÚ
   Nerja permanece sin traducir. El litoral se adapta al idioma.
========================================================= */

const menuCoastline: Record<Locale, string> = {
  es: "NERJA · COSTA DEL SOL",
  en: "NERJA · SUNSHINE COAST",
  fr: "NERJA · CÔTE DU SOLEIL",
  de: "NERJA · SONNENKÜSTE",
  it: "NERJA · COSTA DEL SOLE",
  pt: "NERJA · COSTA DO SOL",
  nl: "NERJA · ZONNEKUST",
  pl: "NERJA · SŁONECZNE WYBRZEŻE",
};

/* =========================================================
   CONFIGURACIÓN DEL SCROLL

   Puedes modificar estos valores si quieres cambiar
   la sensibilidad del Header.
========================================================= */

const SCROLL_CONFIG = {
  topThreshold: 120,
  hideAfter: 160,
  hideDistance: 18,
  showDistance: 12,
};

/* =========================================================
   ICONOS
========================================================= */

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <path d="M5 5l14 14M19 5 5 19" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

/* =========================================================
   COMPONENTE PRINCIPAL
========================================================= */

export default function Header() {
  const currentLocale = useLocale() as Locale;
  const pathname = usePathname();

  const nav = useTranslations("Navigation");
  const header = useTranslations("Header");

  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  // Nuevo estado: controla si el Header está oculto.
  const [isHidden, setIsHidden] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  /* =======================================================
     TRADUCCIONES
  ======================================================= */

  const t = {
    home: nav("home"),
    apartment: nav("apartment"),
    nerja: nav("nerja"),
    availability: nav("availability"),

    eyebrow: header("eyebrow"),
    openMenu: header("openMenu"),
    closeMenu: header("closeMenu"),
    languages: header("languages"),
    explore: header("explore"),
    menuTitle: header("menuTitle"),
    menuDescription: header("menuDescription"),
  };

  /* =======================================================
     NAVEGACIÓN
  ======================================================= */

  const items = [
    {
      title: t.home,
      href: "/" as const,
      active: pathname === "/",
    },
    {
      title: t.apartment,
      href: "/apartamento" as const,
      active: pathname === "/apartamento",
    },
    {
      title: t.nerja,
      href: "/nerja" as const,
      active: pathname === "/nerja",
    },
    {
      title: t.availability,
      href: "/disponibilidad" as const,
      active: pathname === "/disponibilidad",
    },
  ];

  /* =======================================================
     CERRAR MENÚS
  ======================================================= */

  function closeMenus() {
    setMenuOpen(false);
    setLanguageOpen(false);
  }

  /* =======================================================
     HEADER INTELIGENTE — DETECTOR DE SCROLL

     - Hacia abajo: ocultar.
     - Hacia arriba: mostrar.
     - Cerca del inicio: siempre visible.
     - Menús abiertos: siempre visible.

     requestAnimationFrame evita actualizaciones
     innecesarias durante el desplazamiento.
  ======================================================= */

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let accumulatedDistance = 0;
    let frameId: number | null = null;

    function updateHeader() {
      frameId = null;

      const currentScrollY = Math.max(0, window.scrollY);
      const delta = currentScrollY - lastScrollY;

      lastScrollY = currentScrollY;

      // Siempre visible al principio de la página.
      if (currentScrollY < SCROLL_CONFIG.topThreshold) {
        accumulatedDistance = 0;
        setIsHidden(false);
        return;
      }

      // No ocultarlo mientras se utiliza un menú.
      if (menuOpen || languageOpen) {
        accumulatedDistance = 0;
        setIsHidden(false);
        return;
      }

      if (delta === 0) return;

      // Acumular únicamente el movimiento
      // en la misma dirección.
      if (delta > 0) {
        accumulatedDistance = Math.max(0, accumulatedDistance) + delta;
      } else {
        accumulatedDistance = Math.min(0, accumulatedDistance) + delta;
      }

      // El usuario baja: esconder el Header.
      if (
        delta > 0 &&
        currentScrollY > SCROLL_CONFIG.hideAfter &&
        accumulatedDistance >= SCROLL_CONFIG.hideDistance
      ) {
        setIsHidden(true);
        accumulatedDistance = 0;
      }

      // El usuario sube: recuperar el Header.
      if (delta < 0 && accumulatedDistance <= -SCROLL_CONFIG.showDistance) {
        setIsHidden(false);
        accumulatedDistance = 0;
      }
    }

    function handleScroll() {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateHeader);
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [menuOpen, languageOpen]);

  /* =======================================================
     CERRAR MENÚS CON ESCAPE O CLIC EXTERIOR
  ======================================================= */

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        closeMenus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  /* =======================================================
     CERRAR MENÚ MÓVIL AL PASAR A ESCRITORIO
  ======================================================= */

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    function handleBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) {
        setMenuOpen(false);
      }
    }

    media.addEventListener("change", handleBreakpoint);

    return () => {
      media.removeEventListener("change", handleBreakpoint);
    };
  }, []);

  /* =======================================================
     RENDERIZADO
  ======================================================= */

  return (
    <header
      ref={headerRef}
      onFocusCapture={() => setIsHidden(false)}
      className={`
        sticky top-0 z-50 w-full
        border-b border-[#B6D7D3]
        bg-background/95 backdrop-blur-xl

        transition-transform
        duration-300
        ease-[cubic-bezier(0.22,1,0.36,1)]

        will-change-transform
        motion-reduce:transition-none

        ${
          isHidden && !menuOpen && !languageOpen
            ? "-translate-y-full"
            : "translate-y-0"
        }
      `}
    >
      {/* =====================================================
          NAVEGACIÓN PRINCIPAL
      ===================================================== */}

      <div
        className="
          relative mx-auto flex h-19.5
          w-full max-w-[1600px]
          items-center justify-between
          gap-5 px-5
          sm:h-22.5 sm:px-8
          lg:grid lg:h-24
          lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
          lg:gap-3 lg:px-6
          xl:gap-5 xl:px-10
          2xl:px-12
        "
      >
        {/* ===================================================
            LOGOTIPO
        =================================================== */}

        <Link
          href="/"
          onClick={() => {
            closeMenus();
            setIsHidden(false);
          }}
          aria-label="Casa Rocío · Inicio"
          className="
            group flex min-w-0 shrink-0
            items-center gap-3
            text-pine no-underline
            sm:gap-4
          "
        >
          <span
            className="
              flex size-11 shrink-0
              items-center justify-center
              rounded-full
              border border-[#71877C]
              font-serif text-[29px] italic
              transition-all duration-300
              group-hover:-rotate-6
              group-hover:border-[#176A79]
              group-hover:bg-[#E8F3F0]
              sm:size-12
              motion-reduce:transition-none
            "
          >
            R
          </span>

          <span className="flex min-w-0 flex-col">
            <span
              className="
                whitespace-nowrap
                font-serif text-[28px]
                font-medium leading-none
                tracking-[-0.035em]
                sm:text-[33px]
                lg:text-[29px]
                xl:text-[33px]
              "
            >
              Casa Rocío
            </span>

            <span
              className="
                mt-2 hidden
                text-[10px] font-medium
                uppercase tracking-[0.19em]
                text-muted
                sm:block
                lg:text-[9px]
                xl:text-[10px]
              "
            >
              {t.eyebrow}
            </span>
          </span>
        </Link>

        {/* ===================================================
            NAVEGACIÓN DESKTOP
        =================================================== */}

        <nav
          aria-label={t.explore}
          className="
            hidden items-center
            justify-center gap-0
            lg:flex xl:gap-2
          "
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsHidden(false)}
              aria-current={item.active ? "page" : undefined}
              className={`
                group relative whitespace-nowrap
                rounded-full px-2 py-3
                text-[12px] font-medium
                no-underline
                transition-colors duration-300
                hover:text-[#176A79]
                xl:px-4 xl:text-[15px]
                ${item.active ? "text-[#176A79]" : "text-pine"}
              `}
            >
              {item.title}

              <span
                aria-hidden="true"
                className={`
                  absolute bottom-1 left-2 right-2
                  h-px origin-left bg-[#176A79]
                  transition-transform duration-300
                  xl:left-4 xl:right-4
                  ${
                    item.active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }
                `}
              />
            </Link>
          ))}
        </nav>

        {/* ===================================================
            CONTROLES
        =================================================== */}

        <div
          className="
            flex shrink-0 items-center
            gap-2 sm:gap-3
            lg:justify-self-end
          "
        >
          {/* =================================================
              SELECTOR DE IDIOMAS
          ================================================= */}

          <div className="relative">
            <button
              type="button"
              aria-label={t.languages}
              aria-expanded={languageOpen}
              aria-controls="casa-rocio-language-options"
              onClick={() => {
                setLanguageOpen((value) => !value);
                setMenuOpen(false);
                setIsHidden(false);
              }}
              className={`
                inline-flex h-11 items-center
                gap-2 rounded-full border
                px-3.5 text-[13px] font-semibold
                transition-all duration-300
                sm:h-12 sm:px-4
                ${
                  languageOpen
                    ? "border-[#176A79] bg-[#DCEBE8] text-[#176A79]"
                    : "border-[#B9C5BB] text-pine hover:border-[#176A79] hover:bg-[#EAF5F2]"
                }
              `}
            >
              <GlobeIcon />

              <span>{currentLocale.toUpperCase()}</span>

              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`
                  transition-transform duration-300
                  ${languageOpen ? "rotate-180" : ""}
                `}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {/* ===============================================
                DESPLEGABLE DE IDIOMAS
            =============================================== */}

            <div
              id="casa-rocio-language-options"
              aria-hidden={!languageOpen}
              inert={!languageOpen}
              className={`
                absolute right-0
                top-[calc(100%+12px)]
                z-70 w-56
                origin-top-right
                overflow-hidden
                rounded-[22px]
                border border-border-soft
                bg-[#FFFEFA] p-2
                shadow-[0_25px_70px_-25px_rgba(22,45,40,0.3)]
                transition-all duration-300 ease-out
                motion-reduce:transition-none
                ${
                  languageOpen
                    ? "visible translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none invisible -translate-y-2 scale-95 opacity-0"
                }
              `}
            >
              <p
                className="
                  px-3 pb-2 pt-2
                  text-[10px] font-semibold
                  uppercase tracking-[0.17em]
                  text-muted
                "
              >
                {t.languages}
              </p>

              {languages.map((language) => (
                <Link
                  key={language.code}
                  href={pathname}
                  locale={language.code}
                  lang={language.code}
                  hrefLang={language.code}
                  aria-current={
                    language.code === currentLocale ? "page" : undefined
                  }
                  onClick={() => {
                    closeMenus();
                    setIsHidden(false);
                  }}
                  className={`
                    flex min-h-11 items-center
                    gap-3 rounded-xl
                    px-3 py-2 text-[14px]
                    no-underline
                    transition-colors duration-200
                    ${
                      language.code === currentLocale
                        ? "bg-[#DCEBE8] font-semibold text-[#176A79]"
                        : "text-pine hover:bg-[#EAF5F2]"
                    }
                  `}
                >
                  <span aria-hidden="true" className="text-lg">
                    {language.flag}
                  </span>

                  <span className="flex-1">{language.name}</span>

                  {language.code === currentLocale && (
                    <span className="text-[#176A79]">✓</span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* =================================================
              BOTÓN MENÚ MÓVIL
          ================================================= */}

          <button
            type="button"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="casa-rocio-mobile-nav"
            onClick={() => {
              setMenuOpen((value) => !value);
              setLanguageOpen(false);
              setIsHidden(false);
            }}
            className={`
              inline-flex size-11
              items-center justify-center
              rounded-full border
              transition-all duration-300
              sm:size-12 lg:hidden
              ${
                menuOpen
                  ? "border-pine bg-pine text-white"
                  : "border-[#B9C5BB] text-pine hover:border-[#176A79] hover:bg-[#EAF5F2]"
              }
            `}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {/* =====================================================
          MENÚ RESPONSIVE
      ===================================================== */}

      <div
        id="casa-rocio-mobile-nav"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`
          absolute left-0 right-0 top-full
          z-40 max-h-[calc(100dvh-90px)]
          origin-top overflow-y-auto
          border-t border-border-soft
          bg-background
          shadow-[0_30px_55px_-25px_rgba(17,40,34,0.25)]
          transition-[opacity,transform,visibility]
          duration-300 ease-out
          motion-reduce:transition-none
          lg:hidden
          ${
            menuOpen
              ? "visible translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-3 opacity-0"
          }
        `}
      >
        <div
          className="
            mx-auto grid max-w-[1600px]
            gap-9 px-6 pb-9 pt-8
            sm:px-10 sm:pb-12 sm:pt-10
            md:grid-cols-[1.1fr_0.9fr]
          "
        >
          {/* =================================================
              ENLACES
          ================================================= */}

          <nav aria-label={t.explore}>
            <p
              className="
                mb-5 text-[11px]
                font-semibold uppercase
                tracking-[0.2em]
                text-terracotta
              "
            >
              {t.explore}
            </p>

            <div className="border-t border-border-soft">
              {items.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    closeMenus();
                    setIsHidden(false);
                  }}
                  aria-current={item.active ? "page" : undefined}
                  className="
                    group flex min-h-16
                    items-center justify-between
                    gap-4 border-b border-border-soft
                    py-3 text-pine
                    no-underline
                    transition-colors duration-300
                    hover:text-[#176A79]
                    sm:min-h-19
                  "
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="
                        w-6 text-[11px]
                        font-semibold text-[#A29F94]
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className="
                        font-serif text-[28px]
                        leading-tight
                        tracking-tight
                        transition-transform duration-300
                        group-hover:translate-x-1
                        sm:text-[35px]
                      "
                    >
                      {item.title}
                    </span>
                  </div>

                  <span
                    className="
                      text-[#8A988E]
                      transition-transform duration-300
                      group-hover:translate-x-1
                    "
                  >
                    <ArrowIcon />
                  </span>
                </Link>
              ))}
            </div>
          </nav>

          {/* =================================================
              BLOQUE INFORMATIVO TABLET
          ================================================= */}

          <aside className="relative hidden min-h-85 overflow-hidden rounded-[28px] bg-pine p-8 text-[#FFF9EF] md:flex md:flex-col md:justify-between">
            {/* Fotografía real de Nerja, conservada en public/images/nerja. */}
            <Image
              src="/images/nerja/columnas-valcon.webp"
              alt=""
              fill
              sizes="(max-width: 1023px) 42vw, 430px"
              loading="lazy"
              className="object-cover object-center"
            />

            {/* Contraste suficiente para los textos del panel. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#0B2C27]/75 via-[#10382F]/60 to-[#092820]/90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/15"
            />

            <p className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.19em] text-[#F0E7D7]">
              {menuCoastline[currentLocale] ?? menuCoastline.es}
            </p>

            <div className="relative z-10">
              <h3 className="max-w-sm font-serif text-[clamp(2.4rem,4vw,4rem)] leading-[1.04] tracking-[-0.04em] [text-shadow:0_2px_12px_rgba(0,0,0,0.3)]">
                {t.menuTitle}
              </h3>

              <p className="mt-5 max-w-sm text-[14px] leading-7 text-[#F4F0E8] [text-shadow:0_1px_8px_rgba(0,0,0,0.35)]">
                {t.menuDescription}
              </p>
            </div>

            <span className="relative z-10 text-xs tracking-[0.12em] text-[#F0E7D7]">
              CASA ROCÍO — NERJA
            </span>
          </aside>
        </div>
      </div>
    </header>
  );
}
