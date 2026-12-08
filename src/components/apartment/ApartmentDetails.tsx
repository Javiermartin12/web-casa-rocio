"use client";

import Link from "next/link";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — 03 / ASÍ ES CASA ROCÍO
 *
 * Sección de distribución, comodidades y estancia larga.
 * Next.js + Tailwind CSS 4 + next-intl.
 * Incluye los ocho idiomas sin modificar messages/*.json.
 *
 * Las condiciones de piscina y aparcamiento se muestran
 * con las reservas de confirmación recogidas en el boceto.
 */

type SpaceItem = { title: string; description: string };
type AmenityItem = { title: string; description: string };
type Content = {
  eyebrow: string;
  headingFirst: string;
  headingAccent: string;
  introduction: string;
  spaces: [SpaceItem, SpaceItem, SpaceItem, SpaceItem];
  amenitiesTitle: string;
  amenitiesEyebrow: string;
  amenities: [
    AmenityItem,
    AmenityItem,
    AmenityItem,
    AmenityItem,
    AmenityItem,
    AmenityItem,
  ];
  longStayTitle: string;
  longStayDescription: string;
  longStayLink: string;
};

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

const translations: Record<SupportedLocale, Content> = {
  es: {
    eyebrow: "03 — EL ALOJAMIENTO POR DENTRO",
    headingFirst: "Así es",
    headingAccent: "Casa Rocío.",
    introduction:
      "Un espacio para disfrutar de Nerja a tu ritmo. Dos dormitorios, salón-comedor y terraza privada, con equipamiento pensado para la estancia. Aquí encontrarás los detalles de cada ambiente y sus servicios.",
    spaces: [
      {
        title: "Dormitorio principal",
        description: "Cama de matrimonio grande y armario.",
      },
      {
        title: "Segundo dormitorio",
        description: "Dos camas individuales. En total, cuatro plazas.",
      },
      {
        title: "Salón y terraza",
        description:
          "Zona de estar y comedor, televisión con canales internacionales y terraza con vistas a la sierra.",
      },
      { title: "Baño", description: "Baño con ducha y lavadora." },
    ],
    amenitiesTitle: "Comodidades y servicios",
    amenitiesEyebrow: "DETALLES DE LA ESTANCIA",
    amenities: [
      {
        title: "Cocina equipada",
        description:
          "Frigorífico, inducción, horno, microondas, lavavajillas, cafetera de cápsulas y menaje.",
      },
      {
        title: "Climatización completa",
        description:
          "Aire acondicionado con bomba de calor en ambos dormitorios y en el salón, para disfrutar de una temperatura agradable durante todo el año.",
      },
      {
        title: "Piscina de temporada",
        description:
          "Apertura indicada del 1 de junio al 30 de septiembre, pendiente de confirmación.",
      },
      {
        title: "Aparcamiento",
        description:
          "Aparcamiento gratuito indicado en la propuesta, sujeto a disponibilidad y confirmación.",
      },
      {
        title: "Ideal para teletrabajar",
        description:
          "Conexión wifi y espacio de trabajo para compaginar el trabajo a distancia con tu estancia en Nerja.",
      },
      {
        title: "Para familias",
        description:
          "Trona y barrera de cama; cuna de viaje disponible bajo petición.",
      },
    ],
    longStayTitle: "¿Quieres quedarte más tiempo?",
    longStayDescription:
      "También puedes consultar las condiciones para estancias largas.",
    longStayLink: "Hacer una consulta",
  },
  en: {
    eyebrow: "03 — INSIDE THE APARTMENT",
    headingFirst: "Discover",
    headingAccent: "Casa Rocío.",
    introduction:
      "A place to enjoy Nerja at your own pace. Two bedrooms, a living-dining room and a private terrace, with everything designed for a comfortable stay. Explore each space and its amenities.",
    spaces: [
      { title: "Main bedroom", description: "Large double bed and wardrobe." },
      {
        title: "Second bedroom",
        description: "Two single beds. Sleeps four in total.",
      },
      {
        title: "Living room and terrace",
        description:
          "Living and dining area, television with international channels, and a terrace with mountain views.",
      },
      {
        title: "Bathroom",
        description: "Bathroom with shower and washing machine.",
      },
    ],
    amenitiesTitle: "Amenities and services",
    amenitiesEyebrow: "YOUR STAY AT A GLANCE",
    amenities: [
      {
        title: "Equipped kitchen",
        description:
          "Fridge, induction hob, oven, microwave, dishwasher, capsule coffee machine and kitchenware.",
      },
      {
        title: "Fully air-conditioned",
        description:
          "Air conditioning with heat-pump heating in both bedrooms and the living room for year-round comfort.",
      },
      {
        title: "Seasonal swimming pool",
        description:
          "Indicative opening dates: 1 June to 30 September, subject to confirmation.",
      },
      {
        title: "Parking",
        description:
          "Free parking indicated in the property information, subject to availability and confirmation.",
      },
      {
        title: "Ideal for remote working",
        description:
          "Wi-Fi and a workspace to combine remote working with your stay in Nerja.",
      },
      {
        title: "Family-friendly",
        description:
          "High chair and bed guard; travel cot available on request.",
      },
    ],
    longStayTitle: "Planning a longer stay?",
    longStayDescription: "Ask us about the conditions for longer stays.",
    longStayLink: "Send an enquiry",
  },
  fr: {
    eyebrow: "03 — À L’INTÉRIEUR DU LOGEMENT",
    headingFirst: "Découvrez",
    headingAccent: "Casa Rocío.",
    introduction:
      "Un lieu pour profiter de Nerja à votre rythme. Deux chambres, un salon-salle à manger et une terrasse privée, avec les équipements nécessaires à votre séjour. Découvrez chaque espace et ses services.",
    spaces: [
      {
        title: "Chambre principale",
        description: "Grand lit double et armoire.",
      },
      {
        title: "Deuxième chambre",
        description: "Deux lits simples. Quatre couchages au total.",
      },
      {
        title: "Salon et terrasse",
        description:
          "Espace salon et repas, télévision avec chaînes internationales et terrasse avec vue sur les montagnes.",
      },
      { title: "Salle de bains", description: "Douche et lave-linge." },
    ],
    amenitiesTitle: "Équipements et services",
    amenitiesEyebrow: "DÉTAILS DU SÉJOUR",
    amenities: [
      {
        title: "Cuisine équipée",
        description:
          "Réfrigérateur, plaque à induction, four, micro-ondes, lave-vaisselle, machine à café à capsules et vaisselle.",
      },
      {
        title: "Logement entièrement climatisé",
        description:
          "Climatisation réversible dans les deux chambres et le salon, pour un confort en toute saison.",
      },
      {
        title: "Piscine saisonnière",
        description:
          "Ouverture annoncée du 1er juin au 30 septembre, sous réserve de confirmation.",
      },
      {
        title: "Stationnement",
        description:
          "Stationnement gratuit annoncé dans les informations du logement, selon disponibilité et confirmation.",
      },
      {
        title: "Idéal pour le télétravail",
        description:
          "Connexion Wi-Fi et espace de travail pour concilier télétravail et séjour à Nerja.",
      },
      {
        title: "Pour les familles",
        description:
          "Chaise haute et barrière de lit ; lit parapluie sur demande.",
      },
    ],
    longStayTitle: "Envie de rester plus longtemps ?",
    longStayDescription:
      "Vous pouvez aussi nous consulter pour les séjours de longue durée.",
    longStayLink: "Nous contacter",
  },
  de: {
    eyebrow: "03 — DIE UNTERKUNFT IM DETAIL",
    headingFirst: "Entdecke",
    headingAccent: "Casa Rocío.",
    introduction:
      "Ein Ort, um Nerja in deinem eigenen Tempo zu genießen. Zwei Schlafzimmer, ein Wohn- und Essbereich sowie eine private Terrasse mit allem, was du für deinen Aufenthalt brauchst. Hier findest du die Räume und ihre Ausstattung.",
    spaces: [
      {
        title: "Hauptschlafzimmer",
        description: "Großes Doppelbett und Kleiderschrank.",
      },
      {
        title: "Zweites Schlafzimmer",
        description: "Zwei Einzelbetten. Insgesamt vier Schlafplätze.",
      },
      {
        title: "Wohnzimmer und Terrasse",
        description:
          "Wohn- und Essbereich, Fernseher mit internationalen Sendern und Terrasse mit Bergblick.",
      },
      { title: "Badezimmer", description: "Bad mit Dusche und Waschmaschine." },
    ],
    amenitiesTitle: "Ausstattung und Service",
    amenitiesEyebrow: "DETAILS ZUM AUFENTHALT",
    amenities: [
      {
        title: "Ausgestattete Küche",
        description:
          "Kühlschrank, Induktionskochfeld, Backofen, Mikrowelle, Geschirrspüler, Kapselkaffeemaschine und Küchenutensilien.",
      },
      {
        title: "Klimatisierung in allen Wohn- und Schlafräumen",
        description:
          "Klimaanlagen mit Wärmepumpen-Heizfunktion in beiden Schlafzimmern und im Wohnzimmer sorgen ganzjährig für angenehme Temperaturen.",
      },
      {
        title: "Saisonaler Pool",
        description:
          "Voraussichtliche Öffnung vom 1. Juni bis 30. September, Bestätigung ausstehend.",
      },
      {
        title: "Parken",
        description:
          "Kostenlose Parkmöglichkeit laut Unterkunftsangaben, je nach Verfügbarkeit und Bestätigung.",
      },
      {
        title: "Ideal für mobiles Arbeiten",
        description:
          "WLAN und ein Arbeitsbereich, um mobiles Arbeiten mit deinem Aufenthalt in Nerja zu verbinden.",
      },
      {
        title: "Für Familien",
        description:
          "Hochstuhl und Bettschutzgitter; Reisebett auf Anfrage verfügbar.",
      },
    ],
    longStayTitle: "Möchtest du länger bleiben?",
    longStayDescription:
      "Frage uns nach den Bedingungen für längere Aufenthalte.",
    longStayLink: "Anfrage senden",
  },
  it: {
    eyebrow: "03 — ALL’INTERNO DELL’ALLOGGIO",
    headingFirst: "Scopri",
    headingAccent: "Casa Rocío.",
    introduction:
      "Uno spazio per vivere Nerja con i tuoi ritmi. Due camere da letto, soggiorno-pranzo e terrazza privata, con tutto il necessario per il soggiorno. Qui trovi i dettagli di ogni ambiente e dei servizi.",
    spaces: [
      {
        title: "Camera principale",
        description: "Letto matrimoniale grande e armadio.",
      },
      {
        title: "Seconda camera",
        description: "Due letti singoli. Quattro posti letto in totale.",
      },
      {
        title: "Soggiorno e terrazza",
        description:
          "Zona giorno e pranzo, televisione con canali internazionali e terrazza con vista sulle montagne.",
      },
      { title: "Bagno", description: "Bagno con doccia e lavatrice." },
    ],
    amenitiesTitle: "Comfort e servizi",
    amenitiesEyebrow: "DETTAGLI DEL SOGGIORNO",
    amenities: [
      {
        title: "Cucina attrezzata",
        description:
          "Frigorifero, piano a induzione, forno, microonde, lavastoviglie, macchina da caffè a capsule e stoviglie.",
      },
      {
        title: "Appartamento completamente climatizzato",
        description:
          "Aria condizionata con pompa di calore in entrambe le camere da letto e in soggiorno, per il massimo comfort in ogni stagione.",
      },
      {
        title: "Piscina stagionale",
        description:
          "Apertura indicativa dal 1° giugno al 30 settembre, da confermare.",
      },
      {
        title: "Parcheggio",
        description:
          "Parcheggio gratuito indicato nelle informazioni dell’alloggio, soggetto a disponibilità e conferma.",
      },
      {
        title: "Ideale per lavorare da remoto",
        description:
          "Connessione Wi-Fi e spazio di lavoro per conciliare il lavoro da remoto con il soggiorno a Nerja.",
      },
      {
        title: "Per le famiglie",
        description:
          "Seggiolone e sponda per letto; lettino da viaggio su richiesta.",
      },
    ],
    longStayTitle: "Vuoi fermarti più a lungo?",
    longStayDescription:
      "Puoi chiedere informazioni sulle condizioni per soggiorni lunghi.",
    longStayLink: "Invia una richiesta",
  },
  pt: {
    eyebrow: "03 — O ALOJAMENTO POR DENTRO",
    headingFirst: "Conheça",
    headingAccent: "Casa Rocío.",
    introduction:
      "Um espaço para desfrutar de Nerja ao seu ritmo. Dois quartos, sala de estar e jantar e terraço privado, com equipamento pensado para a sua estadia. Descubra os espaços e os serviços disponíveis.",
    spaces: [
      {
        title: "Quarto principal",
        description: "Cama de casal grande e roupeiro.",
      },
      {
        title: "Segundo quarto",
        description: "Duas camas individuais. Quatro lugares no total.",
      },
      {
        title: "Sala e terraço",
        description:
          "Zona de estar e refeições, televisão com canais internacionais e terraço com vista para a serra.",
      },
      {
        title: "Casa de banho",
        description: "Casa de banho com duche e máquina de lavar roupa.",
      },
    ],
    amenitiesTitle: "Comodidades e serviços",
    amenitiesEyebrow: "DETALHES DA ESTADIA",
    amenities: [
      {
        title: "Cozinha equipada",
        description:
          "Frigorífico, placa de indução, forno, micro-ondas, máquina de lavar loiça, máquina de café de cápsulas e utensílios.",
      },
      {
        title: "Apartamento totalmente climatizado",
        description:
          "Ar condicionado com bomba de calor nos dois quartos e na sala, para garantir conforto ao longo do ano.",
      },
      {
        title: "Piscina sazonal",
        description:
          "Abertura indicada de 1 de junho a 30 de setembro, sujeita a confirmação.",
      },
      {
        title: "Estacionamento",
        description:
          "Estacionamento gratuito indicado na informação do alojamento, sujeito a disponibilidade e confirmação.",
      },
      {
        title: "Ideal para teletrabalho",
        description:
          "Ligação Wi-Fi e espaço de trabalho para conciliar o teletrabalho com a sua estadia em Nerja.",
      },
      {
        title: "Para famílias",
        description:
          "Cadeira de refeição e grade de cama; berço de viagem mediante pedido.",
      },
    ],
    longStayTitle: "Quer ficar mais tempo?",
    longStayDescription:
      "Também pode consultar as condições para estadias prolongadas.",
    longStayLink: "Fazer uma consulta",
  },
  nl: {
    eyebrow: "03 — BINNEN IN HET APPARTEMENT",
    headingFirst: "Ontdek",
    headingAccent: "Casa Rocío.",
    introduction:
      "Een plek om Nerja op je eigen tempo te beleven. Twee slaapkamers, een woon- en eetkamer en een privéterras, met voorzieningen voor een aangenaam verblijf. Ontdek de ruimtes en alle faciliteiten.",
    spaces: [
      {
        title: "Hoofdslaapkamer",
        description: "Groot tweepersoonsbed en kledingkast.",
      },
      {
        title: "Tweede slaapkamer",
        description: "Twee eenpersoonsbedden. In totaal vier slaapplaatsen.",
      },
      {
        title: "Woonkamer en terras",
        description:
          "Zit- en eethoek, televisie met internationale zenders en een terras met uitzicht op de bergen.",
      },
      { title: "Badkamer", description: "Badkamer met douche en wasmachine." },
    ],
    amenitiesTitle: "Voorzieningen en services",
    amenitiesEyebrow: "DETAILS VAN JE VERBLIJF",
    amenities: [
      {
        title: "Uitgeruste keuken",
        description:
          "Koelkast, inductiekookplaat, oven, magnetron, vaatwasser, capsulekoffiezetapparaat en keukengerei.",
      },
      {
        title: "Volledig voorzien van airconditioning",
        description:
          "Airconditioning met warmtepompverwarming in beide slaapkamers en de woonkamer, voor een aangename temperatuur het hele jaar door.",
      },
      {
        title: "Seizoenszwembad",
        description:
          "Voorlopige openingsperiode van 1 juni tot 30 september; bevestiging volgt.",
      },
      {
        title: "Parkeren",
        description:
          "Gratis parkeermogelijkheid volgens de accommodatiegegevens, afhankelijk van beschikbaarheid en bevestiging.",
      },
      {
        title: "Ideaal voor werken op afstand",
        description:
          "Wifi en een werkruimte om werken op afstand te combineren met je verblijf in Nerja.",
      },
      {
        title: "Voor gezinnen",
        description:
          "Kinderstoel en bedhekje; reisbedje op aanvraag beschikbaar.",
      },
    ],
    longStayTitle: "Wil je langer blijven?",
    longStayDescription: "Vraag naar de voorwaarden voor een langer verblijf.",
    longStayLink: "Stel een vraag",
  },
  pl: {
    eyebrow: "03 — WNĘTRZE APARTAMENTU",
    headingFirst: "Poznaj",
    headingAccent: "Casa Rocío.",
    introduction:
      "Miejsce, w którym możesz odkrywać Nerję we własnym tempie. Dwie sypialnie, salon z jadalnią i prywatny taras, a także wyposażenie przygotowane z myślą o wygodnym pobycie. Poznaj poszczególne pomieszczenia i dostępne udogodnienia.",
    spaces: [
      {
        title: "Sypialnia główna",
        description: "Duże łóżko dwuosobowe i szafa.",
      },
      {
        title: "Druga sypialnia",
        description: "Dwa łóżka pojedyncze. Łącznie cztery miejsca do spania.",
      },
      {
        title: "Salon i taras",
        description:
          "Część wypoczynkowa i jadalnia, telewizor z kanałami międzynarodowymi oraz taras z widokiem na góry.",
      },
      {
        title: "Łazienka",
        description: "Łazienka z prysznicem i pralką.",
      },
    ],
    amenitiesTitle: "Wyposażenie i udogodnienia",
    amenitiesEyebrow: "SZCZEGÓŁY POBYTU",
    amenities: [
      {
        title: "Wyposażona kuchnia",
        description:
          "Lodówka, płyta indukcyjna, piekarnik, kuchenka mikrofalowa, zmywarka, ekspres kapsułkowy i przybory kuchenne.",
      },
      {
        title: "W pełni klimatyzowany apartament",
        description:
          "Klimatyzacja z funkcją ogrzewania za pomocą pompy ciepła w obu sypialniach i salonie zapewnia komfort przez cały rok.",
      },
      {
        title: "Basen sezonowy",
        description:
          "Przewidywany okres otwarcia: od 1 czerwca do 30 września; wymaga potwierdzenia.",
      },
      {
        title: "Parking",
        description:
          "Według informacji o obiekcie dostępne jest bezpłatne parkowanie; zależy od dostępności i wymaga potwierdzenia.",
      },
      {
        title: "Idealny do pracy zdalnej",
        description:
          "Wi-Fi i miejsce do pracy pozwalają połączyć pracę zdalną z pobytem w Nerji.",
      },
      {
        title: "Dla rodzin",
        description:
          "Krzesełko do karmienia i barierka ochronna do łóżka; łóżeczko turystyczne na życzenie.",
      },
    ],
    longStayTitle: "Chcesz zostać na dłużej?",
    longStayDescription: "Możesz również zapytać o warunki dłuższych pobytów.",
    longStayLink: "Wyślij zapytanie",
  },
};

