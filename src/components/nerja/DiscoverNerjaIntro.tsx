"use client";

import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — DESCUBRE NERJA / 01 EL DESTINO
 *
 * Sección editorial situada justo debajo de DiscoverNerjaHero.
 * El enlace «Descubrir Nerja» del hero apunta a #lugares.
 * Ocho idiomas integrados; no requiere cambios en messages/*.json.
 * Tailwind CSS 4: clases de espaciado canónicas y valores personalizados
 * únicamente para la paleta y las proporciones tipográficas fluidas.
 */

const translations = {
  es: {
    eyebrow: "01 — EL DESTINO",
    titleLead: "Un rincón de la costa",
    titleConnector: "con",
    titleAccent: "mucho que descubrir.",
    paragraphOne:
      "Nerja reúne el paisaje de la costa oriental malagueña con la cercanía de la montaña. Sus playas, el casco urbano, el Balcón de Europa y el entorno de Maro ofrecen distintas formas de disfrutar de la estancia.",
    paragraphTwo:
      "Desde Casa Rocío puedes plantear días de playa, paseos, visitas culturales o escapadas a otros rincones de la Axarquía. Sin un itinerario obligatorio: cada viajero encuentra su ritmo.",
    location: "NERJA · MÁLAGA · ANDALUCÍA",
  },
  en: {
    eyebrow: "01 — THE DESTINATION",
    titleLead: "A corner of the coast",
    titleConnector: "with",
    titleAccent: "so much to discover.",
    paragraphOne:
      "Nerja combines the scenery of Málaga’s eastern coastline with mountains close by. Its beaches, town centre, Balcón de Europa and the surrounding area of Maro offer plenty of ways to spend your days.",
    paragraphTwo:
      "From Casa Rocío, you can plan beach days, walks, cultural visits or trips to other parts of La Axarquía. There is no set itinerary: you can explore at your own pace.",
    location: "NERJA · MÁLAGA · ANDALUSIA",
  },
  fr: {
    eyebrow: "01 — LA DESTINATION",
    titleLead: "Un coin de littoral",
    titleConnector: "qui réserve",
    titleAccent: "tant de découvertes.",
    paragraphOne:
      "Nerja associe les paysages de la côte orientale de Málaga à la proximité des montagnes. Ses plages, son centre-ville, le Balcón de Europa et les environs de Maro offrent de multiples façons de profiter du séjour.",
    paragraphTwo:
      "Depuis Casa Rocío, vous pouvez organiser des journées à la plage, des promenades, des visites culturelles ou des excursions dans d’autres villages de l’Axarquía. Aucun programme imposé : chacun trouve son rythme.",
    location: "NERJA · MÁLAGA · ANDALOUSIE",
  },
  de: {
    eyebrow: "01 — DAS REISEZIEL",
    titleLead: "Ein Stück Küste,",
    titleConnector: "an dem es",
    titleAccent: "viel zu entdecken gibt.",
    paragraphOne:
      "Nerja verbindet die Landschaft der östlichen Küste Málagas mit den nahe gelegenen Bergen. Strände, Altstadt, Balcón de Europa und die Umgebung von Maro bieten viele Möglichkeiten, den Aufenthalt zu gestalten.",
    paragraphTwo:
      "Von Casa Rocío aus kannst du Strandtage, Spaziergänge, kulturelle Besichtigungen oder Ausflüge in andere Orte der Axarquía planen. Ohne festes Programm: Jeder entdeckt die Gegend in seinem eigenen Tempo.",
    location: "NERJA · MÁLAGA · ANDALUSIEN",
  },
  it: {
    eyebrow: "01 — LA DESTINAZIONE",
    titleLead: "Un angolo di costa",
    titleConnector: "con",
    titleAccent: "tanto da scoprire.",
    paragraphOne:
      "Nerja unisce il paesaggio della costa orientale di Málaga alla vicinanza delle montagne. Le sue spiagge, il centro cittadino, il Balcón de Europa e i dintorni di Maro offrono tanti modi per vivere il soggiorno.",
    paragraphTwo:
      "Da Casa Rocío puoi organizzare giornate al mare, passeggiate, visite culturali o escursioni in altri luoghi dell’Axarquía. Senza un itinerario obbligato: ognuno trova il proprio ritmo.",
    location: "NERJA · MÁLAGA · ANDALUSIA",
  },
  pt: {
    eyebrow: "01 — O DESTINO",
    titleLead: "Um recanto da costa",
    titleConnector: "com",
    titleAccent: "tanto por descobrir.",
    paragraphOne:
      "Nerja combina a paisagem da costa oriental de Málaga com a proximidade da serra. As praias, o centro da vila, o Balcón de Europa e a zona de Maro oferecem diferentes formas de aproveitar a estadia.",
    paragraphTwo:
      "A partir da Casa Rocío, pode planear dias de praia, passeios, visitas culturais ou excursões a outros lugares da Axarquía. Sem roteiros obrigatórios: cada viajante encontra o seu ritmo.",
    location: "NERJA · MÁLAGA · ANDALUZIA",
  },
  nl: {
    eyebrow: "01 — DE BESTEMMING",
    titleLead: "Een stukje kust",
    titleConnector: "waar",
    titleAccent: "zoveel te ontdekken valt.",
    paragraphOne:
      "Nerja combineert het landschap van de oostelijke kust van Málaga met de nabijgelegen bergen. De stranden, het centrum, het Balcón de Europa en de omgeving van Maro bieden volop mogelijkheden om van je verblijf te genieten.",
    paragraphTwo:
      "Vanuit Casa Rocío kun je stranddagen, wandelingen, culturele uitstapjes of bezoeken aan andere plaatsen in de Axarquía plannen. Zonder vast programma: iedereen ontdekt de omgeving op zijn eigen tempo.",
    location: "NERJA · MÁLAGA · ANDALUSIË",
  },
  pl: {
    eyebrow: "01 — CEL PODRÓŻY",
    titleLead: "Zakątek wybrzeża",
    titleConnector: "pełen",
    titleAccent: "miejsc do odkrycia.",
    paragraphOne:
      "Nerja łączy krajobrazy wschodniego wybrzeża prowincji Málaga z bliskością gór. Plaże, centrum miasta, Balcón de Europa i okolice Maro oferują wiele sposobów na spędzenie czasu.",
    paragraphTwo:
      "Z Casa Rocío możesz zaplanować dni na plaży, spacery, zwiedzanie i wycieczki do innych zakątków regionu Axarquía. Bez narzuconego planu — każdy odkrywa okolicę we własnym tempie.",
    location: "NERJA · MÁLAGA · ANDALUZJA",
  },
} as const;

