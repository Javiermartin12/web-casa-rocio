"use client";

import { useLocale } from "next-intl";

/**
 * CASA ROCÍO — DESCUBRE NERJA / INFORMACIÓN PRÁCTICA
 *
 * Tres tarjetas de información oficial para sustituir la franja de enlaces
 * del boceto. Sin dependencias adicionales ni cambios en messages/*.json.
 * Diseñado para Tailwind CSS 4 y el estilo editorial de Casa Rocío.
 */

type SupportedLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type ServiceText = {
  type: string;
  title: string;
  description: string;
  address: string;
};

type UsefulLinksText = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  introduction: string;
  officialSite: string;
  directions: string;
  tourismOffice: string;
  notice: string;
  items: [ServiceText, ServiceText, ServiceText];
};

const translations: Record<SupportedLocale, UsefulLinksText> = {
  es: {
    eyebrow: "06 — INFORMACIÓN PRÁCTICA",
    titleLead: "Todo lo útil,",
    titleAccent: "a mano.",
    introduction:
      "Direcciones y enlaces oficiales para resolver dudas, preparar una visita y moverte por la zona con más facilidad.",
    officialSite: "Web oficial",
    directions: "Cómo llegar",
    tourismOffice: "Oficina de Turismo de Nerja",
    notice:
      "Los horarios, servicios y tarifas pueden cambiar. Comprueba la información en los enlaces oficiales antes de visitar cada lugar.",
    items: [
      {
        type: "SERVICIOS MUNICIPALES",
        title: "Ayuntamiento de Nerja",
        description:
          "Está junto al Balcón de Europa. En la planta baja encontrarás también la Oficina Municipal de Turismo, donde puedes consultar planos, actividades e información para visitantes.",
        address: "Calle Carmen, 1 · Nerja",
      },
      {
        type: "VISITAS Y ENTRADAS",
        title: "Cueva de Nerja",
        description:
          "Consulta los horarios, las modalidades de visita y las entradas disponibles. Es la mejor forma de organizar la visita antes de desplazarte hasta Maro.",
        address: "Carretera de Maro, s/n · Maro (Nerja)",
      },
      {
        type: "EN LOS ALREDEDORES",
        title: "Turismo de Frigiliana",
        description:
          "Si te acercas a Frigiliana, su oficina de turismo puede orientarte sobre el casco histórico, las rutas y las actividades del municipio.",
        address: "Cuesta del Apero · Frigiliana",
      },
    ],
  },
  en: {
    eyebrow: "06 — PRACTICAL INFORMATION",
    titleLead: "Useful information,",
    titleAccent: "close at hand.",
    introduction:
      "Official addresses and links to help you find your way, plan a visit and get reliable local information.",
    officialSite: "Official website",
    directions: "Get directions",
    tourismOffice: "Nerja Tourist Office",
    notice:
      "Opening hours, services and prices may change. Check the official websites before visiting.",
    items: [
      {
        type: "LOCAL SERVICES",
        title: "Nerja Town Hall",
        description:
          "Near the Balcón de Europa, the Town Hall also houses the Tourist Office on its ground floor. You can ask there for maps, local events and visitor information.",
        address: "Calle Carmen, 1 · Nerja",
      },
      {
        type: "VISITS & TICKETS",
        title: "Nerja Cave",
        description:
          "Check opening times, visiting options and ticket availability before making your way to the caves near Maro.",
        address: "Carretera de Maro, s/n · Maro (Nerja)",
      },
      {
        type: "NEARBY",
        title: "Frigiliana Tourist Office",
        description:
          "Heading to Frigiliana? The Tourist Office can help you explore its historic streets, walking routes and local activities.",
        address: "Cuesta del Apero · Frigiliana",
      },
    ],
  },
  fr: {
    eyebrow: "06 — INFORMATIONS PRATIQUES",
    titleLead: "Les bonnes infos,",
    titleAccent: "à portée de main.",
    introduction:
      "Adresses et liens officiels pour préparer vos visites et trouver facilement les renseignements dont vous avez besoin.",
    officialSite: "Site officiel",
    directions: "Itinéraire",
    tourismOffice: "Office de tourisme de Nerja",
    notice:
      "Les horaires, services et tarifs peuvent évoluer. Consultez les sites officiels avant votre visite.",
    items: [
      {
        type: "SERVICES MUNICIPAUX",
        title: "Mairie de Nerja",
        description:
          "Près du Balcón de Europa, la mairie accueille également l'office de tourisme au rez-de-chaussée. Vous y trouverez des plans et des informations sur les activités locales.",
        address: "Calle Carmen, 1 · Nerja",
      },
      {
        type: "VISITES ET BILLETS",
        title: "Grotte de Nerja",
        description:
          "Vérifiez les horaires, les formules de visite et les billets disponibles avant de vous rendre aux grottes, près de Maro.",
        address: "Carretera de Maro, s/n · Maro (Nerja)",
      },
      {
        type: "AUX ALENTOURS",
        title: "Tourisme à Frigiliana",
        description:
          "L'office de tourisme de Frigiliana vous renseigne sur le centre historique, les itinéraires de promenade et les activités du village.",
        address: "Cuesta del Apero · Frigiliana",
      },
    ],
  },
  de: {
    eyebrow: "06 — PRAKTISCHE INFORMATIONEN",
    titleLead: "Wichtige Infos,",
    titleAccent: "griffbereit.",
    introduction:
      "Offizielle Adressen und Links, damit du Ausflüge planen und dich vor Ort leichter orientieren kannst.",
    officialSite: "Offizielle Website",
    directions: "Route anzeigen",
    tourismOffice: "Touristeninformation Nerja",
    notice:
      "Öffnungszeiten, Angebote und Preise können sich ändern. Bitte informiere dich vor dem Besuch auf den offiziellen Websites.",
    items: [
      {
        type: "STÄDTISCHE DIENSTE",
        title: "Rathaus von Nerja",
        description:
          "Das Rathaus liegt nahe dem Balcón de Europa. Im Erdgeschoss befindet sich auch die Touristeninformation mit Stadtplänen, Veranstaltungstipps und Auskünften.",
        address: "Calle Carmen, 1 · Nerja",
      },
      {
        type: "BESUCH & TICKETS",
        title: "Höhle von Nerja",
        description:
          "Informiere dich vor der Fahrt nach Maro über Öffnungszeiten, Besuchsangebote und verfügbare Eintrittskarten.",
        address: "Carretera de Maro, s/n · Maro (Nerja)",
      },
      {
        type: "IN DER UMGEBUNG",
        title: "Touristeninformation Frigiliana",
        description:
          "Die Touristeninformation hilft dir mit Tipps zur Altstadt, zu Wanderwegen und Veranstaltungen in Frigiliana.",
        address: "Cuesta del Apero · Frigiliana",
      },
    ],
  },
  it: {
    eyebrow: "06 — INFORMAZIONI UTILI",
    titleLead: "Tutto ciò che serve,",
    titleAccent: "a portata di mano.",
    introduction:
      "Indirizzi e collegamenti ufficiali per organizzare le visite e trovare facilmente informazioni affidabili.",
    officialSite: "Sito ufficiale",
    directions: "Come arrivare",
    tourismOffice: "Ufficio turistico di Nerja",
    notice:
      "Orari, servizi e tariffe possono variare. Consulta i siti ufficiali prima della visita.",
    items: [
      {
        type: "SERVIZI COMUNALI",
        title: "Municipio di Nerja",
        description:
          "Vicino al Balcón de Europa, il municipio ospita anche l'ufficio turistico al piano terra, dove puoi trovare mappe e informazioni sulle attività locali.",
        address: "Calle Carmen, 1 · Nerja",
      },
      {
        type: "VISITE E BIGLIETTI",
        title: "Grotta di Nerja",
        description:
          "Controlla gli orari, le opzioni di visita e i biglietti disponibili prima di raggiungere le grotte nei pressi di Maro.",
        address: "Carretera de Maro, s/n · Maro (Nerja)",
      },
      {
        type: "NEI DINTORNI",
        title: "Turismo a Frigiliana",
        description:
          "L'ufficio turistico di Frigiliana offre informazioni sul centro storico, sui percorsi a piedi e sugli eventi del paese.",
        address: "Cuesta del Apero · Frigiliana",
      },
    ],
  },
  pt: {
    eyebrow: "06 — INFORMAÇÕES ÚTEIS",
    titleLead: "Informação útil,",
    titleAccent: "sempre à mão.",
    introduction:
      "Moradas e ligações oficiais para planear visitas e encontrar informações fiáveis durante a estadia.",
    officialSite: "Site oficial",
    directions: "Como chegar",
    tourismOffice: "Posto de Turismo de Nerja",
    notice:
      "Os horários, serviços e preços podem mudar. Consulte os sites oficiais antes da visita.",
    items: [
      {
        type: "SERVIÇOS MUNICIPAIS",
        title: "Câmara Municipal de Nerja",
        description:
          "Perto do Balcón de Europa, o edifício alberga também o Posto de Turismo no rés do chão, com mapas e informações sobre atividades locais.",
        address: "Calle Carmen, 1 · Nerja",
      },
      {
        type: "VISITAS E BILHETES",
        title: "Gruta de Nerja",
        description:
          "Consulte horários, opções de visita e bilhetes disponíveis antes de se deslocar até às grutas, perto de Maro.",
        address: "Carretera de Maro, s/n · Maro (Nerja)",
      },
      {
        type: "NAS REDONDEZAS",
        title: "Turismo de Frigiliana",
        description:
          "O Posto de Turismo de Frigiliana pode ajudar com informações sobre o centro histórico, percursos pedestres e atividades locais.",
        address: "Cuesta del Apero · Frigiliana",
      },
    ],
  },
  nl: {
    eyebrow: "06 — PRAKTISCHE INFORMATIE",
    titleLead: "Handige informatie,",
    titleAccent: "altijd bij de hand.",
    introduction:
      "Officiële adressen en links om uitstapjes te plannen en betrouwbare informatie over de omgeving te vinden.",
    officialSite: "Officiële website",
    directions: "Route bekijken",
    tourismOffice: "Toeristenbureau Nerja",
    notice:
      "Openingstijden, diensten en tarieven kunnen veranderen. Controleer voor je bezoek de officiële websites.",
    items: [
      {
        type: "GEMEENTELIJKE DIENSTEN",
        title: "Gemeentehuis van Nerja",
        description:
          "Het gemeentehuis ligt vlak bij het Balcón de Europa. Op de begane grond vind je ook het toeristenbureau, met plattegronden en informatie over lokale activiteiten.",
        address: "Calle Carmen, 1 · Nerja",
      },
      {
        type: "BEZOEK & TICKETS",
        title: "Grotten van Nerja",
        description:
          "Bekijk openingstijden, bezoekmogelijkheden en beschikbare tickets voordat je naar de grotten bij Maro vertrekt.",
        address: "Carretera de Maro, s/n · Maro (Nerja)",
      },
      {
        type: "IN DE OMGEVING",
        title: "Toeristenbureau Frigiliana",
        description:
          "Bij het toeristenbureau van Frigiliana kun je terecht voor informatie over de historische straatjes, wandelroutes en activiteiten.",
        address: "Cuesta del Apero · Frigiliana",
      },
    ],
  },
  pl: {
    eyebrow: "06 — INFORMACJE PRAKTYCZNE",
    titleLead: "Przydatne informacje,",
    titleAccent: "zawsze pod ręką.",
    introduction:
      "Oficjalne adresy i przydatne linki, które ułatwią zaplanowanie zwiedzania i poruszanie się po okolicy.",
    officialSite: "Oficjalna strona",
    directions: "Jak dojechać",
    tourismOffice: "Informacja turystyczna w Nerji",
    notice:
      "Godziny otwarcia, dostępne usługi i ceny mogą się zmieniać. Przed wizytą sprawdź aktualne informacje na oficjalnych stronach.",
    items: [
      {
        type: "USŁUGI MIEJSKIE",
        title: "Urząd Miasta Nerja",
        description:
          "Urząd znajduje się przy Balcón de Europa. Na parterze mieści się również miejski punkt informacji turystycznej, w którym można otrzymać mapy oraz informacje o wydarzeniach i atrakcjach.",
        address: "Calle Carmen, 1 · Nerja",
      },
      {
        type: "ZWIEDZANIE I BILETY",
        title: "Jaskinia Nerja",
        description:
          "Sprawdź godziny otwarcia, możliwości zwiedzania i dostępność biletów. Dzięki temu łatwiej zaplanujesz wizytę przed wyjazdem do Maro.",
        address: "Carretera de Maro, s/n · Maro (Nerja)",
      },
      {
        type: "W OKOLICY",
        title: "Informacja turystyczna we Frigilianie",
        description:
          "Jeśli wybierasz się do Frigiliany, lokalny punkt informacji turystycznej pomoże Ci poznać zabytkowe centrum, trasy spacerowe i wydarzenia w miejscowości.",
        address: "Cuesta del Apero · Frigiliana",
      },
    ],
  },
};

