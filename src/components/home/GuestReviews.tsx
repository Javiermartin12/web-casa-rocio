"use client";

import { useLocale } from "next-intl";
import { useRef, useState } from "react";

type Locale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

type Review = {
  id: string;
  author: string;
  date: string; // Fecha de publicación de la reseña, AAAA-MM-DD.
  score: number; // Puntuación individual sobre 10 en Booking.com.
  summary: string; // RESUMEN propio, no cita textual.
  language: "es" | "en";
};

/**
 * CASA ROCÍO — OPINIONES REALES (SELECCIÓN EDITORIAL)
 *
 * Estas 20 entradas son resúmenes editoriales de opiniones individuales publicadas
 * sobre «Casa Rocío en Nerja» en Booking.com. No son citas literales.
 * La fuente permite consultar autor, puntuación y fecha de cada reseña:
 * https://www.booking.com/hotel/es/casa-rocio-en-nerja.es.html
 * Consulta ampliada de reseñas antiguas (republicadas desde Booking.com):
 * https://es.planetofhotels.com/espana/nerja/casa-rocio-en-nerja
 *
 * Los resúmenes editoriales se traducen a los ocho idiomas de la web.
 * Las opiniones individuales de Airbnb NO están incluidas: la ficha pública
 * consultada muestra la puntuación agregada, pero no el texto de cada opinión.
 * Cuando se disponga de reseñas individuales verificadas, incorporarlas
 * indicando su fuente, fecha y puntuación original.
 *
 * Las puntuaciones agregadas son una instantánea y pueden cambiar.
 */
const bookingReviews: Review[] = [
  {
    id: "booking-yonatan-2025",
    author: "Yonatan",
    date: "2025-11-16",
    score: 9,
    summary: "Estancia cómoda, trato atento y facilidades con los horarios.",
    language: "es",
  },
  {
    id: "booking-lorena-2025",
    author: "Lorena",
    date: "2025-09-30",
    score: 9,
    summary: "Buena ubicación, tranquilidad y todo lo necesario.",
    language: "es",
  },
  {
    id: "booking-antonio-2025",
    author: "Antonio",
    date: "2025-09-07",
    score: 9,
    summary: "Buena ubicación, aparcamiento accesible y proximidad a Burriana.",
    language: "es",
  },
  {
    id: "booking-diana-2024",
    author: "Diana María",
    date: "2024-09-21",
    score: 10,
    summary: "Apartamento acogedor y limpio, con playa cercana.",
    language: "es",
  },
  {
    id: "booking-esperanza-2024",
    author: "Esperanza",
    date: "2024-07-22",
    score: 8,
    summary: "Destaca limpieza, equipamiento y amabilidad del propietario.",
    language: "es",
  },
  {
    id: "booking-antonio-2024",
    author: "Antonio",
    date: "2024-06-29",
    score: 8,
    summary: "Agradece las facilidades de llegada y la atención rápida.",
    language: "es",
  },
  {
    id: "booking-sara-2024",
    author: "Sara",
    date: "2024-03-29",
    score: 9,
    summary: "Valoró la ubicación y contar con lo imprescindible.",
    language: "es",
  },
  {
    id: "booking-juan-2024",
    author: "Juan",
    date: "2024-01-07",
    score: 10,
    summary: "Cómodo para su familia, con todo bien preparado.",
    language: "es",
  },
  {
    id: "booking-ivan-2023",
    author: "Ivan",
    date: "2023-12-10",
    score: 9,
    summary: "Cocina bien equipada y buena ubicación para sus planes.",
    language: "es",
  },
  {
    id: "booking-andrea-2023",
    author: "Andrea",
    date: "2023-11-06",
    score: 9,
    summary: "Resalta luminosidad, vistas, tranquilidad y ayuda del anfitrión.",
    language: "es",
  },
  {
    id: "booking-virginia-2023",
    author: "Virginia",
    date: "2023-10-15",
    score: 10,
    summary: "Buenas vistas, alojamiento completo y atención de Alberto.",
    language: "es",
  },
  {
    id: "booking-carmen-2023",
    author: "Carmen",
    date: "2023-09-28",
    score: 9,
    summary: "Le gustaron el balcón, la ubicación y el aparcamiento.",
    language: "es",
  },
  {
    id: "booking-jositoktm-2023",
    author: "Jositoktm",
    date: "2023-08-25",
    score: 8,
    summary: "Zona tranquila, supermercados cerca y agradable paseo al centro.",
    language: "es",
  },
  {
    id: "booking-pili-2023",
    author: "Pili",
    date: "2023-06-20",
    score: 8,
    summary: "Llegada cómoda, buen equipamiento y buena orientación solar.",
    language: "es",
  },
  {
    id: "booking-cristina-2023",
    author: "Cristina",
    date: "2023-05-05",
    score: 10,
    summary: "Tranquilidad, cercanía a pie y dueño muy atento.",
    language: "es",
  },
  {
    id: "booking-cristina-2022",
    author: "Cristina",
    date: "2022-09-05",
    score: 9,
    summary: "Apartamento completo, vistas bonitas y piscina amplia.",
    language: "es",
  },
  {
    id: "booking-iratxe-2022",
    author: "Iratxe",
    date: "2022-08-27",
    score: 9,
    summary: "Valora la piscina, el equipamiento y la llegada autónoma.",
    language: "es",
  },
  {
    id: "booking-antonio-2022",
    author: "Antonio",
    date: "2022-08-25",
    score: 9,
    summary: "Buena ubicación y propietario muy amable.",
    language: "es",
  },
  {
    id: "booking-almudena-2022",
    author: "Almudena",
    date: "2022-07-06",
    score: 10,
    summary: "Camas cómodas, equipamiento completo y trato muy amable.",
    language: "es",
  },
  {
    id: "booking-lauren-2022",
    author: "Lauren",
    date: "2022-06-06",
    score: 10,
    summary: "Loved the mountain views, kitchen facilities and helpful host.",
    language: "en",
  },
];

