"use client";

import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — DESCUBRE NERJA / 04 UN PLAN SIN PRISAS
 *
 * Tres momentos del día en formato editorial, sin imágenes ni enlaces.
 * Tailwind CSS 4: escala nativa para medidas y espaciados; valores
 * arbitrarios solo para colores y ajustes tipográficos específicos.
 * Las traducciones se incluyen aquí, sin cambios en messages/*.json.
 */

const translations = {
  es: {
    eyebrow: "04 — UN PLAN SIN PRISAS",
    titleLead: "Tres momentos para",
    titleAccent: "recordar.",
    moments: [
      {
        title: "Una mañana de paseo",
        description:
          "Recorrer el entorno del Balcón de Europa, descubrir las calles del centro y detenerse en los miradores.",
      },
      {
        title: "Una tarde junto al agua",
        description:
          "Elegir entre las playas del casco urbano o acercarse al paisaje costero de Maro.",
      },
      {
        title: "Una cena sin prisas",
        description:
          "Saborear la gastronomía local antes de regresar al apartamento y terminar el día con tranquilidad.",
      },
    ],
  },
  en: {
    eyebrow: "04 — TAKE IT SLOW",
    titleLead: "Three moments worth",
    titleAccent: "remembering.",
    moments: [
      {
        title: "A morning stroll",
        description:
          "Explore the Balcón de Europa, wander through the town centre and stop to take in the views.",
      },
      {
        title: "An afternoon by the sea",
        description:
          "Choose one of the town's beaches or head towards the coastal scenery around Maro.",
      },
      {
        title: "A leisurely dinner",
        description:
          "Enjoy the local food before returning to the apartment and ending the day at your own pace.",
      },
    ],
  },
  fr: {
    eyebrow: "04 — UN PROGRAMME SANS SE PRESSER",
    titleLead: "Trois moments à",
    titleAccent: "ne pas oublier.",
    moments: [
      {
        title: "Une balade le matin",
        description:
          "Découvrir les alentours du Balcón de Europa, flâner dans le centre et s'arrêter aux belvédères.",
      },
      {
        title: "Un après-midi au bord de l'eau",
        description:
          "Choisir une plage en ville ou rejoindre les paysages du littoral de Maro.",
      },
      {
        title: "Un dîner sans se presser",
        description:
          "Savourer la cuisine locale avant de rentrer à l'appartement et de terminer la journée tranquillement.",
      },
    ],
  },
  de: {
    eyebrow: "04 — GANZ OHNE EILE",
    titleLead: "Drei Momente, die",
    titleAccent: "in Erinnerung bleiben.",
    moments: [
      {
        title: "Ein Spaziergang am Morgen",
        description:
          "Rund um den Balcón de Europa spazieren, die Gassen der Altstadt erkunden und an den Aussichtspunkten verweilen.",
      },
      {
        title: "Ein Nachmittag am Wasser",
        description:
          "Einen der Stadtstrände besuchen oder die Küstenlandschaft bei Maro entdecken.",
      },
      {
        title: "Ein gemütliches Abendessen",
        description:
          "Die regionale Küche genießen und anschließend ganz entspannt ins Apartment zurückkehren.",
      },
    ],
  },
  it: {
    eyebrow: "04 — SENZA FRETTA",
    titleLead: "Tre momenti da",
    titleAccent: "ricordare.",
    moments: [
      {
        title: "Una passeggiata al mattino",
        description:
          "Esplorare i dintorni del Balcón de Europa, passeggiare per le vie del centro e fermarsi ai belvedere.",
      },
      {
        title: "Un pomeriggio vicino al mare",
        description:
          "Scegliere una delle spiagge cittadine oppure scoprire il paesaggio costiero di Maro.",
      },
      {
        title: "Una cena senza fretta",
        description:
          "Assaporare la cucina locale prima di tornare all'appartamento e concludere la giornata in tranquillità.",
      },
    ],
  },
  pt: {
    eyebrow: "04 — UM PLANO SEM PRESSAS",
    titleLead: "Três momentos para",
    titleAccent: "recordar.",
    moments: [
      {
        title: "Um passeio de manhã",
        description:
          "Explorar a zona do Balcón de Europa, passear pelas ruas do centro e parar nos miradouros.",
      },
      {
        title: "Uma tarde junto ao mar",
        description:
          "Escolher uma das praias da vila ou descobrir a paisagem costeira de Maro.",
      },
      {
        title: "Um jantar sem pressas",
        description:
          "Saborear a gastronomia local antes de regressar ao apartamento e terminar o dia com tranquilidade.",
      },
    ],
  },
  nl: {
    eyebrow: "04 — ALLE TIJD NEMEN",
    titleLead: "Drie momenten om",
    titleAccent: "niet te vergeten.",
    moments: [
      {
        title: "Een ochtendwandeling",
        description:
          "Wandel langs het Balcón de Europa, ontdek de straatjes in het centrum en geniet van de uitzichtpunten.",
      },
      {
        title: "Een middag aan zee",
        description:
          "Kies een van de stranden in het centrum of ontdek de kust bij Maro.",
      },
      {
        title: "Een ontspannen diner",
        description:
          "Proef de lokale keuken en ga daarna op je gemak terug naar het appartement.",
      },
    ],
  },
  pl: {
    eyebrow: "04 — PLAN BEZ POŚPIECHU",
    titleLead: "Trzy chwile, które warto",
    titleAccent: "zapamiętać.",
    moments: [
      {
        title: "Poranny spacer",
        description:
          "Przespaceruj się w okolicach Balcón de Europa, odkryj uliczki centrum i zatrzymaj się przy punktach widokowych.",
      },
      {
        title: "Popołudnie nad morzem",
        description:
          "Wybierz jedną z plaż w centrum Nerji lub odkryj malownicze wybrzeże w okolicach Maro.",
      },
      {
        title: "Kolacja bez pośpiechu",
        description:
          "Spróbuj lokalnych specjałów, a potem wróć do apartamentu i spokojnie zakończ dzień.",
      },
    ],
  },
} as const;