type SupportedLocale = keyof typeof translations;

export default function DiscoverNerjaIntro() {
  const language = useLocale().split("-")[0].toLowerCase();
  const t =
    language in translations
      ? translations[language as SupportedLocale]
      : translations.es;

  return (
    <section
      id="lugares"
      aria-labelledby="nerja-intro-title"
      className="scroll-mt-20 bg-[#FAF8F5]"
    >
      <div className="mx-auto grid w-full max-w-445 grid-cols-1 gap-12 px-6 py-20 sm:gap-14 sm:px-10 sm:py-24 xl:grid-cols-2 xl:items-start xl:gap-20 lg:px-20 xl:py-32 2xl:gap-24">
        {/* Bloque editorial izquierdo. */}
        <div className="min-w-0">
          <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A66E51] sm:mb-8 sm:text-xs">
            {t.eyebrow}
          </p>

          <h2
            id="nerja-intro-title"
            className="max-w-195 font-serif text-[clamp(3.1rem,4.55vw,5.35rem)] leading-[1.09] font-normal tracking-[-0.045em] text-[#263B32]"
          >
            <span className="block">{t.titleLead}</span>
            <span className="block">
              {t.titleConnector}{" "}
              <em className="font-normal text-[#B77B61]">{t.titleAccent}</em>
            </span>
          </h2>
        </div>

        {/* Textos descriptivos. */}
        <div className="min-w-0 xl:pt-3">
          <div className="max-w-195 space-y-7 text-base leading-[1.85] text-[#62726D] sm:space-y-8 sm:text-lg lg:text-[19px]">
            <p>{t.paragraphOne}</p>
            <p>{t.paragraphTwo}</p>
          </div>

          <div className="mt-10 flex items-center gap-4 sm:mt-12">
            <span
              aria-hidden="true"
              className="h-px w-13 shrink-0 bg-[#B77B61]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A66E51] sm:text-xs">
              {t.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
