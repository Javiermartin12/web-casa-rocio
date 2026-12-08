"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";

/**
 * CASA ROCÍO — GALERÍA DEL APARTAMENTO
 *
 * - Filtro por zonas, sin carruseles independientes.
 * - Las categorías sin fotografías se ocultan automáticamente.
 * - En «Todas» se muestran 6 inicialmente; se pueden mostrar más.
 * - Visor a pantalla completa con teclado y gesto de deslizamiento.
 * - Las imágenes se cargan de forma diferida mediante next/image.
 * - Interfaz y leyendas en los ocho idiomas de la web.
 *
 * CÓMO AÑADIR FOTOGRAFÍAS:
 * 1. Las fotos seleccionadas ya están enlazadas en GALLERY_PHOTOS.
 * 2. Revisa la selección visual para sustituir fotos repetidas si las hubiera.
 * 3. Puedes cambiar una foto modificando únicamente su src.
 *
 * No añadas rutas de imágenes que todavía no existen: Next.js devolvería 404.
 */

type Locale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";
type Category =
  | "salon"
  | "dormitorios"
  | "cocina"
  | "bano"
  | "terraza"
  | "comunes"
  | "parking";

type Caption =
  | "salon"
  | "comedor"
  | "entrada"
  | "accesoBano"
  | "dormitorioPrincipal"
  | "segundoDormitorio"
  | "cocina"
  | "bano"
  | "terraza"
  | "vistas"
  | "piscina"
  | "exteriores"
  | "parking";

export type ApartmentGalleryPhoto = {
  id: string;
  src: string; // Ruta pública, por ejemplo /images/apartment/Cocina/Cocina.webp
  category: Category;
  caption: Caption;
  position?: string; // Por ejemplo: "center 35%" (object-position)
};

/**
 * Fotografías del alojamiento (37 en total).
 * Las rutas respetan literalmente los nombres y carpetas locales aportados.
 * Evitamos fotos turísticas de Exteriores y la imagen generada de Piscina.
 * Las fotos no visibles se cargan de forma diferida por next/image.
 * Para sustituir una imagen, cambia solo su `src`.
 */
