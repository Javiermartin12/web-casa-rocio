"use client";

import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — DESCUBRE NERJA / 02 LUGARES QUE MERECEN UNA VISITA
 *
 * Diseñado para situarse después de DiscoverNerjaIntro.
 * - Cuadrícula 2 × 2 en escritorio; una columna en móvil.
 * - Primera tarjeta fotográfica; las otras tres, editoriales.
 * - Enlaces a páginas oficiales específicas de cada destino.
 * - Traducciones internas completas para los ocho idiomas.
 * - Tailwind CSS 4: utilidades canónicas; valores personalizados solo
 *   para colores de marca y tipografía adaptable.
 *
 * Fotografía del Balcón de Europa:
 *   /public/images/nerja/columnas-valcon.webp
 * Puedes sustituirla mediante la prop featuredImageSrc.
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";
type PlaceId = "balcon" | "cueva" | "playas" | "maro";

type PlaceCopy = {
  category: string;
  name: string;
  description: string;
  action: string;
};

type SectionCopy = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  summary: string;
  imageAlt: string;
  newTab: string;
  places: Record<PlaceId, PlaceCopy>;
};

const translations: Record<SupportedLocale, SectionCopy> = {
  es: {
    eyebrow: "02 — LUGARES QUE MERECEN UNA VISITA",
    titleLead: "Lo mejor de Nerja,",
    titleAccent: "a tu ritmo.",
    summary:
      "Una selección de lugares para conocer Nerja y sus paisajes, sin horarios ni itinerarios cerrados.",
    imageAlt: "Arcos del Balcón de Europa con vistas al mar, Nerja",
    newTab: "Se abre en una pestaña nueva",
    places: {
      balcon: {
        category: "MIRADOR Y PASEO",
        name: "Balcón de Europa",
        description:
          "Uno de los enclaves más reconocibles de Nerja: un paseo abierto al Mediterráneo, con vistas a la costa y las playas cercanas.",
        action: "Conocer el destino",
      },
      cueva: {
        category: "PATRIMONIO NATURAL",
        name: "Cueva de Nerja",
        description:
          "Una cavidad de gran interés geológico y patrimonial, situada junto a Maro. Consulta las entradas y los horarios en su web oficial antes de ir.",
        action: "Web oficial de la Cueva",
      },
      playas: {
        category: "MAR Y DESCANSO",
        name: "Calahonda y Burriana",
        description:
          "Dos playas con ambientes diferentes: Calahonda, junto al Balcón de Europa, y Burriana, con paseo marítimo y servicios de playa.",
        action: "Descubrir las playas",
      },
      maro: {
        category: "PAISAJE PROTEGIDO",
        name: "Maro y sus acantilados",
        description:
          "Al este de Nerja, el litoral de Maro y el paraje de Maro-Cerro Gordo muestran el lado más natural y escarpado de esta costa.",
        action: "Conocer su entorno",
      },
    },
  },
  en: {
    eyebrow: "02 — PLACES WORTH EXPLORING",
    titleLead: "The best of Nerja,",
    titleAccent: "at your own pace.",
    summary:
      "A selection of places to discover Nerja and its landscapes, without a fixed schedule or itinerary.",
    imageAlt: "Arches of Balcón de Europa overlooking the sea, Nerja",
    newTab: "Opens in a new tab",
    places: {
      balcon: {
        category: "VIEWPOINT & PROMENADE",
        name: "Balcón de Europa",
        description:
          "One of Nerja’s most recognisable spots: a seafront promenade overlooking the Mediterranean, the coastline and nearby beaches.",
        action: "Explore this place",
      },
      cueva: {
        category: "NATURAL HERITAGE",
        name: "Nerja Cave",
        description:
          "A remarkable cave near Maro, known for its geological and cultural heritage. Check the official website for tickets and visiting hours.",
        action: "Official cave website",
      },
      playas: {
        category: "SEA & RELAXATION",
        name: "Calahonda & Burriana",
        description:
          "Two beaches with different atmospheres: Calahonda beside the Balcón de Europa, and Burriana with its promenade and beach facilities.",
        action: "Discover the beaches",
      },
      maro: {
        category: "PROTECTED LANDSCAPE",
        name: "Maro and its cliffs",
        description:
          "East of Nerja, the Maro coast and the Maro–Cerro Gordo protected area reveal a wilder, more rugged side of the coastline.",
        action: "Explore the area",
      },
    },
  },
  fr: {
    eyebrow: "02 — LIEUX À DÉCOUVRIR",
    titleLead: "Le meilleur de Nerja,",
    titleAccent: "à votre rythme.",
    summary:
      "Quelques lieux à découvrir pour apprécier Nerja et ses paysages, sans horaires ni itinéraire imposés.",
    imageAlt: "Arcades du Balcón de Europa avec vue sur la mer, Nerja",
    newTab: "S’ouvre dans un nouvel onglet",
    places: {
      balcon: {
        category: "BELVÉDÈRE ET PROMENADE",
        name: "Balcón de Europa",
        description:
          "L’un des lieux emblématiques de Nerja : une promenade face à la Méditerranée, avec vue sur la côte et les plages voisines.",
        action: "Découvrir le lieu",
      },
      cueva: {
        category: "PATRIMOINE NATUREL",
        name: "Grotte de Nerja",
        description:
          "Une cavité remarquable près de Maro, d’un grand intérêt géologique et patrimonial. Consultez le site officiel pour les billets et les horaires.",
        action: "Site officiel de la grotte",
      },
      playas: {
        category: "MER ET DÉTENTE",
        name: "Calahonda et Burriana",
        description:
          "Deux plages aux ambiances différentes : Calahonda, près du Balcón de Europa, et Burriana, avec sa promenade et ses services de plage.",
        action: "Découvrir les plages",
      },
      maro: {
        category: "PAYSAGE PROTÉGÉ",
        name: "Maro et ses falaises",
        description:
          "À l’est de Nerja, le littoral de Maro et le site protégé de Maro–Cerro Gordo dévoilent un paysage plus sauvage et escarpé.",
        action: "Découvrir les environs",
      },
    },
  },
  de: {
    eyebrow: "02 — SEHENSWERTE ORTE",
    titleLead: "Nerjas schönste Seiten,",
    titleAccent: "in deinem Tempo.",
    summary:
      "Ausgewählte Orte, um Nerja und seine Landschaften zu entdecken – ganz ohne festen Zeitplan.",
    imageAlt: "Bögen des Balcón de Europa mit Meerblick, Nerja",
    newTab: "Öffnet sich in einem neuen Tab",
    places: {
      balcon: {
        category: "AUSSICHTSPUNKT & PROMENADE",
        name: "Balcón de Europa",
        description:
          "Einer der bekanntesten Orte Nerjas: eine Promenade mit Blick auf das Mittelmeer, die Küste und die nahe gelegenen Strände.",
        action: "Ort entdecken",
      },
      cueva: {
        category: "NATURERBE",
        name: "Höhle von Nerja",
        description:
          "Eine beeindruckende Höhle bei Maro mit geologischer und kulturhistorischer Bedeutung. Tickets und Öffnungszeiten findest du auf der offiziellen Website.",
        action: "Offizielle Höhlenwebsite",
      },
      playas: {
        category: "MEER & ERHOLUNG",
        name: "Calahonda und Burriana",
        description:
          "Zwei Strände mit unterschiedlichem Charakter: Calahonda direkt am Balcón de Europa und Burriana mit Promenade und Strandangeboten.",
        action: "Strände entdecken",
      },
      maro: {
        category: "GESCHÜTZTE LANDSCHAFT",
        name: "Maro und seine Klippen",
        description:
          "Östlich von Nerja zeigen die Küste von Maro und das Schutzgebiet Maro–Cerro Gordo die wildere, zerklüftete Seite der Region.",
        action: "Umgebung erkunden",
      },
    },
  },
  it: {
    eyebrow: "02 — LUOGHI DA SCOPRIRE",
    titleLead: "Il meglio di Nerja,",
    titleAccent: "con i tuoi tempi.",
    summary:
      "Una selezione di luoghi per conoscere Nerja e i suoi paesaggi, senza orari né itinerari prestabiliti.",
    imageAlt: "Archi del Balcón de Europa con vista sul mare, Nerja",
    newTab: "Si apre in una nuova scheda",
    places: {
      balcon: {
        category: "BELVEDERE E PASSEGGIATA",
        name: "Balcón de Europa",
        description:
          "Uno dei luoghi simbolo di Nerja: una passeggiata affacciata sul Mediterraneo, con vista sulla costa e sulle spiagge vicine.",
        action: "Scopri il luogo",
      },
      cueva: {
        category: "PATRIMONIO NATURALE",
        name: "Grotta di Nerja",
        description:
          "Una grotta nei pressi di Maro, di grande interesse geologico e culturale. Consulta il sito ufficiale per biglietti e orari di visita.",
        action: "Sito ufficiale della grotta",
      },
      playas: {
        category: "MARE E RELAX",
        name: "Calahonda e Burriana",
        description:
          "Due spiagge dall’atmosfera diversa: Calahonda accanto al Balcón de Europa e Burriana, con lungomare e servizi balneari.",
        action: "Scopri le spiagge",
      },
      maro: {
        category: "PAESAGGIO PROTETTO",
        name: "Maro e le sue scogliere",
        description:
          "A est di Nerja, la costa di Maro e l’area protetta di Maro–Cerro Gordo mostrano il volto più naturale e selvaggio del litorale.",
        action: "Esplora i dintorni",
      },
    },
  },
  pt: {
    eyebrow: "02 — LUGARES A VISITAR",
    titleLead: "O melhor de Nerja,",
    titleAccent: "ao seu ritmo.",
    summary:
      "Uma seleção de lugares para descobrir Nerja e as suas paisagens, sem horários nem itinerários rígidos.",
    imageAlt: "Arcos do Balcón de Europa com vista para o mar, Nerja",
    newTab: "Abre num novo separador",
    places: {
      balcon: {
        category: "MIRADOURO E PASSEIO",
        name: "Balcón de Europa",
        description:
          "Um dos lugares mais emblemáticos de Nerja: um passeio aberto ao Mediterrâneo, com vistas sobre a costa e as praias próximas.",
        action: "Conhecer o local",
      },
      cueva: {
        category: "PATRIMÓNIO NATURAL",
        name: "Gruta de Nerja",
        description:
          "Uma gruta de grande interesse geológico e patrimonial, junto a Maro. Consulte o site oficial para conhecer os bilhetes e horários.",
        action: "Site oficial da gruta",
      },
      playas: {
        category: "MAR E DESCANSO",
        name: "Calahonda e Burriana",
        description:
          "Duas praias com ambientes diferentes: Calahonda, junto ao Balcón de Europa, e Burriana, com passeio marítimo e serviços de praia.",
        action: "Descobrir as praias",
      },
      maro: {
        category: "PAISAGEM PROTEGIDA",
        name: "Maro e as suas falésias",
        description:
          "A leste de Nerja, a costa de Maro e a área protegida de Maro–Cerro Gordo revelam o lado mais natural e escarpado deste litoral.",
        action: "Conhecer a região",
      },
    },
  },
  nl: {
    eyebrow: "02 — PLEKKEN DIE EEN BEZOEK WAARD ZIJN",
    titleLead: "Het mooiste van Nerja,",
    titleAccent: "op je eigen tempo.",
    summary:
      "Een selectie van plekken om Nerja en het landschap te ontdekken, zonder vast tijdschema of uitgestippelde route.",
    imageAlt: "Bogen van het Balcón de Europa met uitzicht op zee, Nerja",
    newTab: "Opent in een nieuw tabblad",
    places: {
      balcon: {
        category: "UITKIJKPUNT & WANDELPROMENADE",
        name: "Balcón de Europa",
        description:
          "Een van de bekendste plekken van Nerja: een promenade met uitzicht op de Middellandse Zee, de kust en de stranden vlakbij.",
        action: "Ontdek deze plek",
      },
      cueva: {
        category: "NATUURLIJK ERFGOED",
        name: "Grot van Nerja",
        description:
          "Een bijzondere grot bij Maro met grote geologische en cultuurhistorische waarde. Bekijk de officiële website voor tickets en openingstijden.",
        action: "Officiële website",
      },
      playas: {
        category: "ZEE & ONTSPANNING",
        name: "Calahonda en Burriana",
        description:
          "Twee stranden met een eigen sfeer: Calahonda naast het Balcón de Europa en Burriana met een boulevard en strandvoorzieningen.",
        action: "Ontdek de stranden",
      },
      maro: {
        category: "BESCHERMD LANDSCHAP",
        name: "Maro en de kliffen",
        description:
          "Ten oosten van Nerja laten de kust van Maro en het beschermde gebied Maro–Cerro Gordo de ruigere, natuurlijke kant van de streek zien.",
        action: "Verken de omgeving",
      },
    },
  },
  pl: {
    eyebrow: "02 — MIEJSCA WARTE ODWIEDZENIA",
    titleLead: "Najpiękniejsze zakątki Nerji,",
    titleAccent: "we własnym tempie.",
    summary:
      "Odkryj najciekawsze miejsca Nerji i jej okolic — bez sztywnego planu i pośpiechu.",
    imageAlt: "Kolumny i widok na morze przy Balkonie Europy w Nerji",
    newTab: "Otwiera się w nowej karcie",
    places: {
      balcon: {
        category: "PUNKT WIDOKOWY I PROMENADA",
        name: "Balcón de Europa",
        description:
          "Jedno z najbardziej charakterystycznych miejsc Nerji: nadmorska promenada z widokiem na Morze Śródziemne, wybrzeże i pobliskie plaże.",
        action: "Poznaj to miejsce",
      },
      cueva: {
        category: "DZIEDZICTWO PRZYRODNICZE",
        name: "Jaskinia Nerja",
        description:
          "Niezwykła jaskinia w pobliżu Maro, ceniona za walory geologiczne i historyczne. Przed wizytą sprawdź bilety oraz godziny otwarcia na oficjalnej stronie.",
        action: "Oficjalna strona jaskini",
      },
      playas: {
        category: "MORZE I WYPOCZYNEK",
        name: "Calahonda i Burriana",
        description:
          "Dwie plaże o odmiennym charakterze: Calahonda tuż obok Balkonu Europy oraz Burriana z promenadą i zapleczem plażowym.",
        action: "Odkryj plaże",
      },
      maro: {
        category: "CHRONIONY KRAJOBRAZ",
        name: "Maro i jego klify",
        description:
          "Na wschód od Nerji wybrzeże Maro i chroniony obszar Maro–Cerro Gordo odsłaniają bardziej dziką, skalistą stronę regionu.",
        action: "Odkryj okolicę",
      },
    },
  },
};