interface ApartmentDetailsProps {
  /** URL personalizada para consultas. */
  enquiryHref?: string;
  /** Compatibilidad con versiones anteriores del componente. */
  contactHref?: string;
  id?: string;
}

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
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

function AmenityIcon({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="25"
      height="25"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {index === 0 && (
        <>
          <path d="M4 3h16v18H4zM4 9h16M10 9v12M14 5h3M6 5h2" />
          <path d="M13 13h4M13 17h4" />
        </>
      )}
      {index === 1 && (
        <>
          <rect x="3" y="4" width="18" height="8" rx="2" />
          <path d="M6 9h12M7 15c0 2-1 3-2 4M12 15v5M17 15c0 2 1 3 2 4" />
        </>
      )}
      {index === 2 && (
        <>
          <path d="M2 15c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 19c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0" />
          <path d="M4 11V5a2 2 0 0 1 4 0v1M8 8h7" />
        </>
      )}
      {index === 3 && (
        <>
          <path d="M5 21V10l7-6 7 6v11M3 10l9-8 9 8M8 21v-8h8v8" />
          <path d="M12 16v2" />
        </>
      )}
      {index === 4 && (
        <>
          <rect x="4" y="4" width="16" height="12" rx="1.5" />
          <path d="M4 16l-2 4h20l-2-4M9 20h6" />
        </>
      )}
      {index === 5 && (
        <>
          <circle cx="9" cy="7" r="3" />
          <circle cx="17" cy="9" r="2" />
          <path d="M3 21v-4a6 6 0 0 1 12 0v4M15 15a4 4 0 0 1 6 4v2" />
        </>
      )}
    </svg>
  );
}