/**
 * Localized editorial summaries in the same order as bookingReviews.
 * These are translated paraphrases, never verbatim guest quotations.
 * Keep all eight arrays aligned when adding or reordering reviews.
 */
const localizedSummaries: Record<Locale, readonly string[]> = {
  es: [
    "Estancia cómoda, trato atento y facilidades con los horarios.",
    "Buena ubicación, tranquilidad y todo lo necesario.",
    "Buena ubicación, aparcamiento accesible y proximidad a Burriana.",
    "Apartamento acogedor y limpio, con playa cercana.",
    "Destaca limpieza, equipamiento y amabilidad del propietario.",
    "Agradece las facilidades de llegada y la atención rápida.",
    "Valoró la ubicación y contar con lo imprescindible.",
    "Cómodo para su familia, con todo bien preparado.",
    "Cocina bien equipada y buena ubicación para sus planes.",
    "Resalta luminosidad, vistas, tranquilidad y ayuda del anfitrión.",
    "Buenas vistas, alojamiento completo y atención de Alberto.",
    "Le gustaron el balcón, la ubicación y el aparcamiento.",
    "Zona tranquila, supermercados cerca y agradable paseo al centro.",
    "Llegada cómoda, buen equipamiento y buena orientación solar.",
    "Tranquilidad, cercanía a pie y dueño muy atento.",
    "Apartamento completo, vistas bonitas y piscina amplia.",
    "Valora la piscina, el equipamiento y la llegada autónoma.",
    "Buena ubicación y propietario muy amable.",
    "Camas cómodas, equipamiento completo y trato muy amable.",
    "Vistas a la montaña, cocina equipada y anfitrión servicial.",
  ],
  en: [
    "Comfortable stay, attentive host and flexible arrival times.",
    "Good location, peaceful surroundings and everything needed.",
    "Convenient location, easy parking and close to Burriana Beach.",
    "Cosy, clean apartment with the beach nearby.",
    "Highlights cleanliness, facilities and the owner’s kindness.",
    "Appreciated the easy arrival and quick responses.",
    "Liked the location and having all the essentials.",
    "Comfortable for the family, with everything ready.",
    "Well-equipped kitchen and a good location for their plans.",
    "Highlighted the light, views, peace and host’s help.",
    "Great views, well-equipped accommodation and Alberto’s help.",
    "Enjoyed the balcony, location and parking.",
    "Quiet area, shops nearby and a pleasant walk into town.",
    "Easy arrival, good facilities and plenty of sunshine.",
    "Peaceful stay, places within walking distance and attentive owner.",
    "Fully equipped apartment, lovely views and spacious pool.",
    "Liked the pool, facilities and self check-in.",
    "Good location and a very friendly owner.",
    "Comfortable beds, everything needed and a warm welcome.",
    "Enjoyed the mountain views, kitchen facilities and helpful host.",
  ],
  fr: [
    "Séjour confortable, accueil attentionné et souplesse sur les horaires.",
    "Bon emplacement, calme et tout le nécessaire.",
    "Emplacement pratique, stationnement facile et plage de Burriana proche.",
    "Appartement accueillant et propre, proche de la plage.",
    "Souligne la propreté, les équipements et la gentillesse du propriétaire.",
    "Arrivée facilitée et réponses rapides.",
    "Apprécie l’emplacement et la présence de l’essentiel.",
    "Confortable en famille, tout était prêt.",
    "Cuisine bien équipée et emplacement pratique pour les visites.",
    "Met en avant la luminosité, les vues, le calme et l’aide de l’hôte.",
    "Belle vue, hébergement bien équipé et disponibilité d’Alberto.",
    "Apprécie le balcon, l’emplacement et le stationnement.",
    "Quartier calme, commerces proches et promenade agréable vers le centre.",
    "Arrivée facile, bons équipements et exposition ensoleillée.",
    "Calme, lieux accessibles à pied et propriétaire attentionné.",
    "Appartement complet, jolie vue et grande piscine.",
    "Apprécie la piscine, les équipements et l’arrivée autonome.",
    "Bon emplacement et propriétaire très aimable.",
    "Lits confortables, équipement complet et accueil chaleureux.",
    "Vue sur les montagnes, cuisine équipée et hôte serviable.",
  ],
  de: [
    "Angenehmer Aufenthalt, aufmerksame Betreuung und flexible Ankunftszeiten.",
    "Gute Lage, ruhige Umgebung und alles Notwendige vorhanden.",
    "Gute Lage, einfache Parkmöglichkeiten und Nähe zum Burriana-Strand.",
    "Gemütliches, sauberes Apartment in Strandnähe.",
    "Hebt Sauberkeit, Ausstattung und Freundlichkeit des Vermieters hervor.",
    "Unkomplizierte Anreise und schnelle Rückmeldungen.",
    "Gute Lage und alles Wichtige vorhanden.",
    "Komfortabel für die Familie, alles war gut vorbereitet.",
    "Gut ausgestattete Küche und günstige Lage für Ausflüge.",
    "Lobt die Helligkeit, Aussicht, Ruhe und Hilfe des Gastgebers.",
    "Schöne Aussicht, gute Ausstattung und Unterstützung durch Alberto.",
    "Gefallen haben Balkon, Lage und Parkmöglichkeiten.",
    "Ruhige Gegend, Supermärkte in der Nähe und schöner Weg ins Zentrum.",
    "Einfacher Check-in, gute Ausstattung und sonnige Lage.",
    "Ruhige Umgebung, vieles zu Fuß erreichbar und aufmerksamer Vermieter.",
    "Voll ausgestattetes Apartment, schöne Aussicht und großer Pool.",
    "Lobt Pool, Ausstattung und eigenständigen Check-in.",
    "Gute Lage und sehr freundlicher Vermieter.",
    "Bequeme Betten, vollständige Ausstattung und herzlicher Empfang.",
    "Bergblick, gut ausgestattete Küche und hilfsbereiter Gastgeber.",
  ],
  it: [
    "Soggiorno confortevole, attenzione premurosa e flessibilità negli orari.",
    "Buona posizione, tranquillità e tutto il necessario.",
    "Posizione comoda, parcheggio facile e vicinanza a Burriana.",
    "Appartamento accogliente e pulito, vicino alla spiaggia.",
    "Sottolinea pulizia, dotazioni e gentilezza del proprietario.",
    "Arrivo agevole e risposte rapide.",
    "Ha apprezzato la posizione e la presenza dell’essenziale.",
    "Comodo per la famiglia, con tutto ben preparato.",
    "Cucina ben attrezzata e posizione ideale per i propri programmi.",
    "Evidenzia luminosità, vista, tranquillità e aiuto dell’host.",
    "Bella vista, alloggio completo e disponibilità di Alberto.",
    "Ha apprezzato il balcone, la posizione e il parcheggio.",
    "Zona tranquilla, supermercati vicini e piacevole passeggiata in centro.",
    "Arrivo semplice, buone dotazioni ed esposizione soleggiata.",
    "Tranquillità, servizi raggiungibili a piedi e proprietario attento.",
    "Appartamento ben attrezzato, bella vista e piscina spaziosa.",
    "Apprezza la piscina, le dotazioni e il check-in autonomo.",
    "Buona posizione e proprietario molto gentile.",
    "Letti comodi, dotazioni complete e accoglienza calorosa.",
    "Vista sulle montagne, cucina attrezzata e host disponibile.",
  ],
  pt: [
    "Estadia confortável, atendimento atencioso e flexibilidade de horários.",
    "Boa localização, tranquilidade e tudo o que é necessário.",
    "Boa localização, estacionamento fácil e proximidade de Burriana.",
    "Apartamento acolhedor e limpo, perto da praia.",
    "Destaca a limpeza, o equipamento e a simpatia do proprietário.",
    "Chegada simples e respostas rápidas.",
    "Gostou da localização e de ter tudo o que é essencial.",
    "Confortável para a família, com tudo bem preparado.",
    "Cozinha bem equipada e boa localização para os passeios.",
    "Destaca a luminosidade, as vistas, a calma e a ajuda do anfitrião.",
    "Boas vistas, alojamento completo e apoio de Alberto.",
    "Gostou da varanda, da localização e do estacionamento.",
    "Zona tranquila, supermercados perto e passeio agradável até ao centro.",
    "Chegada fácil, bom equipamento e boa exposição solar.",
    "Tranquilidade, locais a pé e proprietário muito atencioso.",
    "Apartamento completo, vistas bonitas e piscina espaçosa.",
    "Valoriza a piscina, o equipamento e a entrada autónoma.",
    "Boa localização e proprietário muito simpático.",
    "Camas confortáveis, equipamento completo e receção calorosa.",
    "Vistas para a serra, cozinha equipada e anfitrião prestável.",
  ],
  nl: [
    "Comfortabel verblijf, attente ontvangst en flexibele aankomsttijden.",
    "Goede ligging, rustige omgeving en alles wat nodig is.",
    "Gunstige ligging, makkelijk parkeren en dicht bij Burriana.",
    "Gezellig, schoon appartement dicht bij het strand.",
    "Benadrukt de netheid, voorzieningen en vriendelijkheid van de eigenaar.",
    "Vlotte aankomst en snelle reacties.",
    "Waardeerde de ligging en alle aanwezige benodigdheden.",
    "Comfortabel voor het gezin; alles was goed voorbereid.",
    "Goed uitgeruste keuken en gunstige ligging voor uitstapjes.",
    "Noemt het licht, het uitzicht, de rust en de hulp van de host.",
    "Mooi uitzicht, complete accommodatie en hulp van Alberto.",
    "Genoot van het balkon, de ligging en de parkeermogelijkheden.",
    "Rustige buurt, winkels dichtbij en fijne wandeling naar het centrum.",
    "Makkelijke aankomst, goede voorzieningen en zonnige ligging.",
    "Rust, veel op loopafstand en een attente eigenaar.",
    "Compleet appartement, mooi uitzicht en ruim zwembad.",
    "Waardeert het zwembad, de voorzieningen en zelf inchecken.",
    "Goede ligging en een zeer vriendelijke eigenaar.",
    "Comfortabele bedden, complete uitrusting en hartelijk ontvangst.",
    "Uitzicht op de bergen, uitgeruste keuken en behulpzame host.",
  ],
  pl: [
    "Komfortowy pobyt, troskliwa obsługa i elastyczne godziny przyjazdu.",
    "Dobra lokalizacja, spokojna okolica i wszystko, co potrzebne.",
    "Dogodna lokalizacja, łatwe parkowanie i bliskość plaży Burriana.",
    "Przytulny, czysty apartament niedaleko plaży.",
    "Wyróżnia czystość, wyposażenie i życzliwość właściciela.",
    "Docenia bezproblemowy przyjazd i szybki kontakt.",
    "Dobra lokalizacja i wszystko, co niezbędne na pobyt.",
    "Wygodny pobyt z rodziną, wszystko dobrze przygotowane.",
    "Dobrze wyposażona kuchnia i dogodna baza do zwiedzania.",
    "Podkreśla jasne wnętrza, widoki, ciszę i pomoc gospodarza.",
    "Piękne widoki, kompletne wyposażenie i pomoc Alberta.",
    "Docenia balkon, lokalizację i możliwość parkowania.",
    "Spokojna okolica, sklepy blisko i przyjemny spacer do centrum.",
    "Łatwy przyjazd, dobre wyposażenie i słoneczne położenie.",
    "Cisza, bliskość miejsc dostępnych pieszo i troskliwy właściciel.",
    "W pełni wyposażony apartament, ładne widoki i duży basen.",
    "Docenia basen, wyposażenie i samodzielne zameldowanie.",
    "Dobra lokalizacja i bardzo uprzejmy właściciel.",
    "Wygodne łóżka, pełne wyposażenie i serdeczne przyjęcie.",
    "Widoki na góry, dobrze wyposażona kuchnia i pomocny gospodarz.",
  ],
};

