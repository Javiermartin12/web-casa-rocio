"use client";

import Image from "next/image";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — DESCUBRE NERJA / 03 PLAYAS, PASEOS Y SABORES
 *
 * Sección editorial: texto y tres ideas a la izquierda; fotografía a la
 * derecha con un titular superpuesto.
 *
 * Incluye los ocho idiomas y utiliza una fotografía real de Nerja.
 * No requiere modificar los archivos messages/*.json.
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type ExperienceCopy = { title: string; description: string };

type CoastalDayCopy = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  experiences: [ExperienceCopy, ExperienceCopy, ExperienceCopy];
  imageLabel: string;
  imageTitleLead: string;
  imageTitleAccent: string;
  imageAlt: string;
};

const translations = {
  es: {
    eyebrow: "03 — PLAYAS, PASEOS Y SABORES",
    titleLead: "Un día junto al mar sabe",
    titleAccent: "de otra manera.",
    description:
      "En Nerja se puede pasar de un paseo por el centro a una playa enmarcada por acantilados. Y después, disfrutar de la cocina marinera que forma parte de la tradición local.",
    experiences: [
      {
        title: "Junto al mar",
        description:
          "Pasear, descansar o buscar una cala en la que pasar la tarde.",
      },
      {
        title: "A la mesa",
        description:
          "Probar espetos, pescaíto frito y otros sabores de la costa malagueña.",
      },
      {
        title: "Sin reloj",
        description:
          "Volver al centro para disfrutar del ambiente de sus calles y terrazas.",
      },
    ],
    imageLabel: "COSTA DEL SOL · NERJA",
    imageTitleLead: "Mar, luz y",
    imageTitleAccent: "calma.",
    imageAlt:
      "Arcos blancos del Balcón de Europa de Nerja con el mar Mediterráneo al fondo",
  },
  en: {
    eyebrow: "03 — BEACHES, WALKS & LOCAL FLAVOURS",
    titleLead: "A day by the sea feels",
    titleAccent: "a little different.",
    description:
      "In Nerja, a stroll through the town can lead to a beach framed by cliffs. Afterwards, enjoy the seafood dishes that are part of the local culinary tradition.",
    experiences: [
      {
        title: "By the sea",
        description:
          "Take a walk, unwind or find a cove to spend the afternoon.",
      },
      {
        title: "At the table",
        description:
          "Try grilled sardine skewers, fried fish and other Málaga coast specialities.",
      },
      {
        title: "Take your time",
        description:
          "Head back into town and enjoy its streets, cafés and terraces.",
      },
    ],
    imageLabel: "SUNSHINE COAST · NERJA",
    imageTitleLead: "Sea, light and",
    imageTitleAccent: "calm.",
    imageAlt:
      "White arches at Nerja’s Balcón de Europa overlooking the Mediterranean Sea",
  },
  fr: {
    eyebrow: "03 — PLAGES, BALADES ET SAVEURS",
    titleLead: "Une journée au bord de la mer se savoure",
    titleAccent: "autrement.",
    description:
      "À Nerja, une promenade dans le centre peut se prolonger sur une plage bordée de falaises. Ensuite, place à la cuisine de la mer, ancrée dans les traditions locales.",
    experiences: [
      {
        title: "Au bord de l’eau",
        description:
          "Se promener, se détendre ou trouver une crique où passer l’après-midi.",
      },
      {
        title: "À table",
        description:
          "Goûter aux brochettes de sardines, au poisson frit et aux saveurs du littoral de Málaga.",
      },
      {
        title: "Prendre son temps",
        description:
          "Revenir au centre pour profiter de ses rues et de ses terrasses.",
      },
    ],
    imageLabel: "CÔTE DU SOLEIL · NERJA",
    imageTitleLead: "Mer, lumière et",
    imageTitleAccent: "sérénité.",
    imageAlt:
      "Arches blanches du Balcón de Europa de Nerja avec vue sur la Méditerranée",
  },
  de: {
    eyebrow: "03 — STRÄNDE, SPAZIERGÄNGE UND GENUSS",
    titleLead: "Ein Tag am Meer fühlt sich",
    titleAccent: "einfach anders an.",
    description:
      "In Nerja führt ein Spaziergang durch den Ortskern schnell zu einem Strand zwischen den Klippen. Danach kannst du die Fischgerichte genießen, die zur kulinarischen Tradition der Region gehören.",
    experiences: [
      {
        title: "Am Meer",
        description:
          "Spazieren gehen, entspannen oder eine kleine Bucht für den Nachmittag finden.",
      },
      {
        title: "Kulinarisch genießen",
        description:
          "Gegrillte Sardinenspieße, frittierten Fisch und weitere Spezialitäten der Küste probieren.",
      },
      {
        title: "Ohne Zeitdruck",
        description:
          "Zurück in den Ortskern gehen und das Leben in den Gassen und auf den Terrassen genießen.",
      },
    ],
    imageLabel: "SONNENKÜSTE · NERJA",
    imageTitleLead: "Meer, Licht und",
    imageTitleAccent: "Ruhe.",
    imageAlt:
      "Weiße Bögen am Balcón de Europa in Nerja mit Blick auf das Mittelmeer",
  },
  it: {
    eyebrow: "03 — SPIAGGE, PASSEGGIATE E SAPORI",
    titleLead: "Una giornata al mare ha",
    titleAccent: "un sapore diverso.",
    description:
      "A Nerja, da una passeggiata in centro si può arrivare a una spiaggia incorniciata dalle scogliere. E poi assaporare i piatti di pesce della tradizione locale.",
    experiences: [
      {
        title: "In riva al mare",
        description:
          "Passeggiare, rilassarsi o trovare una caletta dove trascorrere il pomeriggio.",
      },
      {
        title: "A tavola",
        description:
          "Assaggiare sardine alla griglia, pesce fritto e altre specialità della costa di Málaga.",
      },
      {
        title: "Senza fretta",
        description:
          "Tornare in centro e godersi le strade e i tavolini all’aperto.",
      },
    ],
    imageLabel: "COSTA DEL SOLE · NERJA",
    imageTitleLead: "Mare, luce e",
    imageTitleAccent: "calma.",
    imageAlt:
      "Archi bianchi del Balcón de Europa di Nerja con vista sul Mediterraneo",
  },
  pt: {
    eyebrow: "03 — PRAIAS, PASSEIOS E SABORES",
    titleLead: "Um dia à beira-mar tem",
    titleAccent: "outro sabor.",
    description:
      "Em Nerja, um passeio pelo centro pode terminar numa praia rodeada de falésias. Depois, há tempo para apreciar os pratos de peixe que fazem parte da tradição local.",
    experiences: [
      {
        title: "Junto ao mar",
        description:
          "Passear, descansar ou encontrar uma enseada para passar a tarde.",
      },
      {
        title: "À mesa",
        description:
          "Provar espetadas de sardinha, peixe frito e outros sabores da costa de Málaga.",
      },
      {
        title: "Sem pressas",
        description:
          "Regressar ao centro para desfrutar das ruas e esplanadas.",
      },
    ],
    imageLabel: "COSTA DO SOL · NERJA",
    imageTitleLead: "Mar, luz e",
    imageTitleAccent: "calma.",
    imageAlt:
      "Arcos brancos do Balcón de Europa de Nerja com vista para o Mediterrâneo",
  },
  nl: {
    eyebrow: "03 — STRANDEN, WANDELEN EN GENIETEN",
    titleLead: "Een dag aan zee voelt",
    titleAccent: "net even anders.",
    description:
      "In Nerja wandel je vanuit het centrum zo naar een strand tussen de kliffen. Daarna kun je genieten van visgerechten die bij de plaatselijke eetcultuur horen.",
    experiences: [
      {
        title: "Aan zee",
        description:
          "Wandelen, ontspannen of een baaitje zoeken om de middag door te brengen.",
      },
      {
        title: "Aan tafel",
        description:
          "Gegrilde sardines, gebakken vis en andere specialiteiten van de kust van Málaga proeven.",
      },
      {
        title: "Zonder haast",
        description:
          "Terug naar het centrum om van de straatjes en terrassen te genieten.",
      },
    ],
    imageLabel: "ZONNEKUST · NERJA",
    imageTitleLead: "Zee, licht en",
    imageTitleAccent: "rust.",
    imageAlt:
      "Witte bogen bij het Balcón de Europa in Nerja met uitzicht op de Middellandse Zee",
  },
  pl: {
    eyebrow: "03 — PLAŻE, SPACERY I SMAKI",
    titleLead: "Dzień nad morzem smakuje",
    titleAccent: "inaczej.",
    description:
      "W Nerji spacer po centrum można połączyć z wypoczynkiem na plaży otoczonej klifami. Potem warto spróbować potraw rybnych, które są częścią lokalnej tradycji kulinarnej.",
    experiences: [
      {
        title: "Nad morzem",
        description:
          "Spaceruj, odpocznij lub znajdź zatoczkę, w której spędzisz popołudnie.",
      },
      {
        title: "Przy stole",
        description:
          "Spróbuj sardynek z grilla, smażonych ryb i innych specjałów wybrzeża Malagi.",
      },
      {
        title: "Bez pośpiechu",
        description:
          "Wróć do centrum, aby poczuć atmosferę jego uliczek i tarasów.",
      },
    ],
    imageLabel: "SŁONECZNE WYBRZEŻE · NERJA",
    imageTitleLead: "Morze, światło i",
    imageTitleAccent: "spokój.",
    imageAlt:
      "Białe łuki na Balcón de Europa w Nerji z widokiem na Morze Śródziemne",
  },
} satisfies Record<SupportedLocale, CoastalDayCopy>;

interface DiscoverNerjaCoastalDayProps {
  /**
   * Ruta desde /public. Por defecto utiliza la foto vertical del Balcón de Europa.
   */
  imageSrc?: string;
  /** Permite describir con precisión una fotografía distinta a la predeterminada. */
  imageAlt?: string;
}

