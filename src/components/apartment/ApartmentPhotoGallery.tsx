"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";

/**
 * CASA ROCÍO — 03 / ESPACIOS PARA DISFRUTAR
 * Next.js + Tailwind CSS 4 + next-intl.
 *
 * Galería 2 × 2 en escritorio y una columna en móvil.
 * Cada fotografía abre un visor nativo (<dialog>) con navegación por
 * botones, teclado (flechas y Escape) y contador.
 *
 * NOTA SOBRE LA PRIMERA FOTO: No se ha proporcionado la ruta de la foto
 * panorámica que aparece en el boceto. Por seguridad, se usa la foto de
 * la terraza ya existente. Para sustituirla, pasa la prop `viewImageSrc`.
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl";

type GalleryText = {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  introduction: string;
  viewTag: string;
  viewTitle: string;
  viewAlt: string;
  livingTag: string;
  livingTitle: string;
  livingAlt: string;
  terraceTag: string;
  terraceTitle: string;
  terraceAlt: string;
  poolTag: string;
  poolTitle: string;
  poolAlt: string;
  openPhoto: string;
  close: string;
  previous: string;
  next: string;
  viewerLabel: string;
};

const translations: Record<SupportedLocale, GalleryText> = {
  es: {
    eyebrow: "03 — UNA MIRADA AL APARTAMENTO",
    headingLead: "Espacios para",
    headingAccent: "disfrutar.",
    introduction:
      "Terraza, interiores, piscina y vistas. Pulsa sobre cualquier fotografía para verla ampliada.",
    viewTag: "01 / EL PAISAJE",
    viewTitle: "Vistas desde la terraza",
    viewAlt: "Vistas hacia Nerja desde la terraza de Casa Rocío",
    livingTag: "02 / EL INTERIOR",
    livingTitle: "Salón-comedor",
    livingAlt: "Salón y comedor de Casa Rocío con acceso a la terraza",
    terraceTag: "03 / AL AIRE LIBRE",
    terraceTitle: "La terraza",
    terraceAlt: "Terraza privada de Casa Rocío",
    poolTag: "04 / PARA DESCANSAR",
    poolTitle: "La piscina",
    poolAlt: "Piscina de la urbanización de Casa Rocío",
    openPhoto: "Ampliar fotografía",
    close: "Cerrar galería",
    previous: "Fotografía anterior",
    next: "Fotografía siguiente",
    viewerLabel: "Visor de fotografías de Casa Rocío",
  },
  en: {
    eyebrow: "03 — A LOOK INSIDE THE APARTMENT",
    headingLead: "Spaces to",
    headingAccent: "enjoy.",
    introduction:
      "Terrace, interiors, pool and views. Select any photo to see it enlarged.",
    viewTag: "01 / THE VIEW",
    viewTitle: "Views from the terrace",
    viewAlt: "View towards Nerja from Casa Rocío's terrace",
    livingTag: "02 / INSIDE",
    livingTitle: "Living and dining area",
    livingAlt: "Casa Rocío's living and dining area opening onto the terrace",
    terraceTag: "03 / OUTDOORS",
    terraceTitle: "The terrace",
    terraceAlt: "Private terrace at Casa Rocío",
    poolTag: "04 / RELAX",
    poolTitle: "The pool",
    poolAlt: "Swimming pool at the Casa Rocío residential complex",
    openPhoto: "Enlarge photo",
    close: "Close gallery",
    previous: "Previous photo",
    next: "Next photo",
    viewerLabel: "Casa Rocío photo viewer",
  },
  fr: {
    eyebrow: "03 — DÉCOUVREZ L’APPARTEMENT",
    headingLead: "Des espaces pour",
    headingAccent: "profiter.",
    introduction:
      "Terrasse, intérieur, piscine et vues. Sélectionnez une photo pour l’agrandir.",
    viewTag: "01 / LA VUE",
    viewTitle: "Vue depuis la terrasse",
    viewAlt: "Vue sur Nerja depuis la terrasse de Casa Rocío",
    livingTag: "02 / L’INTÉRIEUR",
    livingTitle: "Salon et salle à manger",
    livingAlt: "Salon et salle à manger de Casa Rocío donnant sur la terrasse",
    terraceTag: "03 / À L’EXTÉRIEUR",
    terraceTitle: "La terrasse",
    terraceAlt: "Terrasse privée de Casa Rocío",
    poolTag: "04 / SE DÉTENDRE",
    poolTitle: "La piscine",
    poolAlt: "Piscine de la résidence de Casa Rocío",
    openPhoto: "Agrandir la photo",
    close: "Fermer la galerie",
    previous: "Photo précédente",
    next: "Photo suivante",
    viewerLabel: "Galerie de photos de Casa Rocío",
  },
  de: {
    eyebrow: "03 — EIN BLICK IN DAS APARTMENT",
    headingLead: "Räume zum",
    headingAccent: "Genießen.",
    introduction:
      "Terrasse, Innenräume, Pool und Aussicht. Klicke auf ein Foto, um es zu vergrößern.",
    viewTag: "01 / DER AUSBLICK",
    viewTitle: "Blick von der Terrasse",
    viewAlt: "Blick auf Nerja von der Terrasse des Casa Rocío",
    livingTag: "02 / INNENBEREICH",
    livingTitle: "Wohn- und Essbereich",
    livingAlt: "Wohn- und Essbereich des Casa Rocío mit Terrassenzugang",
    terraceTag: "03 / IM FREIEN",
    terraceTitle: "Die Terrasse",
    terraceAlt: "Private Terrasse des Casa Rocío",
    poolTag: "04 / ENTSPANNEN",
    poolTitle: "Der Pool",
    poolAlt: "Pool in der Wohnanlage des Casa Rocío",
    openPhoto: "Foto vergrößern",
    close: "Galerie schließen",
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
    viewerLabel: "Casa Rocío Fotogalerie",
  },
  it: {
    eyebrow: "03 — UNO SGUARDO ALL’APPARTAMENTO",
    headingLead: "Spazi da",
    headingAccent: "vivere.",
    introduction:
      "Terrazza, interni, piscina e panorama. Seleziona una foto per ingrandirla.",
    viewTag: "01 / IL PANORAMA",
    viewTitle: "Vista dalla terrazza",
    viewAlt: "Vista su Nerja dalla terrazza di Casa Rocío",
    livingTag: "02 / GLI INTERNI",
    livingTitle: "Soggiorno e zona pranzo",
    livingAlt:
      "Soggiorno e zona pranzo di Casa Rocío con accesso alla terrazza",
    terraceTag: "03 / ALL’APERTO",
    terraceTitle: "La terrazza",
    terraceAlt: "Terrazza privata di Casa Rocío",
    poolTag: "04 / RELAX",
    poolTitle: "La piscina",
    poolAlt: "Piscina del complesso residenziale di Casa Rocío",
    openPhoto: "Ingrandisci foto",
    close: "Chiudi galleria",
    previous: "Foto precedente",
    next: "Foto successiva",
    viewerLabel: "Galleria fotografica di Casa Rocío",
  },
  pt: {
    eyebrow: "03 — UM OLHAR SOBRE O APARTAMENTO",
    headingLead: "Espaços para",
    headingAccent: "desfrutar.",
    introduction:
      "Terraço, interiores, piscina e vistas. Selecione uma fotografia para a ampliar.",
    viewTag: "01 / A PAISAGEM",
    viewTitle: "Vistas do terraço",
    viewAlt: "Vista para Nerja a partir do terraço da Casa Rocío",
    livingTag: "02 / O INTERIOR",
    livingTitle: "Sala de estar e jantar",
    livingAlt: "Sala de estar e jantar da Casa Rocío com acesso ao terraço",
    terraceTag: "03 / AO AR LIVRE",
    terraceTitle: "O terraço",
    terraceAlt: "Terraço privado da Casa Rocío",
    poolTag: "04 / PARA RELAXAR",
    poolTitle: "A piscina",
    poolAlt: "Piscina do condomínio da Casa Rocío",
    openPhoto: "Ampliar fotografia",
    close: "Fechar galeria",
    previous: "Fotografia anterior",
    next: "Fotografia seguinte",
    viewerLabel: "Galeria de fotografias da Casa Rocío",
  },
  nl: {
    eyebrow: "03 — EEN KIJKJE IN HET APPARTEMENT",
    headingLead: "Ruimte om te",
    headingAccent: "genieten.",
    introduction:
      "Terras, interieur, zwembad en uitzicht. Klik op een foto om deze te vergroten.",
    viewTag: "01 / HET UITZICHT",
    viewTitle: "Uitzicht vanaf het terras",
    viewAlt: "Uitzicht op Nerja vanaf het terras van Casa Rocío",
    livingTag: "02 / BINNEN",
    livingTitle: "Woon- en eetkamer",
    livingAlt: "Woon- en eetkamer van Casa Rocío met toegang tot het terras",
    terraceTag: "03 / BUITEN",
    terraceTitle: "Het terras",
    terraceAlt: "Privéterras van Casa Rocío",
    poolTag: "04 / ONTSPANNEN",
    poolTitle: "Het zwembad",
    poolAlt: "Zwembad van het wooncomplex van Casa Rocío",
    openPhoto: "Foto vergroten",
    close: "Galerij sluiten",
    previous: "Vorige foto",
    next: "Volgende foto",
    viewerLabel: "Fotogalerij van Casa Rocío",
  },
};

type GalleryItem = {
  src: string;
  tag: string;
  title: string;
  alt: string;
  position: string;
};

interface ApartmentPhotoGalleryProps {
  /** Panorámica de Nerja. Si no se indica, usa la foto de terraza existente. */
  viewImageSrc?: string;
  livingImageSrc?: string;
  terraceImageSrc?: string;
  poolImageSrc?: string;
}