const BOOKING_URL =
  "https://www.booking.com/hotel/es/casa-rocio-en-nerja.es.html";
const AIRBNB_URL = "https://www.airbnb.es/rooms/12106270";

const ui: Record<
  Locale,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    intro: string;
    summaryNote: string;
    source: string;
    previous: string;
    next: string;
    of: string;
    bookingReviews: string;
    airbnbReviews: string;
    bookingLink: string;
    airbnbLink: string;
    snapshot: string;
  }
> = {
  es: {
    eyebrow: "04 — EXPERIENCIAS REALES",
    titleLead: "Quienes nos visitan,",
    titleAccent: "lo cuentan mejor.",
    intro:
      "Una selección de experiencias de huéspedes que ya se han alojado en Casa Rocío.",
    summaryNote:
      "Resumen de una reseña real. Consulta la opinión completa en Booking.com.",
    source: "Opinión en Booking.com",
    previous: "Opinión anterior",
    next: "Siguiente opinión",
    of: "de",
    bookingReviews: "85 valoraciones",
    airbnbReviews: "118 valoraciones",
    bookingLink: "Ver en Booking.com",
    airbnbLink: "Ver en Airbnb",
    snapshot: "Puntuaciones consultadas; pueden variar con nuevas reseñas.",
  },
  en: {
    eyebrow: "04 — REAL GUEST EXPERIENCES",
    titleLead: "Our guests say it",
    titleAccent: "best.",
    intro:
      "A selection of experiences shared by guests who have stayed at Casa Rocío.",
    summaryNote:
      "Summary of a genuine review. Read the full review on Booking.com.",
    source: "Review on Booking.com",
    previous: "Previous review",
    next: "Next review",
    of: "of",
    bookingReviews: "85 reviews",
    airbnbReviews: "118 reviews",
    bookingLink: "View on Booking.com",
    airbnbLink: "View on Airbnb",
    snapshot: "Ratings are a snapshot and may change as new reviews arrive.",
  },
  fr: {
    eyebrow: "04 — EXPÉRIENCES VÉRIFIÉES",
    titleLead: "Nos voyageurs en parlent",
    titleAccent: "le mieux.",
    intro:
      "Une sélection d'expériences partagées par les voyageurs de Casa Rocío.",
    summaryNote:
      "Résumé d'un avis réel. Retrouvez l'avis complet sur Booking.com.",
    source: "Avis sur Booking.com",
    previous: "Avis précédent",
    next: "Avis suivant",
    of: "sur",
    bookingReviews: "85 avis",
    airbnbReviews: "118 avis",
    bookingLink: "Voir sur Booking.com",
    airbnbLink: "Voir sur Airbnb",
    snapshot: "Notes relevées à une date donnée ; elles peuvent évoluer.",
  },
  de: {
    eyebrow: "04 — ECHTE GÄSTEERFAHRUNGEN",
    titleLead: "Unsere Gäste sagen es",
    titleAccent: "am besten.",
    intro: "Eine Auswahl von Erfahrungen ehemaliger Gäste der Casa Rocío.",
    summaryNote:
      "Zusammenfassung einer echten Bewertung. Vollständiger Text auf Booking.com.",
    source: "Bewertung auf Booking.com",
    previous: "Vorherige Bewertung",
    next: "Nächste Bewertung",
    of: "von",
    bookingReviews: "85 Bewertungen",
    airbnbReviews: "118 Bewertungen",
    bookingLink: "Auf Booking.com ansehen",
    airbnbLink: "Auf Airbnb ansehen",
    snapshot: "Bewertungen sind Momentaufnahmen und können sich ändern.",
  },
  it: {
    eyebrow: "04 — ESPERIENZE REALI",
    titleLead: "Chi ci ha visitato",
    titleAccent: "lo racconta meglio.",
    intro: "Una selezione di esperienze condivise dagli ospiti di Casa Rocío.",
    summaryNote:
      "Riassunto di una recensione autentica. Testo completo su Booking.com.",
    source: "Recensione su Booking.com",
    previous: "Recensione precedente",
    next: "Recensione successiva",
    of: "di",
    bookingReviews: "85 recensioni",
    airbnbReviews: "118 recensioni",
    bookingLink: "Vedi su Booking.com",
    airbnbLink: "Vedi su Airbnb",
    snapshot: "Le valutazioni sono indicative e possono cambiare.",
  },
  pt: {
    eyebrow: "04 — EXPERIÊNCIAS REAIS",
    titleLead: "Os nossos hóspedes",
    titleAccent: "contam melhor.",
    intro:
      "Uma seleção de experiências partilhadas por hóspedes da Casa Rocío.",
    summaryNote:
      "Resumo de uma avaliação real. Leia a avaliação completa no Booking.com.",
    source: "Avaliação no Booking.com",
    previous: "Avaliação anterior",
    next: "Avaliação seguinte",
    of: "de",
    bookingReviews: "85 avaliações",
    airbnbReviews: "118 avaliações",
    bookingLink: "Ver no Booking.com",
    airbnbLink: "Ver no Airbnb",
    snapshot: "As classificações são uma referência e podem mudar.",
  },
  nl: {
    eyebrow: "04 — ECHTE GASTERVARINGEN",
    titleLead: "Onze gasten vertellen",
    titleAccent: "het zelf.",
    intro:
      "Een selectie van ervaringen van gasten die in Casa Rocío verbleven.",
    summaryNote:
      "Samenvatting van een echte review. Lees het origineel op Booking.com.",
    source: "Review op Booking.com",
    previous: "Vorige review",
    next: "Volgende review",
    of: "van",
    bookingReviews: "85 beoordelingen",
    airbnbReviews: "118 beoordelingen",
    bookingLink: "Bekijk op Booking.com",
    airbnbLink: "Bekijk op Airbnb",
    snapshot: "Scores zijn een momentopname en kunnen veranderen.",
  },
  pl: {
    eyebrow: "04 — PRAWDZIWE WRAŻENIA GOŚCI",
    titleLead: "Nasi goście opowiadają",
    titleAccent: "o tym najlepiej.",
    intro: "Wybrane doświadczenia osób, które zatrzymały się w Casa Rocío.",
    summaryNote:
      "Przetłumaczone streszczenie prawdziwej opinii. Pełną recenzję można przeczytać w Booking.com.",
    source: "Opinia w Booking.com",
    previous: "Poprzednia opinia",
    next: "Następna opinia",
    of: "z",
    bookingReviews: "85 opinii",
    airbnbReviews: "118 opinii",
    bookingLink: "Zobacz w Booking.com",
    airbnbLink: "Zobacz w Airbnb",
    snapshot: "Oceny pochodzą z określonego momentu i mogą się zmieniać.",
  },
};