const GALLERY_PHOTOS: ApartmentGalleryPhoto[] = [
  // Selección inicial de "Todas": variedad de espacios desde el primer vistazo.
  {
    id: "salon-01",
    src: "/images/apartment/Salon/Salon comedor.webp",
    category: "salon",
    caption: "salon",
  },
  {
    id: "principal-01",
    src: "/images/apartment/Dormitorio principal/Dormitorio principal.webp",
    category: "dormitorios",
    caption: "dormitorioPrincipal",
  },
  {
    id: "terraza-01",
    src: "/images/apartment/Terraza/Terraza.webp",
    category: "terraza",
    caption: "terraza",
  },
  {
    id: "piscina-01",
    src: "/images/apartment/Piscina/piscina.webp",
    category: "comunes",
    caption: "piscina",
  },
  {
    id: "cocina-01",
    src: "/images/apartment/Cocina/Cocina.webp",
    category: "cocina",
    caption: "cocina",
  },
  {
    id: "bano-01",
    src: "/images/apartment/Baño/Cuarto de baño.webp",
    category: "bano",
    caption: "bano",
  },
  // Resto de la selección: se muestra al elegir una zona o al pulsar "Mostrar más".
  {
    id: "segundo-01",
    src: "/images/apartment/Dormitorio pequeño/Dormitorio pequeño.webp",
    category: "dormitorios",
    caption: "segundoDormitorio",
  },
  {
    id: "parking-01",
    src: "/images/apartment/Parking/Parking.webp",
    category: "parking",
    caption: "parking",
  },
  {
    id: "salon-02",
    src: "/images/apartment/Salon/Salon 2.webp",
    category: "salon",
    caption: "salon",
  },
  {
    id: "salon-03",
    src: "/images/apartment/Salon/Salon comedor 4.webp",
    category: "salon",
    caption: "comedor",
  },
  {
    id: "principal-02",
    src: "/images/apartment/Dormitorio principal/Dormitorio principal 2.webp",
    category: "dormitorios",
    caption: "dormitorioPrincipal",
  },
  {
    id: "principal-03",
    src: "/images/apartment/Dormitorio principal/Dormitorio principal 3.webp",
    category: "dormitorios",
    caption: "dormitorioPrincipal",
  },
  {
    id: "segundo-02",
    src: "/images/apartment/Dormitorio pequeño/Dormitorio pequeño 2.webp",
    category: "dormitorios",
    caption: "segundoDormitorio",
  },
  {
    id: "segundo-03",
    src: "/images/apartment/Dormitorio pequeño/Dormitorio pequeño 3.webp",
    category: "dormitorios",
    caption: "segundoDormitorio",
  },
  {
    id: "cocina-02",
    src: "/images/apartment/Cocina/Cocina 2.webp",
    category: "cocina",
    caption: "cocina",
  },
  {
    id: "bano-02",
    src: "/images/apartment/Baño/Baño 2.webp",
    category: "bano",
    caption: "bano",
  },
  {
    id: "terraza-02",
    src: "/images/apartment/Terraza/Vistas desde terraza.webp",
    category: "terraza",
    caption: "vistas",
  },
  {
    id: "piscina-02",
    src: "/images/apartment/Piscina/IMG_20240519_124249.webp",
    category: "comunes",
    caption: "piscina",
  },
  {
    id: "piscina-03",
    src: "/images/apartment/Piscina/IMG_20240519_124301.webp",
    category: "comunes",
    caption: "piscina",
  },
  // Fotografías adicionales del alojamiento.
  {
    id: "salon-04",
    src: "/images/apartment/Salon/Salon 3.webp",
    category: "salon",
    caption: "salon",
  },
  {
    id: "salon-05",
    src: "/images/apartment/Salon/salon 4.webp",
    category: "salon",
    caption: "salon",
  },
  {
    id: "salon-06",
    src: "/images/apartment/Salon/Salon comedor 2.webp",
    category: "salon",
    caption: "comedor",
  },
  {
    id: "salon-07",
    src: "/images/apartment/Salon/salon comedor 3.webp",
    category: "salon",
    caption: "comedor",
  },
  {
    id: "salon-08",
    src: "/images/apartment/Salon/Salon comedor 5.webp",
    category: "salon",
    caption: "comedor",
  },
  {
    id: "salon-09",
    src: "/images/apartment/Salon/Salon comedor 6.webp",
    category: "salon",
    caption: "comedor",
  },
  {
    id: "salon-10",
    src: "/images/apartment/Salon/Salon comedor 7.webp",
    category: "salon",
    caption: "comedor",
  },
  {
    id: "salon-11",
    src: "/images/apartment/Salon/Salon.webp",
    category: "salon",
    caption: "salon",
  },
  {
    id: "salon-12",
    src: "/images/apartment/Salon/Entrada.webp",
    category: "salon",
    caption: "entrada",
  },
  {
    id: "salon-13",
    src: "/images/apartment/Salon/Entrada baño.webp",
    category: "salon",
    caption: "accesoBano",
  },
  {
    id: "principal-04",
    src: "/images/apartment/Dormitorio principal/Dormitorio principal 4.webp",
    category: "dormitorios",
    caption: "dormitorioPrincipal",
  },
  {
    id: "principal-05",
    src: "/images/apartment/Dormitorio principal/Dormitorio principal 5.webp",
    category: "dormitorios",
    caption: "dormitorioPrincipal",
  },
  {
    id: "principal-06",
    src: "/images/apartment/Dormitorio principal/Dormitorio principal de noche.webp",
    category: "dormitorios",
    caption: "dormitorioPrincipal",
  },
  {
    id: "principal-07",
    src: "/images/apartment/Dormitorio principal/Dormitorio principal de noche 2.webp",
    category: "dormitorios",
    caption: "dormitorioPrincipal",
  },
  {
    id: "piscina-04",
    src: "/images/apartment/Piscina/IMG_20240519_124255.webp",
    category: "comunes",
    caption: "piscina",
  },
  {
    id: "piscina-05",
    src: "/images/apartment/Piscina/IMG_20240519_124304.webp",
    category: "comunes",
    caption: "piscina",
  },
  {
    id: "piscina-06",
    src: "/images/apartment/Piscina/IMG_20240519_124341.webp",
    category: "comunes",
    caption: "piscina",
  },
  {
    id: "piscina-07",
    src: "/images/apartment/Piscina/IMG_20240519_124351.webp",
    category: "comunes",
    caption: "piscina",
  },
];