function ArrowIcon({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={direction === "left" ? "rotate-180" : ""}
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function ApartmentPhotoGallery({
  viewImageSrc = "/images/home/terraza-mobile.webp",
  livingImageSrc = "/images/home/salon.webp",
  terraceImageSrc = "/images/home/terraza-mobile.webp",
  poolImageSrc = "/images/home/piscina.webp",
}: ApartmentPhotoGalleryProps) {
  const currentLocale = useLocale();
  const language = currentLocale.split("-")[0] as SupportedLocale;
  const t = translations[language] ?? translations.es;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const photos: GalleryItem[] = [
    {
      src: viewImageSrc,
      tag: t.viewTag,
      title: t.viewTitle,
      alt: t.viewAlt,
      position: "object-[center_18%]",
    },
    {
      src: livingImageSrc,
      tag: t.livingTag,
      title: t.livingTitle,
      alt: t.livingAlt,
      position: "object-center",
    },
    {
      src: terraceImageSrc,
      tag: t.terraceTag,
      title: t.terraceTitle,
      alt: t.terraceAlt,
      position: "object-[center_80%]",
    },
    {
      src: poolImageSrc,
      tag: t.poolTag,
      title: t.poolTitle,
      alt: t.poolAlt,
      position: "object-center",
    },
  ];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (selectedIndex === null && dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current + direction + photos.length) % photos.length,
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, photos.length]);

  function navigate(direction: number) {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current + direction + photos.length) % photos.length,
    );
  }

  const activePhoto = selectedIndex === null ? null : photos[selectedIndex];

  return (
    <section
      id="galeria"
      aria-labelledby="apartment-gallery-title"
      className="relative overflow-hidden bg-[#ECE7DF] py-16 sm:py-20 lg:py-[clamp(76px,8svh,112px)]"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-9 lg:px-[clamp(52px,5vw,92px)]">
        {/* Cabecera editorial */}
        <div className="mb-8 grid gap-6 sm:mb-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:gap-12">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD7659] sm:text-[11px]">
              {t.eyebrow}
            </p>
            <h2
              id="apartment-gallery-title"
              className="mt-5 font-serif text-[clamp(2.75rem,4.65vw,4.5rem)] leading-[1.05] font-normal tracking-tighter text-[#253B33]"
            >
              {t.headingLead}{" "}
              <em className="font-normal text-[#B77B61]">{t.headingAccent}</em>
            </h2>
          </div>
          <p className="max-w-95 text-[14px] leading-[1.85] text-[#66716C] sm:text-[15px] lg:justify-self-end lg:pb-1">
            {t.introduction}
          </p>
        </div>

        {/* Dos columnas en escritorio, una en móvil */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {photos.map((photo, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`${t.openPhoto}: ${photo.title}`}
              className="group relative block aspect-[1.35] w-full cursor-zoom-in overflow-hidden bg-[#D3CCC2] text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#B77B61] sm:aspect-[1.32] md:aspect-[1.7] lg:aspect-[2.25] xl:aspect-[2.55]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 639px) 94vw, (max-width: 1023px) 48vw, 46vw"
                className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transition-none ${photo.position}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-transparent transition-opacity duration-500 group-hover:opacity-90"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-5 pt-16 sm:px-6 sm:pb-6 xl:px-7 xl:pb-7">
                <div className="min-w-0">
                  <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/85 sm:text-[10px]">
                    {photo.tag}
                  </p>
                  <h3 className="font-serif text-[clamp(1.6rem,2.35vw,2.15rem)] leading-[1.14] font-normal tracking-tight text-white">
                    {photo.title}
                  </h3>
                </div>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#253B33] sm:size-10">
                  <ExpandIcon />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Visor ampliado accesible */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedIndex(null)}
        aria-label={t.viewerLabel}
        className="fixed inset-0 m-auto h-dvh max-h-none w-screen max-w-none border-0 bg-[#10251D] p-0 text-[#F7F4EE] backdrop:bg-black/85"
      >
        {activePhoto && selectedIndex !== null && (
          <div className="relative flex h-full min-h-0 w-full flex-col px-4 pb-5 pt-18 sm:px-8 sm:pb-7 sm:pt-20">
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label={t.close}
              className="absolute top-4 right-4 z-20 flex size-11 items-center justify-center rounded-full border border-white/30 text-2xl leading-none text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:top-6 sm:right-8"
            >
              ×
            </button>

            <div className="relative min-h-0 w-full flex-1">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="mx-auto mt-5 flex w-full max-w-225 items-center justify-between gap-4 sm:mt-6">
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label={t.previous}
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:size-12"
              >
                <ArrowIcon direction="left" />
              </button>

              <div className="min-w-0 text-center" aria-live="polite">
                <p className="truncate font-serif text-[20px] sm:text-[24px]">
                  {activePhoto.title}
                </p>
                <p className="mt-1 text-[11px] tracking-[0.17em] text-white/65">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate(1)}
                aria-label={t.next}
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:size-12"
              >
                <ArrowIcon />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