function ArrowIcon({ left = false }: { left?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={left ? "rotate-180" : ""}
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function Stars({ score }: { score: number }) {
  // Relleno proporcional de estrellas: una valoración 9/10 equivale a 4,5/5.
  return (
    <span
      className="relative inline-block leading-none text-lg tracking-[0.07em]"
      aria-hidden="true"
    >
      <span className="text-[#D8D0C4]">★★★★★</span>
      <span
        className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-[#CB913C]"
        style={{ width: `${score * 10}%` }}
      >
        ★★★★★
      </span>
    </span>
  );
}

export default function GuestReviews() {
  const rawLocale = useLocale();
  const language = rawLocale.split("-")[0].toLowerCase();
  const locale: Locale = language in ui ? (language as Locale) : "es";
  const t = ui[locale];
  const trackRef = useRef<HTMLDivElement>(null);
  const [firstVisible, setFirstVisible] = useState(0);

  function slideBy(direction: -1 | 1) {
    const track = trackRef.current;
    const first = track?.querySelector<HTMLElement>("[data-review]");
    if (!track || !first) return;

    const styles = getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const distance = first.getBoundingClientRect().width + gap;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollBy({
      left: direction * distance,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  function updateVisible() {
    const track = trackRef.current;
    const first = track?.querySelector<HTMLElement>("[data-review]");
    if (!track || !first) return;
    const styles = getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const unit = first.getBoundingClientRect().width + gap;
    if (unit > 0)
      setFirstVisible(
        Math.max(
          0,
          Math.min(
            bookingReviews.length - 1,
            Math.round(track.scrollLeft / unit),
          ),
        ),
      );
  }

  return (
    <section
      id="opiniones"
      aria-labelledby="guest-reviews-title"
      className="overflow-hidden bg-[#F8F5EF] py-16 sm:py-20 lg:py-[clamp(64px,8svh,120px)]"
    >
      <div className="mx-auto w-full max-w-[1740px] px-5 sm:px-8 lg:px-12 2xl:px-16">
        <div className="mb-9 flex flex-col gap-7 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A86E50]">
              {t.eyebrow}
            </p>
            <h2
              id="guest-reviews-title"
              className="mt-4 font-serif text-[clamp(2.65rem,5vw,5.5rem)] leading-[1.05] tracking-[-0.035em] text-[#203B33]"
            >
              {t.titleLead}{" "}
              <em className="font-normal text-[#B9795D]">{t.titleAccent}</em>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#66716B] sm:text-lg">
              {t.intro}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <span
              className="mr-2 text-xs tracking-widest text-[#637269]"
              aria-live="polite"
            >
              {String(firstVisible + 1).padStart(2, "0")}{" "}
              <span className="text-[#BBAEA0]">/</span>{" "}
              {String(bookingReviews.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => slideBy(-1)}
              aria-label={t.previous}
              className="flex size-12 items-center justify-center rounded-full border border-[#B8BFB8] text-[#29463B] transition-colors hover:bg-[#29463B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#29463B]"
            >
              <ArrowIcon left />
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              aria-label={t.next}
              className="flex size-12 items-center justify-center rounded-full border border-[#B8BFB8] text-[#29463B] transition-colors hover:bg-[#29463B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#29463B]"
            >
              <ArrowIcon />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={updateVisible}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scrollbar-none [&::-webkit-scrollbar]:hidden xl:gap-6"
          aria-label={t.titleLead}
          tabIndex={0}
        >
          {bookingReviews.map((review, index) => (
            <article
              key={review.id}
              data-review
              className="flex min-h-83.75 w-full shrink-0 snap-start flex-col rounded-2xl border border-[#E2DCD2] bg-white/80 p-6 shadow-[0_12px_35px_-28px_rgba(28,47,38,0.25)] sm:min-h-90 sm:p-8 md:basis-[calc((100%-20px)/2)] xl:basis-[calc((100%-48px)/3)]"
            >
              <div className="flex items-center justify-between gap-3">
                <Stars score={review.score} />
                <span className="shrink-0 rounded-full bg-[#F5EDE2] px-3 py-1.5 text-xs font-semibold text-[#7B593F]">
                  {review.score}/10
                </span>
              </div>
              <p className="mt-7 flex-1 font-serif text-[clamp(1.2rem,1.6vw,1.6rem)] leading-[1.45] text-[#264039]">
                {localizedSummaries[locale][index] ?? review.summary}
              </p>
              <div className="mt-8 border-t border-[#EBE5DC] pt-5">
                <div className="flex items-center gap-3">
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#EDE5D8] font-serif text-lg text-[#29453B]"
                    aria-hidden="true"
                  >
                    {review.author.slice(0, 1).toLocaleUpperCase(locale)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#294039]">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#7B827C]">
                      Booking.com ·{" "}
                      {new Intl.DateTimeFormat(locale, {
                        month: "short",
                        year: "numeric",
                        timeZone: "UTC",
                      }).format(new Date(`${review.date}T12:00:00Z`))}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[11px] leading-5 text-[#8B8F88]">
                  {t.summaryNote}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 grid gap-4 lg:mt-12 lg:grid-cols-2">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-40 flex-col justify-between rounded-2xl border border-[#E2DCD2] bg-white/70 px-7 py-6 transition-colors hover:border-[#9EAFA4] sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-semibold text-[#233E34]">
                Booking.com
              </p>
              <p className="mt-2 font-serif text-4xl text-[#243E35]">
                8,5 <span className="text-lg">/ 10</span>
              </p>
              <p className="mt-1 text-xs text-[#7D827C]">{t.bookingReviews}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-[#315647] sm:mt-0">
              {t.bookingLink} <ArrowIcon />
            </span>
          </a>
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-40 flex-col justify-between rounded-2xl border border-[#E2DCD2] bg-white/70 px-7 py-6 transition-colors hover:border-[#9EAFA4] sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-sm font-semibold text-[#233E34]">Airbnb</p>
              <p className="mt-2 font-serif text-4xl text-[#243E35]">
                4,77 <span className="text-lg">/ 5</span>
              </p>
              <p className="mt-1 text-xs text-[#7D827C]">{t.airbnbReviews}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-[#315647] sm:mt-0">
              {t.airbnbLink} <ArrowIcon />
            </span>
          </a>
        </div>
        <p className="mt-4 text-xs leading-5 text-[#818780]">{t.snapshot}</p>
      </div>
    </section>
  );
}
