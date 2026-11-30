"use client";

import Image from "next/image";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — DESCUBRE NERJA / 05 FRIGILIANA
 *
 * Sección panorámica de dos columnas, siguiendo el boceto original.
 * Mantiene la composición de dos columnas. Foto más alta para recortar menos
 * el encuadre y contraste concentrado detrás del texto superpuesto.
 * En pantallas pequeñas, la altura se adapta al contenido.
 *
 * Las traducciones están integradas en el componente.
 */

const translations = {
  es: {
    eyebrow: "05 — TAMBIÉN EN LOS ALREDEDORES",
    titleLineOne: "Frigiliana, otra forma",
    titleLineTwo: "de",
    titleAccent: "mirar la Axarquía.",
    description:
      "Muy cerca de Nerja, Frigiliana ofrece un casco histórico de calles estrechas, viviendas encaladas y herencia morisca. Una escapada distinta para quienes quieran combinar costa y pueblo.",
    linkLabel: "Consultar Turismo de Frigiliana",
    imageEyebrow: "LA AXARQUÍA · MÁLAGA",
    imageTitle: "Frigiliana.",
    imageSubtitle: "Calles con historia.",
    imageAlt:
      "Calle del casco histórico de Frigiliana, con casas encaladas y plantas",
  },
  en: {
    eyebrow: "05 — BEYOND NERJA",
    titleLineOne: "Frigiliana, a different",
    titleLineTwo: "way to",
    titleAccent: "see the Axarquía.",
    description:
      "Just a short distance from Nerja, Frigiliana is known for its narrow streets, whitewashed houses and Moorish heritage. An inviting change of scenery when you want to combine the coast with a traditional village.",
    linkLabel: "Visit the Frigiliana tourism website",
    imageEyebrow: "LA AXARQUÍA · MÁLAGA",
    imageTitle: "Frigiliana.",
    imageSubtitle: "Streets full of history.",
    imageAlt:
      "A street in Frigiliana's historic centre, with whitewashed houses and plants",
  },
  fr: {
    eyebrow: "05 — AUX ALENTOURS",
    titleLineOne: "Frigiliana, une autre",
    titleLineTwo: "façon de",
    titleAccent: "voir l’Axarquía.",
    description:
      "Tout près de Nerja, Frigiliana dévoile un centre historique aux ruelles étroites, aux maisons blanchies à la chaux et à l’héritage mauresque. Une escapade idéale pour découvrir un village après une journée sur la côte.",
    linkLabel: "Consulter le site touristique de Frigiliana",
    imageEyebrow: "L’AXARQUÍA · MÁLAGA",
    imageTitle: "Frigiliana.",
    imageSubtitle: "Des ruelles chargées d’histoire.",
    imageAlt:
      "Ruelle du centre historique de Frigiliana, avec maisons blanches et plantes",
  },
  de: {
    eyebrow: "05 — AUCH IN DER UMGEBUNG",
    titleLineOne: "Frigiliana – die Axarquía",
    titleLineTwo: "aus einer",
    titleAccent: "anderen Perspektive.",
    description:
      "Ganz in der Nähe von Nerja liegt Frigiliana mit seinen engen Gassen, weiß getünchten Häusern und maurischen Einflüssen. Ein lohnender Ausflug für alle, die neben der Küste auch ein andalusisches Dorf entdecken möchten.",
    linkLabel: "Zur offiziellen Tourismusseite von Frigiliana",
    imageEyebrow: "LA AXARQUÍA · MÁLAGA",
    imageTitle: "Frigiliana.",
    imageSubtitle: "Gassen voller Geschichte.",
    imageAlt:
      "Gasse in der Altstadt von Frigiliana mit weißen Häusern und Pflanzen",
  },
  it: {
    eyebrow: "05 — NEI DINTORNI",
    titleLineOne: "Frigiliana, un altro",
    titleLineTwo: "modo di",
    titleAccent: "scoprire l’Axarquía.",
    description:
      "A poca distanza da Nerja, Frigiliana conserva un centro storico fatto di vicoli stretti, case imbiancate a calce e testimonianze dell’eredità moresca. Una piacevole escursione per alternare il mare all’atmosfera di un borgo andaluso.",
    linkLabel: "Visita il sito turistico di Frigiliana",
    imageEyebrow: "L’AXARQUÍA · MÁLAGA",
    imageTitle: "Frigiliana.",
    imageSubtitle: "Vicoli ricchi di storia.",
    imageAlt:
      "Vicolo nel centro storico di Frigiliana con case bianche e piante",
  },
  pt: {
    eyebrow: "05 — TAMBÉM NAS REDONDEZAS",
    titleLineOne: "Frigiliana, outra forma",
    titleLineTwo: "de",
    titleAccent: "descobrir a Axarquía.",
    description:
      "Muito perto de Nerja, Frigiliana distingue-se pelas ruas estreitas do centro histórico, pelas casas caiadas de branco e pela herança mourisca. Uma visita diferente para quem deseja combinar o litoral com o encanto de uma vila andaluza.",
    linkLabel: "Consultar o Turismo de Frigiliana",
    imageEyebrow: "AXARQUÍA · MÁLAGA",
    imageTitle: "Frigiliana.",
    imageSubtitle: "Ruas com história.",
    imageAlt:
      "Rua do centro histórico de Frigiliana com casas brancas e plantas",
  },
  nl: {
    eyebrow: "05 — OOK IN DE OMGEVING",
    titleLineOne: "Frigiliana, een andere",
    titleLineTwo: "blik op",
    titleAccent: "de Axarquía.",
    description:
      "Vlak bij Nerja ligt Frigiliana, met smalle straatjes, witgekalkte huizen en een Moors verleden. Een mooie afwisseling voor wie naast de kust ook de sfeer van een traditioneel Andalusisch dorp wil ervaren.",
    linkLabel: "Bekijk de toeristische website van Frigiliana",
    imageEyebrow: "LA AXARQUÍA · MÁLAGA",
    imageTitle: "Frigiliana.",
    imageSubtitle: "Straatjes vol geschiedenis.",
    imageAlt:
      "Straatje in het historische centrum van Frigiliana, met witte huizen en planten",
  },
  pl: {
    eyebrow: "05 — TAKŻE W OKOLICY",
    titleLineOne: "Frigiliana, inne spojrzenie",
    titleLineTwo: "na",
    titleAccent: "region Axarquía.",
    description:
      "Niedaleko Nerji leży Frigiliana, znana z wąskich uliczek, bielonych domów i mauretańskiego dziedzictwa. To ciekawy pomysł na wycieczkę dla osób, które chcą połączyć wypoczynek nad morzem ze zwiedzaniem andaluzyjskiego miasteczka.",
    linkLabel: "Odwiedź stronę turystyczną Frigiliany",
    imageEyebrow: "AXARQUÍA · MÁLAGA",
    imageTitle: "Frigiliana.",
    imageSubtitle: "Uliczki pełne historii.",
    imageAlt:
      "Uliczka w historycznym centrum Frigiliany, z bielonymi domami i roślinami",
  },
} as const;