const services = [
  {
    id: "ayuntamiento",
    url: "https://www.nerja.es/contacto/",
    maps: "https://www.google.com/maps/dir/?api=1&destination=Calle%20Carmen%201%2C%2029780%20Nerja%2C%20M%C3%A1laga%2C%20Espa%C3%B1a",
  },
  {
    id: "cueva",
    url: "https://cuevadenerja.es/",
    maps: "https://www.google.com/maps/dir/?api=1&destination=Cueva%20de%20Nerja%2C%20Maro%2C%20M%C3%A1laga%2C%20Espa%C3%B1a",
  },
  {
    id: "frigiliana",
    url: "https://www.turismofrigiliana.es/es/la-oficina-de-turismo.html",
    maps: "https://www.google.com/maps/dir/?api=1&destination=Oficina%20de%20Turismo%20de%20Frigiliana%2C%20Cuesta%20del%20Apero%2C%20Frigiliana%2C%20M%C3%A1laga%2C%20Espa%C3%B1a",
  },
] as const;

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
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function Pin() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function DiscoverNerjaUsefulLinks() {
  const rawLocale = useLocale().split("-")[0].toLowerCase();
  const locale: SupportedLocale =
    rawLocale in translations ? (rawLocale as SupportedLocale) : "es";
  const t = translations[locale];

  return (
    <section
      id="informacion-practica"
      aria-labelledby="nerja-useful-links-title"
      className="scroll-mt-20 border-t border-[#E2D9CD] bg-[#F7F4EE]"
    >
      <div className="mx-auto w-full max-w-432 px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        <div className="mb-8 grid items-end gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#A66E51]">
              {t.eyebrow}
            </p>
            <h2
              id="nerja-useful-links-title"
              className="font-serif text-[clamp(2.5rem,4vw,4.1rem)] leading-[1.08] font-normal tracking-[-0.045em] text-[#263B32]"
            >
              {t.titleLead}{" "}
              <em className="font-normal text-[#B77B61]">{t.titleAccent}</em>
            </h2>
          </div>
          <p className="max-w-140 text-sm leading-7 text-[#60716A] sm:text-base sm:leading-7 lg:pb-1">
            {t.introduction}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service, index) => {
            const item = t.items[index];

            return (
              <article
                key={service.id}
                className={`flex min-w-0 flex-col border border-[#DCD3C7] bg-[#FFFCF8] p-6 transition-colors duration-300 hover:border-[#B77B61] sm:p-7 lg:p-8 ${index === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A66E51]">
                    {item.type}
                  </p>
                  <span
                    className="font-serif text-2xl text-[#B77B61]"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")} /
                  </span>
                </div>

                <h3 className="font-serif text-[clamp(1.7rem,2.1vw,2.25rem)] leading-[1.16] font-normal tracking-tight text-[#263B32]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#60716A] sm:text-[15px] sm:leading-7">
                  {item.description}
                </p>

                {index === 0 && (
                  <a
                    href="https://visitanerja.es/establecimientos/oficina-municipal-de-turismo-de-nerja/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-[#A66E51] underline decoration-[#B77B61]/55 underline-offset-4 transition-colors hover:text-[#263B32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
                  >
                    {t.tourismOffice}
                    <ArrowUpRight />
                  </a>
                )}

                <div className="mt-auto pt-7">
                  <div className="flex min-h-14 items-start gap-2.5 border-t border-[#E1DAD1] pt-4 text-sm leading-6 text-[#344A41]">
                    <span className="mt-0.5 shrink-0 text-[#B77B61]">
                      <Pin />
                    </span>
                    <span>{item.address}</span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a
                      href={service.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center justify-center gap-2 bg-[#2D433B] px-4 py-2.5 text-sm font-medium text-[#FAF7F0] transition-colors duration-300 hover:bg-[#3B584D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
                    >
                      {t.officialSite}
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                        <ArrowUpRight />
                      </span>
                    </a>
                    <a
                      href={service.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-2 border-b border-[#B77B61] text-sm font-medium text-[#263B32] transition-colors duration-300 hover:text-[#A66E51] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
                    >
                      {t.directions}
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                        <ArrowUpRight />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-5 text-xs leading-5 text-[#7B877F]">{t.notice}</p>
      </div>
    </section>
  );
}