export default function ApartmentDetails({
  enquiryHref,
  contactHref,
  id = "detalles-apartamento",
}: ApartmentDetailsProps) {
  const currentLocale = useLocale();
  const language = currentLocale.split("-")[0].toLowerCase();
  const locale: SupportedLocale =
    language in translations ? (language as SupportedLocale) : "es";
  const t = translations[locale];
  const enquiryUrl = enquiryHref ?? contactHref ?? `/${locale}/disponibilidad`;

  return (
    <section
      id={id}
      aria-labelledby="apartment-details-title"
      className="relative isolate bg-[#FBF9F5] text-[#253B33]"
    >
      <div className="mx-auto w-full max-w-440 px-5 py-14 sm:px-9 sm:py-18 lg:px-16 lg:py-20 2xl:px-20">
        {/* Introducción: dos columnas en pantallas grandes */}
        <div className="grid items-end gap-6 border-b border-[#DED6CB] pb-9 sm:pb-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.86fr)] lg:gap-16">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-[#B77B61]"
              />
              <p className="text-[10px] font-semibold uppercase tracking-[0.21em] text-[#A26C50] sm:text-xs">
                {t.eyebrow}
              </p>
            </div>
            <h2
              id="apartment-details-title"
              className="mt-5 font-serif text-[clamp(2.8rem,5vw,4.7rem)] leading-[1.06] font-normal tracking-tight"
            >
              {t.headingFirst}{" "}
              <em className="font-normal text-[#B77B61]">{t.headingAccent}</em>
            </h2>
          </div>
          <p className="max-w-2xl text-[15px] leading-7 text-[#61706B] sm:text-[17px] sm:leading-8 lg:justify-self-end">
            {t.introduction}
          </p>
        </div>

        {/* Las cuatro zonas del apartamento */}
        <div className="mt-3 grid gap-x-12 sm:grid-cols-2 lg:gap-x-16">
          {t.spaces.map((space, index) => (
            <article
              key={index}
              className="group grid grid-cols-[52px_minmax(0,1fr)] gap-4 border-b border-[#DED6CB] py-6 sm:py-8"
            >
              <span
                aria-hidden="true"
                className="flex size-11 items-center justify-center rounded-full border border-[#D5C9BA] bg-[#F3ECE2] font-serif text-xl text-[#AD7659] transition-colors duration-300 group-hover:border-[#B77B61] group-hover:bg-[#EDE0D1]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 pt-0.5">
                <h3 className="text-[16px] font-semibold leading-6 sm:text-[17px]">
                  {space.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-7 text-[#61706B] sm:text-[15px]">
                  {space.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Comodidades: tarjetas más ligeras con iconografía discreta */}
        <div className="mt-13 sm:mt-16">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <h3 className="font-serif text-[clamp(2rem,3.2vw,3.1rem)] leading-tight tracking-tight">
              {t.amenitiesTitle}
            </h3>
            <p className="pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AD7659] sm:text-[11px]">
              {t.amenitiesEyebrow}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {t.amenities.map((amenity, index) => (
              <article
                key={index}
                className="group relative flex h-full flex-col border border-[#E1D8CC] bg-[#F7F3EC] px-5 py-5 transition-colors duration-300 hover:border-[#C8AA93] hover:bg-[#F2ECE2] sm:px-6 sm:py-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-full bg-[#EAE2D7] text-[#496359] transition-colors group-hover:bg-[#E2D6C6]">
                    <AmenityIcon index={index} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[10px] font-semibold tracking-[0.2em] text-[#BE9B84]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="text-[15px] font-semibold leading-6 sm:text-[16px]">
                  {amenity.title}
                </h4>
                <p className="mt-2 text-[13px] leading-6 text-[#61706B] sm:text-[14px]">
                  {amenity.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Consulta para estancias largas: conduce al formulario real */}
        <div className="mt-5 flex flex-col gap-5 border-l-4 border-[#B77B61] bg-[#EDE6DA] px-6 py-6 sm:px-8 sm:py-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="min-w-0">
            <h3 className="font-serif text-[clamp(1.65rem,2.3vw,2.2rem)] leading-tight">
              {t.longStayTitle}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#61706B]">
              {t.longStayDescription}
            </p>
          </div>
          <Link
            href={enquiryUrl}
            className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-3 border-b border-[#A9765C] pb-1 text-sm font-semibold text-[#29443B] transition-colors hover:border-[#29443B] hover:text-[#AD7659] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
          >
            <span>{t.longStayLink}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none">
              <ArrowUpRight />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