type SupportedLocale = keyof typeof translations;

interface DiscoverNerjaFrigilianaProps {
  /** Ruta de la fotografía en /public (p. ej. /images/nerja/frigiliana.webp). */
  imageSrc?: string;
  /** Enlace oficial a Turismo de Frigiliana, personalizable si fuera necesario. */
  tourismHref?: string;
}

export default function DiscoverNerjaFrigiliana({
  imageSrc = "/images/nerja/frigiliana.webp",
  tourismHref = "https://www.turismofrigiliana.es/es/",
}: DiscoverNerjaFrigilianaProps) {
  const currentLocale = useLocale();
  const language = currentLocale.split("-")[0].toLowerCase();
  const locale: SupportedLocale =
    language in translations ? (language as SupportedLocale) : "es";
  const t = translations[locale];

  return (
    <section
      id="frigiliana"
      aria-labelledby="frigiliana-heading"
      className="relative isolate w-full bg-[#2D433B] text-[#FAF7F0] lg:min-h-160 xl:min-h-176 2xl:min-h-201.5"
    >
      <div className="mx-auto grid w-full max-w-432 grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:min-h-160 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-14 lg:px-12 lg:py-16 xl:min-h-176 xl:gap-20 xl:px-16 2xl:min-h-201.5 2xl:gap-26 2xl:px-0">
        {/* Texto editorial, columna izquierda */}
        <div className="min-w-0 lg:pr-1">
          <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E6B39B] sm:text-xs lg:mb-8">
            {t.eyebrow}
          </p>

          <h2
            id="frigiliana-heading"
            className="font-serif text-[clamp(2.75rem,4.1vw,4.6rem)] leading-[1.09] font-normal tracking-[-0.045em] text-[#FAF7F0]"
          >
            <span className="block">{t.titleLineOne}</span>
            <span className="block">
              {t.titleLineTwo}{" "}
              <em className="font-normal text-[#D8AA95]">{t.titleAccent}</em>
            </span>
          </h2>

          <p className="mt-7 max-w-170 text-[15px] leading-[1.9] text-[#F4F0E8]/90 sm:text-base lg:mt-8 lg:text-[17px]">
            {t.description}
          </p>

          <a
            href={tourismHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex min-h-10 items-center gap-2 border-b border-[#E6B39B] pb-1 text-[13px] font-semibold text-[#FAF7F0] transition-colors duration-300 hover:text-[#E6B39B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6B39B] lg:mt-9"
          >
            <span>{t.linkLabel}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              ↗
            </span>
          </a>
        </div>

        {/* Foto más alta (5:4) para mostrar más calle sin ampliar ni deformar. */}
        <div className="relative min-w-0 overflow-hidden border border-white/15 bg-[#20362F]">
          <div className="relative aspect-4/5 w-full sm:aspect-5/4">
            <Image
              src={imageSrc}
              alt={t.imageAlt}
              fill
              sizes="(max-width: 639px) 90vw, (max-width: 1023px) 85vw, (max-width: 1535px) 45vw, 820px"
              className="object-cover object-[center_45%]"
            />

            {/* Sombras suaves y localizadas: se conserva el color de la foto. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0D271F]/45 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,31,26,0.46)_0%,rgba(10,31,26,0.12)_46%,transparent_80%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-white/25 sm:inset-5"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center [text-shadow:0_3px_14px_rgba(0,0,0,0.70)]">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8F1E7] sm:text-xs">
                {t.imageEyebrow}
              </p>
              <p className="font-serif text-[clamp(2.9rem,5vw,5.5rem)] leading-none tracking-[-0.045em] text-[#FAF7F0]">
                {t.imageTitle}
              </p>
              <p className="mt-5 font-serif text-[clamp(1.35rem,2.1vw,2.1rem)] italic leading-tight text-[#FAF7F0]">
                {t.imageSubtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