const officialUrls: Record<PlaceId, string> = {
  balcon: "https://visitanerja.es/atracciones/balcon-de-europa/",
  cueva: "https://cuevadenerja.es/",
  // El portal turístico incluye las fichas de Calahonda y Burriana.
  playas: "https://visitanerja.es/playas/",
  maro: "https://www.juntadeandalucia.es/medioambiente/portal/areas-tematicas/espacios-protegidos/legislacion-autonomica-nacional/parajes-naturales/paraje-natural-acantilados-maro-cerro-gordo",
};

interface DiscoverNerjaPlacesProps {
  /** Fotografía ubicada en /public. Se puede reemplazar por la del Balcón de Europa. */
  featuredImageSrc?: string;
  /** Permite cambiar enlaces sin editar el componente. */
  hrefs?: Partial<Record<PlaceId, string>>;
}

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

function PlaceLink({
  href,
  action,
  newTab,
  featured = false,
}: {
  href: string;
  action: string;
  newTab: string;
  featured?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/link relative z-20 mt-auto inline-flex w-fit items-center gap-1.5 border-b pb-1.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61] ${
        featured
          ? "border-[#FAF8F3]/70 text-[#FAF8F3] hover:border-white hover:text-white"
          : "border-[#B77B61] text-[#A4694E] hover:border-[#263B32] hover:text-[#263B32]"
      }`}
    >
      <span>{action}</span>
      <span className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transform-none">
        <ArrowUpRight />
      </span>
      <span className="sr-only">({newTab})</span>
    </a>
  );
}

function EditorialCard({
  number,
  place,
  href,
  newTab,
  muted = false,
}: {
  number: string;
  place: PlaceCopy;
  href: string;
  newTab: string;
  muted?: boolean;
}) {
  return (
    <article
      className={`flex min-h-88 min-w-0 flex-col border border-[#DDD5C9] p-7 sm:p-9 xl:p-11 ${
        muted ? "bg-[#E4DDD1]" : "bg-[#FAF8F5]"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-serif text-2xl text-[#B77B61] sm:text-3xl">
          {number} /
        </span>
        <span className="max-w-1/2 text-right text-[10px] font-semibold uppercase tracking-widest text-[#A5765E] sm:text-xs">
          {place.category}
        </span>
      </div>

      <h3 className="mt-9 font-serif text-[clamp(2.1rem,3vw,3.2rem)] leading-tight font-normal tracking-tight text-[#263B32]">
        {place.name}
      </h3>
      <p className="mt-4 mb-8 max-w-170 text-[15px] leading-7 text-[#65736D] sm:text-base sm:leading-8">
        {place.description}
      </p>
      <PlaceLink href={href} action={place.action} newTab={newTab} />
    </article>
  );
}

export default function DiscoverNerjaPlaces({
  hrefs,
}: DiscoverNerjaPlacesProps) {
  const currentLocale = useLocale();
  const language = currentLocale.split("-")[0].toLowerCase();
  const locale: SupportedLocale = Object.prototype.hasOwnProperty.call(
    translations,
    language,
  )
    ? (language as SupportedLocale)
    : "es";
  const t = translations[locale];

  const getHref = (id: PlaceId) => hrefs?.[id] ?? officialUrls[id];

  return (
    <section
      id="lugares-destacados"
      aria-labelledby="discover-nerja-places-title"
      className="scroll-mt-20 bg-[#EFEAE2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-450 px-5 sm:px-9 lg:px-20 2xl:px-24">
        {/* Encabezado editorial. */}
        <div className="mb-10 grid grid-cols-1 gap-7 lg:mb-12 lg:grid-cols-3 lg:items-end lg:gap-14">
          <div className="min-w-0 lg:col-span-2">
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.23em] text-[#A66E51] sm:mb-7 sm:text-xs">
              {t.eyebrow}
            </p>
            <h2
              id="discover-nerja-places-title"
              className="max-w-195 font-serif text-[clamp(3rem,4.7vw,5.25rem)] leading-[1.05] font-normal tracking-tight text-[#263B32]"
            >
              {t.titleLead}{" "}
              <em className="font-normal text-[#B77B61]">{t.titleAccent}</em>
            </h2>
          </div>
          <p className="max-w-120 text-[15px] leading-7 text-[#66756F] lg:justify-self-end lg:pb-2 lg:text-base lg:leading-8">
            {t.summary}
          </p>
        </div>

        {/* Cuatro lugares. La primera tarjeta usa una fotografía; las demás son editoriales. */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          <article className="group relative isolate flex min-h-88 min-w-0 flex-col overflow-hidden bg-[#17382F] p-7 text-[#FAF8F3] sm:p-9 xl:p-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-[#0D2B25]/85 via-[#0D2B25]/55 to-[#0D2B25]/20"
            />
            <div className="relative z-20 flex items-start justify-between gap-4">
              <span className="font-serif text-2xl text-[#E6B59F] sm:text-3xl">
                01 /
              </span>
              <span className="max-w-1/2 text-right text-[10px] font-semibold uppercase tracking-widest text-[#F1C8AF] sm:text-xs">
                {t.places.balcon.category}
              </span>
            </div>
            <h3 className="relative z-20 mt-9 font-serif text-[clamp(2.1rem,3vw,3.2rem)] leading-tight font-normal tracking-tight">
              {t.places.balcon.name}
            </h3>
            <p className="relative z-20 mt-4 mb-8 max-w-170 text-[15px] leading-7 text-[#FAF8F3] sm:text-base sm:leading-8">
              {t.places.balcon.description}
            </p>
            <PlaceLink
              href={getHref("balcon")}
              action={t.places.balcon.action}
              newTab={t.newTab}
              featured
            />
          </article>

          <EditorialCard
            number="02"
            place={t.places.cueva}
            href={getHref("cueva")}
            newTab={t.newTab}
          />
          <EditorialCard
            number="03"
            place={t.places.playas}
            href={getHref("playas")}
            newTab={t.newTab}
          />
          <EditorialCard
            number="04"
            place={t.places.maro}
            href={getHref("maro")}
            newTab={t.newTab}
            muted
          />
        </div>
      </div>
    </section>
  );
}