const CATEGORY_ORDER: Category[] = [
  "salon",
  "dormitorios",
  "cocina",
  "bano",
  "terraza",
  "comunes",
  "parking",
];

type GalleryCopy = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  all: string;
  categories: Record<Category, string>;
  captions: Record<Caption, string>;
  open: string;
  close: string;
  previous: string;
  next: string;
  showMore: string;
  countOne: string;
  countMany: string;
  viewer: string;
};

const TEXT: Record<Locale, GalleryCopy> = {
  es: {
    eyebrow: "02 — UNA MIRADA AL APARTAMENTO",
    title: "Espacios para",
    accent: "disfrutar.",
    intro:
      "Descubre las estancias y las zonas comunes de Casa Rocío. Elige una zona y amplía las fotografías que más te interesen.",
    all: "Todas",
    categories: {
      salon: "Salón",
      dormitorios: "Dormitorios",
      cocina: "Cocina",
      bano: "Baño",
      terraza: "Terraza",
      comunes: "Piscina y zonas comunes",
      parking: "Aparcamiento",
    },
    captions: {
      salon: "Salón y comedor",
      comedor: "Zona de comedor",
      entrada: "Entrada del apartamento",
      accesoBano: "Acceso al baño",
      dormitorioPrincipal: "Dormitorio principal",
      segundoDormitorio: "Segundo dormitorio",
      cocina: "Cocina equipada",
      bano: "Baño",
      terraza: "Terraza privada",
      vistas: "Vistas desde la terraza",
      piscina: "Piscina comunitaria",
      exteriores: "Zonas exteriores",
      parking: "Aparcamiento",
    },
    open: "Ampliar fotografía",
    close: "Cerrar galería",
    previous: "Fotografía anterior",
    next: "Fotografía siguiente",
    showMore: "Mostrar más fotografías",
    countOne: "fotografía",
    countMany: "fotografías",
    viewer: "Galería ampliada de Casa Rocío",
  },
  en: {
    eyebrow: "02 — EXPLORE THE APARTMENT",
    title: "Spaces to",
    accent: "enjoy.",
    intro:
      "Explore Casa Rocío’s rooms and shared facilities. Choose an area and open any photograph for a closer look.",
    all: "All",
    categories: {
      salon: "Living room",
      dormitorios: "Bedrooms",
      cocina: "Kitchen",
      bano: "Bathroom",
      terraza: "Terrace",
      comunes: "Pool & shared areas",
      parking: "Parking",
    },
    captions: {
      salon: "Living and dining room",
      comedor: "Dining area",
      entrada: "Apartment entrance",
      accesoBano: "Bathroom access",
      dormitorioPrincipal: "Main bedroom",
      segundoDormitorio: "Second bedroom",
      cocina: "Equipped kitchen",
      bano: "Bathroom",
      terraza: "Private terrace",
      vistas: "Views from the terrace",
      piscina: "Shared swimming pool",
      exteriores: "Outdoor areas",
      parking: "Parking",
    },
    open: "Enlarge photo",
    close: "Close gallery",
    previous: "Previous photo",
    next: "Next photo",
    showMore: "Show more photographs",
    countOne: "photo",
    countMany: "photos",
    viewer: "Casa Rocío full-screen gallery",
  },
  fr: {
    eyebrow: "02 — DÉCOUVREZ L’APPARTEMENT",
    title: "Des espaces pour",
    accent: "profiter.",
    intro:
      "Découvrez les pièces et les espaces communs de Casa Rocío. Choisissez une catégorie et agrandissez les photos.",
    all: "Toutes",
    categories: {
      salon: "Salon",
      dormitorios: "Chambres",
      cocina: "Cuisine",
      bano: "Salle de bains",
      terraza: "Terrasse",
      comunes: "Piscine et espaces communs",
      parking: "Parking",
    },
    captions: {
      salon: "Salon et salle à manger",
      comedor: "Coin repas",
      entrada: "Entrée de l’appartement",
      accesoBano: "Accès à la salle de bains",
      dormitorioPrincipal: "Chambre principale",
      segundoDormitorio: "Deuxième chambre",
      cocina: "Cuisine équipée",
      bano: "Salle de bains",
      terraza: "Terrasse privée",
      vistas: "Vue depuis la terrasse",
      piscina: "Piscine commune",
      exteriores: "Espaces extérieurs",
      parking: "Parking",
    },
    open: "Agrandir la photo",
    close: "Fermer la galerie",
    previous: "Photo précédente",
    next: "Photo suivante",
    showMore: "Voir plus de photos",
    countOne: "photo",
    countMany: "photos",
    viewer: "Galerie photos de Casa Rocío",
  },
  de: {
    eyebrow: "02 — EIN BLICK IN DIE FERIENWOHNUNG",
    title: "Räume zum",
    accent: "Genießen.",
    intro:
      "Entdecke die Zimmer und Gemeinschaftsbereiche von Casa Rocío. Wähle einen Bereich und sieh dir die Fotos in groß an.",
    all: "Alle",
    categories: {
      salon: "Wohnbereich",
      dormitorios: "Schlafzimmer",
      cocina: "Küche",
      bano: "Bad",
      terraza: "Terrasse",
      comunes: "Pool und Gemeinschaftsbereiche",
      parking: "Parkplatz",
    },
    captions: {
      salon: "Wohn- und Essbereich",
      comedor: "Essbereich",
      entrada: "Wohnungseingang",
      accesoBano: "Zugang zum Badezimmer",
      dormitorioPrincipal: "Hauptschlafzimmer",
      segundoDormitorio: "Zweites Schlafzimmer",
      cocina: "Ausgestattete Küche",
      bano: "Badezimmer",
      terraza: "Private Terrasse",
      vistas: "Blick von der Terrasse",
      piscina: "Gemeinschaftspool",
      exteriores: "Außenbereiche",
      parking: "Parkplatz",
    },
    open: "Foto vergrößern",
    close: "Galerie schließen",
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
    showMore: "Mehr Fotos anzeigen",
    countOne: "Foto",
    countMany: "Fotos",
    viewer: "Casa Rocío Fotogalerie",
  },
  it: {
    eyebrow: "02 — ALLA SCOPERTA DELL’APPARTAMENTO",
    title: "Spazi da",
    accent: "vivere.",
    intro:
      "Scopri gli ambienti e le aree comuni di Casa Rocío. Scegli una categoria e ingrandisci le fotografie.",
    all: "Tutte",
    categories: {
      salon: "Soggiorno",
      dormitorios: "Camere",
      cocina: "Cucina",
      bano: "Bagno",
      terraza: "Terrazza",
      comunes: "Piscina e aree comuni",
      parking: "Parcheggio",
    },
    captions: {
      salon: "Soggiorno e zona pranzo",
      comedor: "Zona pranzo",
      entrada: "Ingresso dell’appartamento",
      accesoBano: "Accesso al bagno",
      dormitorioPrincipal: "Camera principale",
      segundoDormitorio: "Seconda camera",
      cocina: "Cucina attrezzata",
      bano: "Bagno",
      terraza: "Terrazza privata",
      vistas: "Vista dalla terrazza",
      piscina: "Piscina condominiale",
      exteriores: "Spazi esterni",
      parking: "Parcheggio",
    },
    open: "Ingrandisci foto",
    close: "Chiudi galleria",
    previous: "Foto precedente",
    next: "Foto successiva",
    showMore: "Mostra altre foto",
    countOne: "foto",
    countMany: "foto",
    viewer: "Galleria fotografica di Casa Rocío",
  },
  pt: {
    eyebrow: "02 — CONHEÇA O APARTAMENTO",
    title: "Espaços para",
    accent: "desfrutar.",
    intro:
      "Descubra as divisões e as áreas comuns da Casa Rocío. Escolha uma categoria e amplie as fotografias.",
    all: "Todas",
    categories: {
      salon: "Sala",
      dormitorios: "Quartos",
      cocina: "Cozinha",
      bano: "Casa de banho",
      terraza: "Terraço",
      comunes: "Piscina e áreas comuns",
      parking: "Estacionamento",
    },
    captions: {
      salon: "Sala de estar e jantar",
      comedor: "Zona de refeições",
      entrada: "Entrada do apartamento",
      accesoBano: "Acesso à casa de banho",
      dormitorioPrincipal: "Quarto principal",
      segundoDormitorio: "Segundo quarto",
      cocina: "Cozinha equipada",
      bano: "Casa de banho",
      terraza: "Terraço privado",
      vistas: "Vistas do terraço",
      piscina: "Piscina partilhada",
      exteriores: "Áreas exteriores",
      parking: "Estacionamento",
    },
    open: "Ampliar fotografia",
    close: "Fechar galeria",
    previous: "Fotografia anterior",
    next: "Fotografia seguinte",
    showMore: "Mostrar mais fotografias",
    countOne: "fotografia",
    countMany: "fotografias",
    viewer: "Galeria de fotografias da Casa Rocío",
  },
  nl: {
    eyebrow: "02 — BEKIJK HET APPARTEMENT",
    title: "Ruimte om te",
    accent: "genieten.",
    intro:
      "Bekijk de kamers en gemeenschappelijke voorzieningen van Casa Rocío. Kies een categorie en vergroot de foto’s.",
    all: "Alles",
    categories: {
      salon: "Woonkamer",
      dormitorios: "Slaapkamers",
      cocina: "Keuken",
      bano: "Badkamer",
      terraza: "Terras",
      comunes: "Zwembad en gedeelde ruimtes",
      parking: "Parkeren",
    },
    captions: {
      salon: "Woon- en eetkamer",
      comedor: "Eethoek",
      entrada: "Ingang van het appartement",
      accesoBano: "Toegang tot de badkamer",
      dormitorioPrincipal: "Hoofdslaapkamer",
      segundoDormitorio: "Tweede slaapkamer",
      cocina: "Uitgeruste keuken",
      bano: "Badkamer",
      terraza: "Privéterras",
      vistas: "Uitzicht vanaf het terras",
      piscina: "Gemeenschappelijk zwembad",
      exteriores: "Buitenruimtes",
      parking: "Parkeren",
    },
    open: "Foto vergroten",
    close: "Galerij sluiten",
    previous: "Vorige foto",
    next: "Volgende foto",
    showMore: "Meer foto’s tonen",
    countOne: "foto",
    countMany: "foto’s",
    viewer: "Fotogalerij van Casa Rocío",
  },
  pl: {
    eyebrow: "02 — ODKRYJ APARTAMENT",
    title: "Przestrzeń do",
    accent: "odpoczynku.",
    intro:
      "Poznaj wnętrza i części wspólne Casa Rocío. Wybierz kategorię i powiększ interesujące Cię zdjęcia.",
    all: "Wszystkie",
    categories: {
      salon: "Salon",
      dormitorios: "Sypialnie",
      cocina: "Kuchnia",
      bano: "Łazienka",
      terraza: "Taras",
      comunes: "Basen i części wspólne",
      parking: "Parking",
    },
    captions: {
      salon: "Salon i jadalnia",
      comedor: "Jadalnia",
      entrada: "Wejście do apartamentu",
      accesoBano: "Dostęp do łazienki",
      dormitorioPrincipal: "Sypialnia główna",
      segundoDormitorio: "Druga sypialnia",
      cocina: "Wyposażona kuchnia",
      bano: "Łazienka",
      terraza: "Prywatny taras",
      vistas: "Widok z tarasu",
      piscina: "Wspólny basen",
      exteriores: "Tereny zewnętrzne",
      parking: "Parking",
    },
    open: "Powiększ zdjęcie",
    close: "Zamknij galerię",
    previous: "Poprzednie zdjęcie",
    next: "Następne zdjęcie",
    showMore: "Pokaż więcej zdjęć",
    countOne: "zdjęcie",
    countMany: "zdjęć",
    viewer: "Galeria zdjęć Casa Rocío",
  },
};