type SupportedLocale = keyof typeof translations;

export default function DiscoverNerjaThreeMoments() {
  const currentLocale = useLocale();
  const locale = currentLocale.split("-")[0].toLowerCase() as SupportedLocale;
  const t = translations[locale] ?? translations.es;

  return (
    <section
      id="tres-momentos"
      aria-labelledby="nerja-three-moments-title"
      className="scroll-mt-20 bg-[#ECE7DD]"
    >
      <div className="mx-auto w-full max-w-480 px-6 py-12 sm:px-10 sm:py-14 lg:px-20 lg:py-16 xl:py-18">
        {/* Encabezado editorial */}
        <div className="max-w-230">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-[#A66E51] sm:mb-5">
            {t.eyebrow}
          </p>
          <h2
            id="nerja-three-moments-title"
            className="font-serif text-[clamp(2.65rem,4.1vw,4.6rem)] leading-[1.05] font-normal tracking-[-0.045em] text-[#263B32]"
          >
            <span className="block">{t.titleLead}</span>
            <em className="block font-normal text-[#B77B61]">
              {t.titleAccent}
            </em>
          </h2>
        </div>

        {/* Tres propuestas, distribuidas como en el boceto */}
        <ol className="mt-8 grid list-none grid-cols-1 gap-7 p-0 sm:mt-9 md:grid-cols-2 md:gap-6 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {t.moments.map((moment, index) => (
            <li key={index} className="min-w-0 border-t border-[#CFC8BC] pt-5">
              <span className="font-serif text-xl font-normal text-[#B77B61]">
                {String(index + 1).padStart(2, "0")} /
              </span>
              <h3 className="mt-4 font-serif text-[clamp(1.65rem,2vw,2.25rem)] leading-[1.15] font-normal tracking-tight text-[#263B32]">
                {moment.title}
              </h3>
              <p className="mt-2.5 max-w-120 text-sm leading-6 text-[#62726D] sm:text-base sm:leading-7">
                {moment.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
