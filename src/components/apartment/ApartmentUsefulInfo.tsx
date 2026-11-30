"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { useId, useState } from "react";

/**
 * CASA ROCÍO — 04 INFORMACIÓN ÚTIL
 *
 * Next.js App Router + Tailwind CSS 4.
 * Los ocho idiomas se incluyen sin modificar messages/*.json.
 * Las condiciones susceptibles de cambiar se expresan como pendientes
 * de confirmación, no como servicios garantizados.
 */

type RequiredLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";

const translations = {
  es: {
    eyebrow: "04 — INFORMACIÓN ÚTIL",
    titleLead: "Antes de venir,",
    titleAccent: "queremos ayudarte.",
    introduction:
      "Queremos que prepares tu estancia con tranquilidad. Aquí respondemos a las dudas más habituales sobre la llegada, el apartamento y la reserva.",
    helpEyebrow: "¿NECESITAS SABER ALGO MÁS?",
    helpTitle: "Te ayudamos antes de reservar.",
    helpDescription:
      "Si tienes alguna necesidad concreta o una pregunta sobre tus fechas, escríbenos. Te facilitaremos la información disponible antes de confirmar tu estancia.",
    helpCta: "Hacer una consulta",
    listEyebrow: "PREGUNTAS FRECUENTES",
    listIntro: "Información práctica para organizar tu visita",
    availabilityCta: "Consultar disponibilidad",
    faqs: [
      {
        question: "¿Cómo se realiza la llegada al apartamento?",
        answer:
          "Está prevista una llegada autónoma mediante cerradura inteligente. Una vez confirmada la estancia, la propiedad te facilitará las indicaciones para llegar al edificio y acceder al apartamento. Si tienes alguna necesidad especial relacionada con la llegada, puedes comunicarla con antelación.",
      },
      {
        question: "¿Cuáles son los horarios de entrada y salida?",
        answer:
          "Los horarios de entrada y salida se comunicarán al confirmar la reserva. Si llegas a Nerja a una hora concreta o necesitas consultar alguna adaptación, indícalo antes de reservar. Las posibles alternativas dependerán de la organización y disponibilidad del alojamiento.",
      },
      {
        question: "¿Hay aparcamiento disponible?",
        answer:
          "En la información del apartamento se contempla aparcamiento gratuito, sujeto a disponibilidad y confirmación. Si vas a viajar en coche, consúltanos antes de reservar para conocer qué opciones de aparcamiento habrá durante tu estancia.",
      },
      {
        question: "¿Cuándo se puede utilizar la piscina?",
        answer:
          "La piscina es de temporada. El periodo orientativo indicado es del 1 de junio al 30 de septiembre, pero la apertura efectiva y las condiciones de uso deben confirmarse. Si la piscina es importante para tu viaje, pregúntanos por las fechas que te interesan.",
      },
      {
        question: "¿Qué espacios y equipamiento tiene Casa Rocío?",
        answer:
          "El apartamento está preparado para un máximo de cuatro huéspedes: cuenta con un dormitorio con cama de matrimonio, otro con dos camas individuales, salón-comedor, baño y terraza privada. Entre los equipamientos descritos se incluyen cocina con electrodomésticos, wifi, climatización en el salón y lavadora. Puedes consultar el detalle de cada estancia en esta misma página.",
      },
      {
        question: "¿Podemos alojarnos con niños pequeños?",
        answer:
          "Casa Rocío dispone de equipamiento pensado para familias, como trona y barrera de cama. La cuna de viaje figura como disponible bajo petición. Si la necesitas, indícalo antes de confirmar la reserva para verificar que pueda prepararse para tus fechas.",
      },
      {
        question: "¿Se pueden consultar estancias largas?",
        answer:
          "Sí, puedes preguntar por estancias de mayor duración. Indica las fechas aproximadas, el número de personas y cualquier necesidad que debamos tener en cuenta. Te informaremos sobre la disponibilidad y las condiciones aplicables a ese periodo, sin que la consulta suponga un compromiso de reserva.",
      },
      {
        question: "¿Puedo hacer una consulta sin elegir fechas?",
        answer:
          "Sí. En la página de Disponibilidad puedes utilizar la opción «Hacer otra consulta» para escribir sin seleccionar días concretos. Es una buena forma de preguntar por el acceso, los servicios o cualquier detalle que quieras aclarar antes de organizar tu estancia.",
      },
    ],
  },
  en: {
    eyebrow: "04 — USEFUL INFORMATION",
    titleLead: "Before you arrive,",
    titleAccent: "we're here to help.",
    introduction:
      "We want you to plan your stay with confidence. Here are the answers to some common questions about arriving, the apartment and booking.",
    helpEyebrow: "ANYTHING ELSE YOU'D LIKE TO KNOW?",
    helpTitle: "Ask us before you book.",
    helpDescription:
      "If you have specific requirements or questions about your dates, send us a message. We'll share the available information before you confirm your stay.",
    helpCta: "Send an enquiry",
    listEyebrow: "FREQUENTLY ASKED QUESTIONS",
    listIntro: "Practical information for planning your visit",
    availabilityCta: "Check availability",
    faqs: [
      {
        question: "How does check-in work?",
        answer:
          "Self check-in using a smart lock is planned for the apartment. Once your stay is confirmed, the host will provide directions to the building and instructions for entering the apartment. Please let us know in advance if you have any particular arrival requirements.",
      },
      {
        question: "What are the check-in and check-out times?",
        answer:
          "Check-in and check-out times will be provided when your booking is confirmed. If you expect to arrive at a particular time or would like to request an adjustment, please ask before booking. Any alternatives depend on the property's arrangements and availability.",
      },
      {
        question: "Is parking available?",
        answer:
          "Free parking is mentioned in the apartment information, subject to availability and confirmation. If you're travelling by car, please check with us before booking so we can clarify the parking options for your stay.",
      },
      {
        question: "When is the swimming pool open?",
        answer:
          "The pool is seasonal. The provisional dates given are 1 June to 30 September, but actual opening dates and conditions of use must be confirmed. If using the pool matters to your trip, please ask about your intended dates.",
      },
      {
        question: "What rooms and amenities does Casa Rocío offer?",
        answer:
          "The apartment accommodates up to four guests, with one double bedroom, a second bedroom with two single beds, a living and dining area, a bathroom and a private terrace. Listed amenities include an equipped kitchen, Wi-Fi, air conditioning in the living room and a washing machine. You'll find further details elsewhere on this page.",
      },
      {
        question: "Can we stay with young children?",
        answer:
          "Casa Rocío lists family equipment such as a high chair and bed guard. A travel cot is available on request, subject to confirmation. Please mention what you need before booking so its availability can be checked for your dates.",
      },
      {
        question: "Can I enquire about a longer stay?",
        answer:
          "Yes. Tell us your approximate dates, the number of guests and any specific requirements. We'll explain the availability and conditions for that period. Making an enquiry doesn't commit you to a booking.",
      },
      {
        question: "Can I ask a question without choosing dates?",
        answer:
          "Yes. On the Availability page, choose the general enquiry option to send a message without selecting dates. It's a useful way to clarify access arrangements, amenities or anything else before planning your stay.",
      },
    ],
  },
  fr: {
    eyebrow: "04 — INFORMATIONS UTILES",
    titleLead: "Avant votre arrivée,",
    titleAccent: "nous sommes là pour vous.",
    introduction:
      "Préparez votre séjour en toute sérénité. Vous trouverez ici les réponses aux questions fréquentes sur l'arrivée, l'appartement et la réservation.",
    helpEyebrow: "UNE AUTRE QUESTION ?",
    helpTitle: "Contactez-nous avant de réserver.",
    helpDescription:
      "Vous avez un besoin particulier ou une question sur vos dates ? Écrivez-nous : nous vous communiquerons les informations disponibles avant la confirmation du séjour.",
    helpCta: "Poser une question",
    listEyebrow: "QUESTIONS FRÉQUENTES",
    listIntro: "Les informations pratiques pour organiser votre séjour",
    availabilityCta: "Voir les disponibilités",
    faqs: [
      {
        question: "Comment se déroule l'arrivée dans l'appartement ?",
        answer:
          "Une arrivée autonome par serrure connectée est prévue. Après confirmation de votre séjour, l'hôte vous transmettra les indications nécessaires pour rejoindre l'immeuble et accéder à l'appartement. Signalez à l'avance toute contrainte particulière liée à votre arrivée.",
      },
      {
        question: "Quels sont les horaires d'arrivée et de départ ?",
        answer:
          "Les horaires vous seront communiqués lors de la confirmation de la réservation. Si vous prévoyez d'arriver à une heure particulière ou souhaitez demander un aménagement, renseignez-vous avant de réserver. Les possibilités dépendront de l'organisation et de la disponibilité du logement.",
      },
      {
        question: "Y a-t-il un parking ?",
        answer:
          "Un stationnement gratuit est mentionné dans les informations de l'appartement, sous réserve de disponibilité et de confirmation. Si vous voyagez en voiture, contactez-nous avant la réservation pour connaître les possibilités pour votre séjour.",
      },
      {
        question: "Quand la piscine est-elle ouverte ?",
        answer:
          "La piscine est saisonnière. La période indicative va du 1er juin au 30 septembre, mais les dates effectives d'ouverture et les conditions d'utilisation doivent être confirmées. N'hésitez pas à nous interroger pour vos dates.",
      },
      {
        question: "Quels espaces et équipements sont disponibles ?",
        answer:
          "L'appartement peut accueillir jusqu'à quatre personnes. Il comprend une chambre avec lit double, une seconde avec deux lits simples, un salon-salle à manger, une salle de bains et une terrasse privée. Les équipements annoncés comprennent une cuisine équipée, le Wi-Fi, la climatisation dans le salon et un lave-linge. Les détails figurent sur cette page.",
      },
      {
        question: "Peut-on séjourner avec de jeunes enfants ?",
        answer:
          "Casa Rocío indique disposer d'une chaise haute et d'une barrière de lit. Un lit parapluie peut être demandé, sous réserve de confirmation. Précisez vos besoins avant de réserver afin de vérifier sa disponibilité pour vos dates.",
      },
      {
        question: "Puis-je me renseigner sur un séjour prolongé ?",
        answer:
          "Oui. Indiquez vos dates approximatives, le nombre de personnes et vos besoins éventuels. Nous vous informerons des disponibilités et des conditions correspondant à la période envisagée, sans engagement de réservation.",
      },
      {
        question: "Puis-je poser une question sans choisir de dates ?",
        answer:
          "Oui. Sur la page Disponibilités, choisissez l'option de demande générale pour nous écrire sans sélectionner de dates. Vous pourrez ainsi éclaircir les modalités d'accès, les services ou d'autres détails avant d'organiser votre séjour.",
      },
    ],
  },
  de: {
    eyebrow: "04 — WISSENSWERTES",
    titleLead: "Vor deiner Anreise",
    titleAccent: "helfen wir dir gern.",
    introduction:
      "Damit du deinen Aufenthalt entspannt planen kannst, findest du hier Antworten auf häufige Fragen zur Anreise, zum Apartment und zur Buchung.",
    helpEyebrow: "NOCH FRAGEN?",
    helpTitle: "Frag uns vor der Buchung.",
    helpDescription:
      "Du hast besondere Wünsche oder Fragen zu deinem Reisezeitraum? Schreib uns. Wir geben dir die verfügbaren Informationen, bevor du deinen Aufenthalt bestätigst.",
    helpCta: "Anfrage senden",
    listEyebrow: "HÄUFIGE FRAGEN",
    listIntro: "Praktische Hinweise für deinen Aufenthalt",
    availabilityCta: "Verfügbarkeit prüfen",
    faqs: [
      {
        question: "Wie funktioniert die Anreise zum Apartment?",
        answer:
          "Ein eigenständiger Check-in über ein intelligentes Türschloss ist vorgesehen. Nach Bestätigung des Aufenthalts erhältst du vom Gastgeber die Wegbeschreibung und die Informationen für den Zugang zum Gebäude und Apartment. Besondere Anforderungen an die Anreise kannst du vorab mitteilen.",
      },
      {
        question: "Wann sind Check-in und Check-out möglich?",
        answer:
          "Die genauen Zeiten werden bei Bestätigung der Buchung mitgeteilt. Wenn du zu einer bestimmten Uhrzeit anreisen möchtest oder eine Anpassung benötigst, frag bitte vor der Buchung nach. Ob Alternativen möglich sind, hängt von der Organisation und Verfügbarkeit ab.",
      },
      {
        question: "Gibt es Parkmöglichkeiten?",
        answer:
          "In den Angaben zum Apartment wird kostenloses Parken erwähnt, allerdings nur nach Verfügbarkeit und Bestätigung. Wenn du mit dem Auto anreist, kläre bitte vor der Buchung, welche Parkmöglichkeiten für deinen Aufenthalt bestehen.",
      },
      {
        question: "Wann ist der Pool geöffnet?",
        answer:
          "Der Pool wird saisonal betrieben. Als vorläufiger Zeitraum wird der 1. Juni bis 30. September genannt. Die tatsächlichen Öffnungszeiten und Nutzungsbedingungen müssen jedoch bestätigt werden. Frag am besten für deine Reisedaten nach.",
      },
      {
        question: "Welche Räume und Ausstattung bietet Casa Rocío?",
        answer:
          "Das Apartment ist für bis zu vier Gäste ausgelegt. Es verfügt über ein Schlafzimmer mit Doppelbett, ein weiteres mit zwei Einzelbetten, einen Wohn- und Essbereich, ein Bad und eine private Terrasse. Zur beschriebenen Ausstattung gehören eine Küche mit Geräten, WLAN, Klimatisierung im Wohnbereich und eine Waschmaschine. Weitere Details findest du auf dieser Seite.",
      },
      {
        question: "Ist das Apartment für Familien mit Kleinkindern geeignet?",
        answer:
          "Zur beschriebenen Familienausstattung gehören ein Hochstuhl und ein Bettgitter. Ein Reisebett kann auf Anfrage bereitgestellt werden, sofern die Verfügbarkeit bestätigt wird. Bitte teile deinen Bedarf vor der Buchung mit.",
      },
      {
        question: "Kann ich einen längeren Aufenthalt anfragen?",
        answer:
          "Ja. Nenne uns deinen ungefähren Reisezeitraum, die Anzahl der Gäste und besondere Wünsche. Wir informieren dich über die Verfügbarkeit und die Bedingungen für den gewünschten Zeitraum. Eine Anfrage ist unverbindlich.",
      },
      {
        question: "Kann ich auch ohne feste Reisedaten eine Frage stellen?",
        answer:
          "Ja. Auf der Verfügbarkeitsseite kannst du eine allgemeine Anfrage senden, ohne Daten auszuwählen. So lassen sich Fragen zum Zugang, zur Ausstattung oder zur Organisation deiner Reise vorab klären.",
      },
    ],
  },
  it: {
    eyebrow: "04 — INFORMAZIONI UTILI",
    titleLead: "Prima di arrivare,",
    titleAccent: "siamo qui per aiutarti.",
    introduction:
      "Vogliamo aiutarti a organizzare il soggiorno con serenità. Qui trovi le risposte alle domande più frequenti sull'arrivo, sull'appartamento e sulla prenotazione.",
    helpEyebrow: "HAI ALTRE DOMANDE?",
    helpTitle: "Scrivici prima di prenotare.",
    helpDescription:
      "Se hai esigenze particolari o dubbi sulle date, contattaci. Ti forniremo le informazioni disponibili prima della conferma del soggiorno.",
    helpCta: "Invia una richiesta",
    listEyebrow: "DOMANDE FREQUENTI",
    listIntro: "Informazioni pratiche per organizzare il soggiorno",
    availabilityCta: "Verifica disponibilità",
    faqs: [
      {
        question: "Come si effettua l'accesso all'appartamento?",
        answer:
          "È previsto un accesso autonomo tramite serratura intelligente. Dopo la conferma del soggiorno, il proprietario fornirà le indicazioni per raggiungere l'edificio ed entrare nell'appartamento. Comunica in anticipo eventuali esigenze particolari relative all'arrivo.",
      },
      {
        question: "Quali sono gli orari di check-in e check-out?",
        answer:
          "Gli orari verranno comunicati alla conferma della prenotazione. Se prevedi di arrivare a un'ora specifica o desideri chiedere una modifica, informati prima di prenotare. Eventuali alternative dipendono dall'organizzazione e dalla disponibilità della struttura.",
      },
      {
        question: "È disponibile un parcheggio?",
        answer:
          "Le informazioni sull'appartamento indicano un parcheggio gratuito, soggetto a disponibilità e conferma. Se viaggi in auto, contattaci prima di prenotare per sapere quali opzioni saranno disponibili durante il soggiorno.",
      },
      {
        question: "Quando è aperta la piscina?",
        answer:
          "La piscina è stagionale. Il periodo indicativo va dal 1° giugno al 30 settembre, ma le date effettive di apertura e le condizioni d'uso devono essere confermate. Se per te è importante, chiedici informazioni per le tue date.",
      },
      {
        question: "Quali ambienti e servizi offre Casa Rocío?",
        answer:
          "L'appartamento ospita fino a quattro persone. Comprende una camera matrimoniale, una seconda camera con due letti singoli, soggiorno con zona pranzo, bagno e terrazza privata. Tra i servizi descritti figurano cucina attrezzata, Wi-Fi, climatizzazione nel soggiorno e lavatrice. Trovi maggiori dettagli in questa pagina.",
      },
      {
        question: "Possiamo soggiornare con bambini piccoli?",
        answer:
          "Casa Rocío indica la presenza di seggiolone e sponda per il letto. Un lettino da viaggio è disponibile su richiesta, previa conferma. Segnala le tue esigenze prima di prenotare per verificarne la disponibilità.",
      },
      {
        question: "Posso chiedere informazioni per soggiorni lunghi?",
        answer:
          "Sì. Indicaci le date approssimative, il numero degli ospiti e le eventuali esigenze particolari. Ti comunicheremo la disponibilità e le condizioni applicabili, senza alcun impegno a prenotare.",
      },
      {
        question: "Posso fare una domanda senza selezionare le date?",
        answer:
          "Sì. Nella pagina Disponibilità puoi utilizzare l'opzione per una richiesta generica, senza selezionare le date. È utile per chiarire in anticipo dubbi sull'accesso, sui servizi o sull'organizzazione del soggiorno.",
      },
    ],
  },
  pt: {
    eyebrow: "04 — INFORMAÇÕES ÚTEIS",
    titleLead: "Antes de chegar,",
    titleAccent: "estamos aqui para ajudar.",
    introduction:
      "Queremos que planeie a sua estadia com tranquilidade. Aqui encontra respostas às perguntas mais frequentes sobre a chegada, o apartamento e a reserva.",
    helpEyebrow: "TEM MAIS ALGUMA DÚVIDA?",
    helpTitle: "Fale connosco antes de reservar.",
    helpDescription:
      "Se tiver alguma necessidade específica ou dúvidas sobre as suas datas, escreva-nos. Partilharemos as informações disponíveis antes de confirmar a estadia.",
    helpCta: "Fazer uma pergunta",
    listEyebrow: "PERGUNTAS FREQUENTES",
    listIntro: "Informações práticas para organizar a estadia",
    availabilityCta: "Consultar disponibilidade",
    faqs: [
      {
        question: "Como é feita a entrada no apartamento?",
        answer:
          "Está prevista uma entrada autónoma através de fechadura inteligente. Depois de confirmada a estadia, o anfitrião enviará as indicações para chegar ao edifício e entrar no apartamento. Se tiver necessidades especiais relacionadas com a chegada, informe-nos antecipadamente.",
      },
      {
        question: "Quais são os horários de entrada e saída?",
        answer:
          "Os horários serão comunicados quando a reserva for confirmada. Se pretende chegar a uma hora específica ou solicitar um ajuste, pergunte antes de reservar. As alternativas dependerão da organização e disponibilidade do alojamento.",
      },
      {
        question: "Há estacionamento disponível?",
        answer:
          "A informação do apartamento menciona estacionamento gratuito, sujeito a disponibilidade e confirmação. Se vai viajar de carro, consulte-nos antes de reservar para saber quais as opções para a sua estadia.",
      },
      {
        question: "Quando está aberta a piscina?",
        answer:
          "A piscina é sazonal. O período indicativo é de 1 de junho a 30 de setembro, mas as datas efetivas de abertura e as condições de utilização devem ser confirmadas. Se pretende utilizá-la, pergunte-nos pelas suas datas.",
      },
      {
        question: "Que espaços e comodidades oferece a Casa Rocío?",
        answer:
          "O apartamento acomoda até quatro hóspedes e tem um quarto com cama de casal, outro com duas camas individuais, sala de estar e jantar, casa de banho e terraço privado. As comodidades descritas incluem cozinha equipada, Wi-Fi, climatização na sala e máquina de lavar roupa. Consulte os detalhes nesta página.",
      },
      {
        question: "Podemos ficar com crianças pequenas?",
        answer:
          "A Casa Rocío indica dispor de cadeira de refeição e grade de proteção para a cama. Uma cama de viagem pode ser pedida, sujeita a confirmação. Indique as suas necessidades antes de reservar para verificar a disponibilidade.",
      },
      {
        question: "Posso consultar uma estadia mais longa?",
        answer:
          "Sim. Indique as datas aproximadas, o número de hóspedes e eventuais necessidades. Informaremos sobre a disponibilidade e as condições aplicáveis a esse período, sem compromisso de reserva.",
      },
      {
        question: "Posso fazer perguntas sem escolher datas?",
        answer:
          "Sim. Na página de Disponibilidade pode enviar um pedido geral sem selecionar datas. É útil para esclarecer questões sobre o acesso, as comodidades ou a organização da estadia.",
      },
    ],
  },
  nl: {
    eyebrow: "04 — PRAKTISCHE INFORMATIE",
    titleLead: "Voordat je komt,",
    titleAccent: "helpen we je graag.",
    introduction:
      "We helpen je graag om je verblijf goed voor te bereiden. Hier vind je antwoorden op veelgestelde vragen over aankomst, het appartement en reserveren.",
    helpEyebrow: "HEB JE NOG EEN VRAAG?",
    helpTitle: "Stel je vraag vóór het boeken.",
    helpDescription:
      "Heb je specifieke wensen of vragen over je reisdata? Stuur ons een bericht. We delen de beschikbare informatie voordat je je verblijf bevestigt.",
    helpCta: "Stel een vraag",
    listEyebrow: "VEELGESTELDE VRAGEN",
    listIntro: "Praktische informatie om je bezoek te plannen",
    availabilityCta: "Beschikbaarheid bekijken",
    faqs: [
      {
        question: "Hoe werkt het inchecken bij het appartement?",
        answer:
          "Zelfstandig inchecken via een slim deurslot is voorzien. Zodra je verblijf is bevestigd, ontvang je van de verhuurder de route naar het gebouw en instructies om het appartement binnen te gaan. Laat bijzondere wensen rondom je aankomst vooraf weten.",
      },
      {
        question: "Wat zijn de in- en uitchecktijden?",
        answer:
          "De tijden worden bij de bevestiging van je reservering doorgegeven. Kom je op een bepaald tijdstip aan of wil je een aanpassing aanvragen? Vraag dit dan vóór het boeken. Eventuele mogelijkheden hangen af van de planning en beschikbaarheid.",
      },
      {
        question: "Is er parkeergelegenheid?",
        answer:
          "In de informatie over het appartement wordt gratis parkeren genoemd, onder voorbehoud van beschikbaarheid en bevestiging. Reis je met de auto? Informeer dan vóór het boeken naar de mogelijkheden tijdens jouw verblijf.",
      },
      {
        question: "Wanneer is het zwembad geopend?",
        answer:
          "Het zwembad is seizoensgebonden. Als voorlopige periode wordt 1 juni tot en met 30 september genoemd, maar de werkelijke openingsdata en gebruiksvoorwaarden moeten worden bevestigd. Vraag ons naar de situatie voor jouw reisdata.",
      },
      {
        question: "Welke ruimtes en voorzieningen heeft Casa Rocío?",
        answer:
          "Het appartement is geschikt voor maximaal vier gasten en heeft een slaapkamer met tweepersoonsbed, een tweede slaapkamer met twee eenpersoonsbedden, een woon- en eetkamer, badkamer en privéterras. Vermelde voorzieningen zijn onder meer een uitgeruste keuken, wifi, airconditioning in de woonkamer en een wasmachine. Meer informatie vind je op deze pagina.",
      },
      {
        question: "Kunnen we met jonge kinderen verblijven?",
        answer:
          "Casa Rocío vermeldt een kinderstoel en bedhekje. Een reisbedje is op aanvraag beschikbaar, onder voorbehoud van bevestiging. Geef vóór het boeken aan wat je nodig hebt, zodat we de beschikbaarheid kunnen nagaan.",
      },
      {
        question: "Kan ik informeren naar een langer verblijf?",
        answer:
          "Ja. Laat ons je geschatte reisdata, het aantal gasten en eventuele speciale wensen weten. We informeren je over de beschikbaarheid en voorwaarden voor die periode. Een aanvraag is geheel vrijblijvend.",
      },
      {
        question: "Kan ik een vraag stellen zonder data te kiezen?",
        answer:
          "Ja. Op de pagina Beschikbaarheid kun je een algemene vraag sturen zonder reisdata te selecteren. Zo kun je zaken rondom toegang, voorzieningen of andere details vooraf bespreken.",
      },
    ],
  },
  pl: {
    eyebrow: "04 — PRZYDATNE INFORMACJE",
    titleLead: "Przed przyjazdem",
    titleAccent: "chętnie Ci pomożemy.",
    introduction:
      "Chcemy, aby przygotowanie pobytu przebiegło spokojnie i bez niespodzianek. Tutaj znajdziesz odpowiedzi na najczęstsze pytania dotyczące przyjazdu, apartamentu i rezerwacji.",
    helpEyebrow: "MASZ JESZCZE PYTANIA?",
    helpTitle: "Zapytaj nas przed rezerwacją.",
    helpDescription:
      "Masz szczególne potrzeby lub pytania dotyczące terminu pobytu? Napisz do nas. Przekażemy Ci dostępne informacje, zanim potwierdzisz rezerwację.",
    helpCta: "Wyślij zapytanie",
    listEyebrow: "NAJCZĘŚCIEJ ZADAWANE PYTANIA",
    listIntro: "Praktyczne informacje, które pomogą Ci zaplanować pobyt",
    availabilityCta: "Sprawdź dostępność",
    faqs: [
      {
        question: "Jak wygląda zameldowanie w apartamencie?",
        answer:
          "Planowane jest samodzielne zameldowanie za pomocą inteligentnego zamka. Po potwierdzeniu pobytu gospodarz przekaże wskazówki dojazdu do budynku oraz instrukcje wejścia do apartamentu. Jeśli masz szczególne potrzeby związane z przyjazdem, poinformuj nas o nich wcześniej.",
      },
      {
        question: "W jakich godzinach można się zameldować i wymeldować?",
        answer:
          "Godziny zameldowania i wymeldowania zostaną podane przy potwierdzeniu rezerwacji. Jeśli planujesz przyjazd o konkretnej porze lub potrzebujesz zmiany godzin, zapytaj o taką możliwość przed rezerwacją. Zależy ona od organizacji pracy i dostępności apartamentu.",
      },
      {
        question: "Czy dostępny jest parking?",
        answer:
          "W opisie apartamentu wspomniano o bezpłatnym parkingu, jednak jego dostępność wymaga potwierdzenia. Jeśli podróżujesz samochodem, skontaktuj się z nami przed rezerwacją, aby ustalić możliwości parkowania podczas Twojego pobytu.",
      },
      {
        question: "Kiedy można korzystać z basenu?",
        answer:
          "Basen jest sezonowy. Orientacyjny okres otwarcia trwa od 1 czerwca do 30 września, ale dokładne daty i zasady korzystania wymagają potwierdzenia. Jeśli zależy Ci na basenie, zapytaj nas o dostępność w wybranym terminie.",
      },
      {
        question: "Jakie pomieszczenia i udogodnienia oferuje Casa Rocío?",
        answer:
          "Apartament jest przeznaczony dla maksymalnie czterech gości. Ma sypialnię z łóżkiem dwuosobowym, drugą sypialnię z dwoma łóżkami pojedynczymi, salon z jadalnią, łazienkę i prywatny taras. Wśród opisanych udogodnień są wyposażona kuchnia, Wi-Fi, klimatyzacja w salonie i pralka. Szczegóły znajdziesz na tej stronie.",
      },
      {
        question: "Czy możemy przyjechać z małymi dziećmi?",
        answer:
          "W wyposażeniu rodzinnym Casa Rocío wymieniono krzesełko do karmienia i barierkę ochronną do łóżka. Łóżeczko turystyczne można zamówić na życzenie, po potwierdzeniu dostępności. Zgłoś swoje potrzeby przed rezerwacją, abyśmy mogli sprawdzić wyposażenie na wybrany termin.",
      },
      {
        question: "Czy można zapytać o dłuższy pobyt?",
        answer:
          "Tak. Podaj orientacyjne daty, liczbę gości i ewentualne szczególne potrzeby. Poinformujemy Cię o dostępności i warunkach dla wybranego okresu. Samo zapytanie nie zobowiązuje do dokonania rezerwacji.",
      },
      {
        question: "Czy mogę wysłać pytanie bez wybierania dat?",
        answer:
          "Tak. Na stronie Dostępność wybierz opcję ogólnego zapytania, aby wysłać wiadomość bez wskazywania konkretnych dat. Możesz w ten sposób zapytać o dostęp do apartamentu, udogodnienia lub inne szczegóły przed zaplanowaniem pobytu.",
      },
    ],
  },
} as const satisfies Record<
  RequiredLocale,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    introduction: string;
    helpEyebrow: string;
    helpTitle: string;
    helpDescription: string;
    helpCta: string;
    listEyebrow: string;
    listIntro: string;
    availabilityCta: string;
    faqs: ReadonlyArray<{ question: string; answer: string }>;
  }