export default function DiscoverNerjaCoastalDay({
  imageSrc = "/images/nerja/nerja-foto-02.webp",
  imageAlt,
}: DiscoverNerjaCoastalDayProps) {
  const currentLocale = useLocale();
  const requestedLocale = currentLocale.split("-")[0].toLowerCase();
  const locale: SupportedLocale =
    requestedLocale in translations
      ? (requestedLocale as SupportedLocale)
      : "es";
  const t = translations[locale];

  return (
    <section
      id="playas-paseos-sabores"
      aria-labelledby="nerja-coastal-day-title"
      className="scroll-mt-20 bg-[#FAF8F5]"
    >
      <div className="mx-auto grid w-full max-w-445 grid-cols-1 items-center gap-12 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-20 lg:py-28 xl:gap-24 xl:py-32">
        {/* Columna editorial. */}
        <div className="min-w-0">
          <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A66E51] sm:mb-8 sm:text-xs">
            {t.eyebrow}
          </p>

          <h2
            id="nerja-coastal-day-title"
            className="max-w-190 font-serif text-[clamp(2.85rem,4.7vw,5rem)] leading-[1.08] font-normal tracking-[-0.045em] text-[#263B32]"
          >
            {t.titleLead}{" "}
            <em className="font-normal text-[#B77B61]">{t.titleAccent}</em>
          </h2>

          <p className="mt-8 max-w-170 text-base leading-[1.9] text-[#62726D] sm:mt-9 sm:text-lg">
            {t.description}
          </p>

          <dl className="mt-9 max-w-187.5 border-t border-[#DAD5CB] sm:mt-11">
            {t.experiences.map((experience) => (
              <div
                key={experience.title}
                className="grid grid-cols-1 gap-2 border-b border-[#DAD5CB] py-5 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6 sm:py-5"
              >
                <dt className="text-sm font-semibold text-[#A66E51]">
                  {experience.title}
                </dt>
                <dd className="m-0 text-sm leading-7 text-[#62726D] sm:text-[15px]">
                  {experience.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Fotografía editorial con texto superpuesto. */}
        <div className="relative isolate min-w-0 overflow-hidden bg-[#D7D5CB] aspect-4/5 sm:aspect-6/5 lg:aspect-9/8">
          <Image
            src={imageSrc}
            alt={imageAlt ?? t.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, (max-width: 1600px) 43vw, 760px"
            className="object-cover object-[center_45%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#142E27]/75 via-[#142E27]/15 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 z-10 p-7 sm:p-10 lg:p-12">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F1D2AF] sm:text-xs">
              {t.imageLabel}
            </p>
            <p className="max-w-145 font-serif text-[clamp(2.7rem,4.5vw,5rem)] leading-[1.06] tracking-[-0.04em] text-[#FAF7F0]">
              {t.imageTitleLead}{" "}
              <em className="block font-normal text-[#E2B098]">
                {t.imageTitleAccent}
              </em>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
