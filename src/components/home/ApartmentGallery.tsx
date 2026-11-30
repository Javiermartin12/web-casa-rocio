"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

/*
 * Casa Rocío — Galería de la home
 * - Tres fotografías equilibradas en escritorio.
 * - Carrusel táctil en móvil y tablet.
 * - Visor ampliado con flechas, teclado y cierre mediante Escape.
 * - Conserva las imágenes y las claves de traducción actuales.
 */

const photos = [
  {
    id: "salon",
    src: "/images/home/salon.webp",
    label: "living",
    position: "center center",
  },
  {
    id: "terraza",
    src: "/images/home/terraza-mobile.webp",
    label: "terrace",
    position: "center 45%",
  },
  {
    id: "piscina",
    src: "/images/home/piscina.webp",
    label: "pool",
    position: "center center",
  },
] as const;

type GalleryPhoto = (typeof photos)[number];

type ArrowIconProps = {
  direction?: "left" | "right";
  size?: number;
};

function ArrowIcon({ direction = "right", size = 18 }: ArrowIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={direction === "left" ? "rotate-180" : ""}
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function GalleryCard({
  photo,
  index,
  label,
  onOpen,
}: {
  photo: GalleryPhoto;
  index: number;
  label: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      data-gallery-slide
      onClick={onOpen}
      aria-label={label}
      className="group min-w-0 w-[84vw] max-w-105 shrink-0 snap-center cursor-pointer text-left outline-none sm:w-[60vw] md:w-[46vw] lg:w-auto lg:max-w-none focus-visible:ring-2 focus-visible:ring-[#A96E51] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F2EDE6]"
    >
      <span className="relative block aspect-4/3 overflow-hidden rounded-[14px] bg-[#DAD2C7] sm:aspect-3/2 lg:aspect-auto lg:h-[clamp(340px,53svh,650px)]">
        <Image
          src={photo.src}
          alt={label}
          fill
          sizes="(max-width: 639px) 84vw, (max-width: 767px) 60vw, (max-width: 1023px) 46vw, (max-width: 1600px) 31vw, 540px"
          style={{ objectPosition: photo.position }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transform-none motion-reduce:transition-none"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-black/10 transition-colors duration-300 group-hover:ring-black/5"
        />
      </span>

      <span className="mt-4 flex items-center justify-between gap-3 px-0.5">
        <span className="flex min-w-0 items-baseline gap-3">
          <span className="shrink-0 text-[11px] font-semibold tracking-[0.15em] text-[#B57859]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="truncate font-serif text-[19px] leading-tight text-[#254239] sm:text-[21px]">
            {label}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#C9C0B5] text-[#254239] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[#254239] group-hover:bg-[#254239] group-hover:text-white motion-reduce:transform-none"
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 18 18 6M8 6h10v10" />
          </svg>
        </span>
      </span>
    </button>
  );
}

export default function ApartmentGallery() {
  const t = useTranslations("ApartmentGallery");
  const locale = useLocale();
  const carouselRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  function goToSlide(index: number) {
    const nextIndex = (index + photos.length) % photos.length;
    const carousel = carouselRef.current;
    if (!carousel) return;

    const slides = carousel.querySelectorAll<HTMLElement>(
      "[data-gallery-slide]",
    );
    const slide = slides[nextIndex];
    if (!slide) return;

    const carouselRect = carousel.getBoundingClientRect();
    const slideRect = slide.getBoundingClientRect();
    const left =
      carousel.scrollLeft +
      slideRect.left -
      carouselRect.left -
      (carousel.clientWidth - slideRect.width) / 2;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    carousel.scrollTo({
      left,
      behavior: reducedMotion ? "auto" : "smooth",
    });
    setActiveIndex(nextIndex);
  }

  function handleCarouselScroll() {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const slides = carousel.querySelectorAll<HTMLElement>(
      "[data-gallery-slide]",
    );
    const carouselRect = carousel.getBoundingClientRect();
    const center = carouselRect.left + carouselRect.width / 2;
    let nearest = 0;
    let minDistance = Infinity;

    slides.forEach((slide, index) => {
      const rect = slide.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < minDistance) {
        nearest = index;
        minDistance = distance;
      }
    });

    setActiveIndex(nearest);
  }

  // Abrir y cerrar el visor sin modificar el scroll de la página.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedPhoto !== null && !dialog.open) {
      dialog.showModal();
    } else if (selectedPhoto === null && dialog.open) {
      dialog.close();
    }
  }, [selectedPhoto]);

  // Navegación por teclado cuando el visor está abierto.
  useEffect(() => {
    if (selectedPhoto === null) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      setSelectedPhoto((current) =>
        current === null
          ? null
          : (current + direction + photos.length) % photos.length,
      );
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto]);

  function changePhoto(direction: number) {
    setSelectedPhoto((current) =>
      current === null
        ? null
        : (current + direction + photos.length) % photos.length,
    );
  }

  return (
    <section
      id="galeria"
      aria-labelledby="gallery-title"
      className="scroll-mt-20 overflow-hidden bg-[#F2EDE6] py-12 sm:py-14 lg:flex lg:min-h-svh lg:items-center lg:py-[clamp(36px,5svh,68px)]"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-[clamp(32px,4vw,84px)]">
        {/* Encabezado más ligero y contenido. */}
        <div className="mb-8 border-t border-[#D9CEC1] pt-7 sm:mb-10 lg:mb-8 lg:pt-5">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#A86F52] sm:text-[11px]">
                {t("eyebrow")}
              </p>
              <h2
                id="gallery-title"
                className="mt-3 max-w-212.5 font-serif text-[clamp(2.25rem,3.5vw,3.55rem)] font-normal leading-[1.1] tracking-tight text-[#254239]"
              >
                {t("titleLead")}{" "}
                <em className="font-normal text-[#BD7957]">
                  {t("titleAccent")}
                </em>
              </h2>
            </div>

            <Link
              href={`/${locale}/apartamento#galeria`}
              className="group inline-flex w-fit shrink-0 items-center gap-3 border-b border-[#A86F52]/60 pb-2 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#254239] transition-colors duration-300 hover:border-[#254239] hover:text-[#A86F52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A86F52] sm:text-xs"
            >
              {t("viewPhotos")}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Una única galería: carrusel en móvil, tres columnas en desktop. */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          aria-label={t("viewPhotos")}
          className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 overscroll-x-contain scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-[clamp(16px,1.7vw,32px)] lg:overflow-visible lg:px-0 lg:pb-0 motion-reduce:scroll-auto"
        >
          {photos.map((photo, index) => (
            <GalleryCard
              key={photo.id}
              photo={photo}
              index={index}
              label={t(photo.label)}
              onOpen={() => setSelectedPhoto(index)}
            />
          ))}
        </div>

        {/* Controles exclusivos del carrusel táctil. */}
        <div className="mt-7 flex items-center justify-between gap-4 lg:hidden">
          <span
            aria-live="polite"
            className="text-xs font-semibold tracking-[0.16em] text-[#846B5C]"
          >
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="mx-2 text-[#B6A99C]">/</span>
            {String(photos.length).padStart(2, "0")}
          </span>

          <div className="flex items-center gap-2" aria-label={t("viewPhotos")}>
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`${t("viewPhotos")}: ${t(photo.label)}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-7 bg-[#254239]"
                    : "w-2 bg-[#254239]/25 hover:bg-[#254239]/50"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label={t("previous")}
              className="flex size-10 items-center justify-center rounded-full border border-[#BFB4A7] text-[#254239] transition-colors hover:bg-[#254239] hover:text-white"
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label={t("next")}
              className="flex size-10 items-center justify-center rounded-full border border-[#BFB4A7] text-[#254239] transition-colors hover:bg-[#254239] hover:text-white"
            >
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Visor de fotografías a pantalla completa. */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedPhoto(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelectedPhoto(null);
          }
        }}
        aria-label={t("viewPhotos")}
        className="m-auto h-dvh max-h-none w-screen max-w-none border-0 bg-[#14251F] p-4 text-white backdrop:bg-black/85 sm:p-8"
      >
        {selectedPhoto !== null && (
          <div className="relative flex h-full w-full flex-col items-center justify-center">
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label={t("close")}
              className="absolute right-0 top-0 z-20 flex size-11 items-center justify-center rounded-full border border-white/30 bg-black/20 text-[26px] font-light leading-none transition-colors hover:bg-white/15 sm:size-12"
            >
              ×
            </button>

            <div className="relative h-[min(75dvh,770px)] w-full max-w-312.5">
              <Image
                src={photos[selectedPhoto].src}
                alt={t(photos[selectedPhoto].label)}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="mt-5 flex w-full max-w-130 items-center justify-between gap-4 sm:mt-7">
              <button
                type="button"
                onClick={() => changePhoto(-1)}
                aria-label={t("previous")}
                className="flex size-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white/15 sm:size-12"
              >
                <ArrowIcon direction="left" />
              </button>

              <div className="min-w-0 text-center">
                <p className="font-serif text-lg sm:text-xl">
                  {t(photos[selectedPhoto].label)}
                </p>
                <p className="mt-1 text-xs tracking-[0.18em] text-white/60">
                  {String(selectedPhoto + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </p>
              </div>

              <button
                type="button"
                onClick={() => changePhoto(1)}
                aria-label={t("next")}
                className="flex size-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white/15 sm:size-12"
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
