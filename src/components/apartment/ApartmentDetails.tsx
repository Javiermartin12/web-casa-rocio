"use client";

import Link from "next/link";
import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — 02 / ASÍ ES CASA ROCÍO
 *
 * Sección de distribución, comodidades y estancia larga.
 * Next.js + Tailwind CSS 4 + next-intl.
 * Mantiene los siete idiomas sin requerir nuevas claves en messages/*.json.
 *
 * Las condiciones de piscina, aparcamiento y llegada se muestran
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

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl";

const translations: Record<SupportedLocale, Content> = {
  es: {
    eyebrow: "02 — EL ALOJAMIENTO POR DENTRO",
    headingFirst: "Así es",
    headingAccent: "Casa Rocío.",
    introduction:
      "Un espacio para disfrutar de Nerja a tu ritmo. Dos dormitorios, salón-comedor y terraza privada, con equipamiento pensado para la estancia. Aquí encontrarás los detalles de cada ambiente y sus servicios.",
    spaces: [
      { title: "Dormitorio principal", description: "Cama de matrimonio grande y armario." },
      { title: "Segundo dormitorio", description: "Dos camas individuales. En total, cuatro plazas." },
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
        title: "Wifi y climatización",
        description:
          "Conexión wifi, espacio de trabajo y aire acondicionado con bomba de calor en el salón.",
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
        title: "Llegada autónoma",
        description:
          "Acceso mediante cerradura inteligente. Instrucciones facilitadas al confirmar la estancia.",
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
    eyebrow: "02 — INSIDE THE APARTMENT",
    headingFirst: "Discover",
    headingAccent: "Casa Rocío.",
    introduction:
      "A place to enjoy Nerja at your own pace. Two bedrooms, a living-dining room and a private terrace, with everything designed for a comfortable stay. Explore each space and its amenities.",
    spaces: [
      { title: "Main bedroom", description: "Large double bed and wardrobe." },
      { title: "Second bedroom", description: "Two single beds. Sleeps four in total." },
      {
        title: "Living room and terrace",
        description:
          "Living and dining area, television with international channels, and a terrace with mountain views.",
      },
      { title: "Bathroom", description: "Bathroom with shower and washing machine." },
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
        title: "Wi-Fi and climate control",
        description:
          "Wi-Fi, a workspace and air conditioning with heat-pump heating in the living room.",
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
        title: "Self check-in",
        description:
          "Access via a smart lock. Instructions provided when your stay is confirmed.",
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
    eyebrow: "02 — À L’INTÉRIEUR DU LOGEMENT",
    headingFirst: "Découvrez",
    headingAccent: "Casa Rocío.",
    introduction:
      "Un lieu pour profiter de Nerja à votre rythme. Deux chambres, un salon-salle à manger et une terrasse privée, avec les équipements nécessaires à votre séjour. Découvrez chaque espace et ses services.",
    spaces: [
      { title: "Chambre principale", description: "Grand lit double et armoire." },
      { title: "Deuxième chambre", description: "Deux lits simples. Quatre couchages au total." },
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
        title: "Wi-Fi et climatisation",
        description:
          "Wi-Fi, espace de travail et climatisation réversible dans le salon.",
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
        title: "Arrivée autonome",
        description:
          "Accès par serrure connectée. Instructions fournies après confirmation du séjour.",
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
    eyebrow: "02 — DIE UNTERKUNFT IM DETAIL",
    headingFirst: "Entdecke",
    headingAccent: "Casa Rocío.",
    introduction:
      "Ein Ort, um Nerja in deinem eigenen Tempo zu genießen. Zwei Schlafzimmer, ein Wohn- und Essbereich sowie eine private Terrasse mit allem, was du für deinen Aufenthalt brauchst. Hier findest du die Räume und ihre Ausstattung.",
    spaces: [
      { title: "Hauptschlafzimmer", description: "Großes Doppelbett und Kleiderschrank." },
      { title: "Zweites Schlafzimmer", description: "Zwei Einzelbetten. Insgesamt vier Schlafplätze." },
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
        title: "WLAN und Klimatisierung",
        description:
          "WLAN, Arbeitsbereich und Klimaanlage mit Heizfunktion im Wohnzimmer.",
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
        title: "Eigenständiger Check-in",
        description:
          "Zugang mit Smart Lock. Anweisungen nach Bestätigung des Aufenthalts.",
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
    eyebrow: "02 — ALL’INTERNO DELL’ALLOGGIO",
    headingFirst: "Scopri",
    headingAccent: "Casa Rocío.",
    introduction:
      "Uno spazio per vivere Nerja con i tuoi ritmi. Due camere da letto, soggiorno-pranzo e terrazza privata, con tutto il necessario per il soggiorno. Qui trovi i dettagli di ogni ambiente e dei servizi.",
    spaces: [
      { title: "Camera principale", description: "Letto matrimoniale grande e armadio." },
      { title: "Seconda camera", description: "Due letti singoli. Quattro posti letto in totale." },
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
        title: "Wi-Fi e climatizzazione",
        description:
          "Wi-Fi, spazio di lavoro e aria condizionata con pompa di calore in soggiorno.",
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
        title: "Check-in autonomo",
        description:
          "Accesso tramite serratura intelligente. Istruzioni fornite alla conferma del soggiorno.",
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
    eyebrow: "02 — O ALOJAMENTO POR DENTRO",
    headingFirst: "Conheça",
    headingAccent: "Casa Rocío.",
    introduction:
      "Um espaço para desfrutar de Nerja ao seu ritmo. Dois quartos, sala de estar e jantar e terraço privado, com equipamento pensado para a sua estadia. Descubra os espaços e os serviços disponíveis.",
    spaces: [
      { title: "Quarto principal", description: "Cama de casal grande e roupeiro." },
      { title: "Segundo quarto", description: "Duas camas individuais. Quatro lugares no total." },
      {
        title: "Sala e terraço",
        description:
          "Zona de estar e refeições, televisão com canais internacionais e terraço com vista para a serra.",
      },
      { title: "Casa de banho", description: "Casa de banho com duche e máquina de lavar roupa." },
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
        title: "Wi-Fi e climatização",
        description:
          "Wi-Fi, espaço de trabalho e ar condicionado com bomba de calor na sala.",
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
        title: "Check-in autónomo",
        description:
          "Acesso com fechadura inteligente. Instruções fornecidas após confirmação da estadia.",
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
    eyebrow: "02 — BINNEN IN HET APPARTEMENT",
    headingFirst: "Ontdek",
    headingAccent: "Casa Rocío.",
    introduction:
      "Een plek om Nerja op je eigen tempo te beleven. Twee slaapkamers, een woon- en eetkamer en een privéterras, met voorzieningen voor een aangenaam verblijf. Ontdek de ruimtes en alle faciliteiten.",
    spaces: [
      { title: "Hoofdslaapkamer", description: "Groot tweepersoonsbed en kledingkast." },
      { title: "Tweede slaapkamer", description: "Twee eenpersoonsbedden. In totaal vier slaapplaatsen." },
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
        title: "Wifi en klimaatregeling",
        description:
          "Wifi, werkruimte en airconditioning met verwarmingsfunctie in de woonkamer.",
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
        title: "Zelf inchecken",
        description:
          "Toegang via een slim slot. Instructies na bevestiging van het verblijf.",
      },
      {
        title: "Voor gezinnen",
        description:
          "Kinderstoel en bedhekje; reisbedje op aanvraag beschikbaar.",
      },
    ],
    longStayTitle: "Wil je langer blijven?",
    longStayDescription:
      "Vraag naar de voorwaarden voor een langer verblijf.",
    longStayLink: "Stel een vraag",
  },
};

interface ApartmentDetailsProps {
  /** Por defecto enlaza a /[locale]/contact. */
  contactHref?: string;
  /** Permite cambiar el identificador de sección si la página lo necesita. */
  id?: string;
}

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export default function ApartmentDetails({
  contactHref,
  id = "detalles-apartamento",
}: ApartmentDetailsProps) {
  const currentLocale = useLocale();
  const locale = currentLocale.split("-")[0] as SupportedLocale;
  const t = translations[locale] ?? translations.es;
  const enquiryUrl = contactHref ?? `/${currentLocale}/contact`;

  return (
    <section
      id={id}
      aria-labelledby="apartment-details-title"
      className="relative isolate bg-[#FBF9F5]"
    >
      <div className="mx-auto w-full max-w-[1780px] px-6 py-16 sm:px-9 sm:py-20 lg:px-[clamp(52px,5vw,96px)] lg:py-[clamp(84px,9vw,132px)]">
        {/* ENCABEZADO EDITORIAL */}
        <div className="grid items-end gap-7 lg:grid-cols-2 lg:gap-x-[clamp(40px,5vw,92px)]">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.27em] text-[#AD7659] sm:text-[11px]">
              {t.eyebrow}
            </p>
            <h2
              id="apartment-details-title"
              className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.06] font-normal tracking-[-0.045em] text-[#253B33]"
            >
              {t.headingFirst}{" "}
              <em className="font-normal text-[#B77B61]">{t.headingAccent}</em>
            </h2>
          </div>
          <p className="max-w-190 text-[15px] leading-[1.9] text-[#61706B] sm:text-[17px] lg:justify-self-end lg:text-[clamp(16px,1.05vw,19px)]">
            {t.introduction}
          </p>
        </div>

        {/* DISTRIBUCIÓN DEL APARTAMENTO */}
        <div className="mt-12 grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:mt-14 lg:gap-x-[clamp(40px,3vw,56px)]">
          {t.spaces.map((space, index) => (
            <div
              key={index}
              className="grid min-h-31.5 grid-cols-[42px_minmax(0,1fr)] gap-x-4 border-t border-[#D8D1C7] py-6 sm:min-h-32.5 lg:gap-x-5 lg:py-7"
            >
              <span className="font-serif text-[19px] tracking-[-0.02em] text-[#B77B61] sm:text-[21px]">
                {String(index + 1).padStart(2, "0")}
                <span className="ml-1 text-[#B77B61]">/</span>
              </span>
              <div>
                <h3 className="text-[16px] leading-6 font-semibold text-[#253B33] sm:text-[17px]">
                  {space.title}
                </h3>
                <p className="mt-2 max-w-170 text-[14px] leading-[1.75] text-[#61706B] sm:text-[15px]">
                  {space.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* EQUIPAMIENTO */}
        <div className="mt-6 border-t border-[#D8D1C7] pt-9 sm:mt-9 sm:pt-10 lg:mt-11">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8 lg:mb-7">
            <h3 className="font-serif text-[clamp(2.1rem,3.2vw,3.1rem)] leading-[1.12] tracking-[-0.035em] text-[#253B33]">
              {t.amenitiesTitle}
            </h3>
            <p className="text-[10px] font-medium uppercase tracking-[0.19em] text-[#AD7659] sm:pb-1 sm:text-[11px]">
              {t.amenitiesEyebrow}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.amenities.map((amenity, index) => (
              <article
                key={index}
                className="min-h-38 border border-[#DDD5CA] border-t-2 border-t-[#B77B61] bg-[#F7F4EE] px-6 py-6 transition-colors duration-300 hover:bg-[#F2ECE2] sm:min-h-43 sm:px-6 sm:py-7 lg:px-7"
              >
                <h4 className="text-[15px] leading-6 font-semibold text-[#253B33] sm:text-[16px]">
                  {amenity.title}
                </h4>
                <p className="mt-2 text-[13px] leading-[1.8] text-[#61706B] sm:text-[14px]">
                  {amenity.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* CTA PARA ESTANCIAS LARGAS */}
        <div className="mt-4 flex flex-col gap-6 border border-[#DDD5CA] bg-[#EEE7DB] px-6 py-7 sm:mt-5 sm:px-8 sm:py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-9">
          <div className="min-w-0">
            <h3 className="font-serif text-[clamp(1.7rem,2.2vw,2.3rem)] leading-[1.15] tracking-[-0.02em] text-[#253B33]">
              {t.longStayTitle}
            </h3>
            <p className="mt-2 text-[13px] leading-[1.75] text-[#61706B] sm:text-[14px]">
              {t.longStayDescription}
            </p>
          </div>
          <Link
            href={enquiryUrl}
            className="group inline-flex min-h-10 w-fit shrink-0 items-center gap-2 border-b border-[#B77B61] text-[13px] font-semibold text-[#253B33] transition-colors duration-300 hover:border-[#253B33] hover:text-[#B77B61] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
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