const INITIAL_ALL_COUNT = 6;

type Props = {
  /** Opcional: permite pasar una lista propia; si se omite, usa GALLERY_PHOTOS. */
  photos?: ApartmentGalleryPhoto[];
  /** Compatibilidad con las propiedades del componente anterior. */
  viewImageSrc?: string;
  livingImageSrc?: string;
  terraceImageSrc?: string;
  poolImageSrc?: string;
};

function ArrowIcon({ left = false }: { left?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-5 ${left ? "rotate-180" : ""}`}
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export default function ApartmentPhotoGallery({
  photos: customPhotos,
  viewImageSrc,
  livingImageSrc,
  terraceImageSrc,
  poolImageSrc,
}: Props) {
  // Se respetan los overrides del componente anterior, si la página los usa.
  const photos =
    customPhotos ??
    GALLERY_PHOTOS.map((photo) => {
      if (photo.id === "salon-01" && livingImageSrc)
        return { ...photo, src: livingImageSrc };
      if (photo.id === "terraza-01" && terraceImageSrc)
        return { ...photo, src: terraceImageSrc };
      if (photo.id === "terraza-02" && viewImageSrc)
        return { ...photo, src: viewImageSrc };
      if (photo.id === "piscina-01" && poolImageSrc)
        return { ...photo, src: poolImageSrc };
      return photo;
    });
  const rawLocale = useLocale().split("-")[0].toLowerCase();
  const locale: Locale = rawLocale in TEXT ? (rawLocale as Locale) : "es";
  const t = TEXT[locale];
  const [category, setCategory] = useState<Category | "all">("all");
  const [shownCount, setShownCount] = useState(INITIAL_ALL_COUNT);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStartX = useRef<number | null>(null);

  // Se ocultan categorías vacías para no mostrar bloques sin fotografías.
  const availableCategories = CATEGORY_ORDER.filter((key) =>
    photos.some((photo) => photo.category === key),
  );
  const filteredPhotos =
    category === "all"
      ? photos
      : photos.filter((photo) => photo.category === category);
  const visiblePhotos =
    category === "all" ? filteredPhotos.slice(0, shownCount) : filteredPhotos;
  const activePhoto =
    selectedIndex === null ? null : (filteredPhotos[selectedIndex] ?? null);

  function changeCategory(next: Category | "all") {
    setCategory(next);
    setShownCount(INITIAL_ALL_COUNT);
    setSelectedIndex(null);
  }

  function navigate(direction: number) {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current + direction + filteredPhotos.length) % filteredPhotos.length,
    );
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedIndex !== null && !dialog.open) dialog.showModal();
    if (selectedIndex === null && dialog.open) dialog.close();
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current + direction + filteredPhotos.length) %
              filteredPhotos.length,
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, filteredPhotos.length]);

  return (
    <section
      id="galeria"
      aria-labelledby="apartment-gallery-title"
      className="scroll-mt-20 bg-[#ECE7DF] py-12 sm:py-16 lg:py-18"
    >
      <div className="mx-auto w-full max-w-440 px-5 sm:px-9 lg:px-12">
        {/* Cabecera editorial */}
        <div className="mb-7 grid gap-5 lg:mb-9 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#AD7659] sm:text-[11px]">
              {t.eyebrow}
            </p>
            <h2
              id="apartment-gallery-title"
              className="mt-4 font-serif text-[clamp(2.5rem,4.5vw,4.6rem)] leading-[1.06] font-normal tracking-tight text-[#253B33]"
            >
              {t.title}{" "}
              <em className="font-normal text-[#B77B61]">{t.accent}</em>
            </h2>
          </div>
          <p className="max-w-135 text-sm leading-7 text-[#61706B] sm:text-base lg:justify-self-end">
            {t.intro}
          </p>
        </div>

        {/* Selector de zonas: una sola fila desplazable en móvil. */}
        <div
          aria-label={t.intro}
          className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-3 whitespace-nowrap sm:mx-0 sm:mb-7 sm:flex-wrap sm:gap-2.5 sm:px-0"
        >
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => changeCategory("all")}
            className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77B61] ${category === "all" ? "border-[#29443B] bg-[#29443B] text-white" : "border-[#CFC6B9] bg-[#FBF9F5] text-[#29443B] hover:border-[#29443B]"}`}
          >
            {t.all}
          </button>
          {availableCategories.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={category === key}
              onClick={() => changeCategory(key)}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77B61] ${category === key ? "border-[#29443B] bg-[#29443B] text-white" : "border-[#CFC6B9] bg-[#FBF9F5] text-[#29443B] hover:border-[#29443B]"}`}
            >
              {t.categories[key]}
            </button>
          ))}
        </div>

        <div className="mb-4 flex items-center justify-between gap-4">
          <span
            className="text-xs font-medium text-[#756D63]"
            aria-live="polite"
          >
            {filteredPhotos.length}{" "}
            {filteredPhotos.length === 1 ? t.countOne : t.countMany}
          </span>
          {category !== "all" && (
            <button
              type="button"
              onClick={() => changeCategory("all")}
              className="border-b border-[#B77B61] pb-1 text-xs font-semibold text-[#29443B] hover:text-[#B77B61]"
            >
              {t.all}
            </button>
          )}
        </div>

        {/* Fotos: 2 columnas en móvil, 3 en escritorio. */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {visiblePhotos.map((photo, index) => (
            <button
              type="button"
              key={photo.id}
              onClick={() => setSelectedIndex(index)}
              aria-label={`${t.open}: ${t.captions[photo.caption]} (${index + 1})`}
              className="group min-w-0 overflow-hidden rounded-lg border border-[#D7D0C5] bg-[#FBF9F5] text-left transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
            >
              <span className="relative block aspect-4/3 overflow-hidden bg-[#D7D0C5] sm:aspect-3/2">
                <Image
                  src={photo.src}
                  alt={`${t.captions[photo.caption]} · Casa Rocío`}
                  fill
                  sizes="(max-width: 639px) 48vw, (max-width: 1023px) 46vw, 31vw"
                  style={{ objectPosition: photo.position ?? "center" }}
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 flex size-8 items-center justify-center rounded-full border border-white/75 bg-black/35 text-white opacity-80 transition-opacity group-hover:opacity-100"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="size-4"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </span>
              <span className="block px-3 py-3 sm:px-4 sm:py-4">
                <span className="block font-serif text-lg leading-tight text-[#253B33] sm:text-xl">
                  {t.captions[photo.caption]}
                </span>
                <span className="mt-1 block text-[10px] font-medium uppercase tracking-wider text-[#9E745E]">
                  {t.categories[photo.category]}
                </span>
              </span>
            </button>
          ))}
        </div>

        {category === "all" && shownCount < filteredPhotos.length && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setShownCount((current) => current + INITIAL_ALL_COUNT)
              }
              className="min-h-12 border border-[#29443B] px-6 py-3 text-sm font-semibold text-[#29443B] transition-colors hover:bg-[#29443B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
            >
              {t.showMore}
            </button>
          </div>
        )}
      </div>

      {/* Visor: fotografía a tamaño completo, teclado y gesto táctil. */}
      <dialog
        ref={dialogRef}
        aria-label={t.viewer}
        onClose={() => setSelectedIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedIndex(null);
        }}
        className="m-auto h-dvh max-h-none w-screen max-w-none border-0 bg-[#12261E] p-0 text-white backdrop:bg-black/85"
      >
        {activePhoto && selectedIndex !== null && (
          <div
            className="relative flex h-full w-full flex-col px-3 pb-4 pt-16 sm:px-8 sm:pb-6 sm:pt-18"
            onTouchStart={(event) => {
              swipeStartX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              if (swipeStartX.current === null) return;
              const endX =
                event.changedTouches[0]?.clientX ?? swipeStartX.current;
              const delta = endX - swipeStartX.current;
              swipeStartX.current = null;
              if (Math.abs(delta) > 55) navigate(delta < 0 ? 1 : -1);
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label={t.close}
              className="absolute right-4 top-3 z-10 flex size-11 items-center justify-center rounded-full border border-white/40 text-2xl hover:bg-white/15 sm:right-8 sm:top-5"
            >
              ×
            </button>
            <div className="relative min-h-0 w-full flex-1">
              <Image
                src={activePhoto.src}
                alt={`${t.captions[activePhoto.caption]} · Casa Rocío`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="mx-auto mt-4 flex w-full max-w-200 items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label={t.previous}
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 hover:bg-white/15"
              >
                <ArrowIcon left />
              </button>
              <div className="min-w-0 text-center" aria-live="polite">
                <p className="truncate font-serif text-lg sm:text-xl">
                  {t.captions[activePhoto.caption]}
                </p>
                <p className="mt-1 text-xs tracking-widest text-white/70">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredPhotos.length).padStart(2, "0")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(1)}
                aria-label={t.next}
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 hover:bg-white/15"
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