>;

type SupportedLocale = keyof typeof translations;

type ApartmentUsefulInfoProps = {
  /** Ruta opcional de la página de disponibilidad. */
  availabilityHref?: string;
  /** Ruta opcional para consultas. */
  enquiryHref?: string;
};

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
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

function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={`transition-transform duration-300 motion-reduce:transition-none ${
        open ? "rotate-45" : "rotate-0"
      }`}
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export default function ApartmentUsefulInfo({
  availabilityHref,
  enquiryHref,
}: ApartmentUsefulInfoProps) {
  const currentLocale = useLocale();
  const requestedLanguage = currentLocale.split("-")[0];
  const language: SupportedLocale =
    requestedLanguage in translations
      ? (requestedLanguage as SupportedLocale)
      : "es";
  const t = translations[language];
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const id = useId();

  // Las rutas pueden ajustarse desde la página si son diferentes en tu proyecto.
  const availabilityUrl =
    availabilityHref ?? `/${currentLocale}/disponibilidad`;
  const enquiryUrl =
    enquiryHref ?? `/${currentLocale}/disponibilidad#formulario-disponibilidad`;

  return (
    <section
      id="informacion-util"
      aria-labelledby="apartment-useful-info-title"
      className="relative isolate bg-[#F7F4EE] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-400 grid-cols-1 items-start gap-14 px-6 sm:px-9 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-18 lg:px-15 xl:gap-24 xl:px-20">
        {/* PRESENTACIÓN Y ENLACE DE AYUDA */}
        <div className="lg:sticky lg:top-24">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-9 bg-[#B77B61]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#AD7659]">
              {t.eyebrow}
            </p>
          </div>

          <h2
            id="apartment-useful-info-title"
            className="mt-7 max-w-160 font-serif text-[clamp(3.1rem,5vw,5.5rem)] leading-[1.06] font-normal tracking-[-0.045em] text-[#253B33]"
          >
            <span className="block">{t.titleLead}</span>
            <em className="mt-1 block font-normal text-[#B77B61]">
              {t.titleAccent}
            </em>
          </h2>

          <p className="mt-7 max-w-125 text-base leading-8 text-[#61706B] sm:text-lg">
            {t.introduction}
          </p>

          <div className="mt-10 max-w-125 border-l-2 border-[#B77B61] bg-[#EFE7DA] px-6 py-7 sm:px-8 sm:py-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-[#A46C51]">
              {t.helpEyebrow}
            </p>
            <h3 className="mt-3 font-serif text-[clamp(1.55rem,2.3vw,2rem)] leading-tight text-[#253B33]">
              {t.helpTitle}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#61706B] sm:text-[15px]">
              {t.helpDescription}
            </p>
            <Link
              href={enquiryUrl}
              className="group mt-6 inline-flex min-h-11 items-center gap-3 border-b border-[#B77B61] text-[13px] font-semibold text-[#29443B] transition-colors duration-200 hover:border-[#29443B] hover:text-[#A46C51] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
            >
              {t.helpCta}
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                <ArrowUpRight />
              </span>
            </Link>
          </div>
        </div>

        {/* PREGUNTAS FRECUENTES */}
        <div className="min-w-0">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-[#A46C51]">
                {t.listEyebrow}
              </p>
              <p className="mt-2 text-sm text-[#61706B] sm:text-base">
                {t.listIntro}
              </p>
            </div>
            <span
              className="font-serif text-3xl italic text-[#B77B61]"
              aria-hidden="true"
            >
              08
            </span>
          </div>

          <div className="border-t border-[#D8D0C4]">
            {t.faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const answerId = `${id}-answer-${index}`;
              const buttonId = `${id}-question-${index}`;

              return (
                <div
                  key={index}
                  className={`border-b border-[#D8D0C4] transition-colors duration-200 ${
                    isOpen ? "bg-white/35" : "hover:bg-white/25"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group flex w-full items-start gap-4 px-1 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77B61] sm:gap-5 sm:py-7"
                    >
                      <span
                        className="mt-0.5 shrink-0 font-serif text-lg italic text-[#B77B61]"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1 text-[16px] leading-7 font-semibold text-[#253B33] sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                          isOpen
                            ? "border-[#29443B] bg-[#29443B] text-white"
                            : "border-[#CFC5B8] text-[#29443B] group-hover:border-[#29443B]"
                        }`}
                      >
                        <PlusIcon open={isOpen} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="pb-7 pl-10 pr-12 text-[15px] leading-[1.85] text-[#61706B] sm:pl-12 sm:pr-16 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex justify-start sm:justify-end">
            <Link
              href={availabilityUrl}
              className="group inline-flex min-h-12 items-center gap-4 bg-[#29443B] px-6 py-3.5 text-sm font-medium text-[#FAF7F0] transition-colors duration-200 hover:bg-[#38584C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77B61]"
            >
              {t.availabilityCta}
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                <ArrowUpRight />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
