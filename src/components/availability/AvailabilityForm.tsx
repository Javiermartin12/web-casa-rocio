"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useLocale } from "next-intl";
import type { AvailabilityDateSelection } from "./AvailabilityCalendar";
import TurnstileVerification from "./TurnstileVerification";

/**
 * CASA ROCÍO — FORMULARIO DE CONSULTA Y ENVÍO
 *
 * Recibe las fechas del calendario mediante `selection`.
 * Antes de mostrar el resumen de una estancia, vuelve a consultar la API.
 * Una consulta general no requiere fechas ni disponibilidad iCal.
 *
 * Envía a /api/consultas después de verificar los datos y el antispam.
 * No formaliza reservas ni bloquea fechas. Requiere configuración privada
 * y una política de privacidad publicada antes de activar el envío.
 */

type Locale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";
type EnquiryKind = "stay" | "general";

type FormValues = {
  kind: EnquiryKind;
  guests: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
};

type Review = {
  kind: EnquiryKind;
  guests: number | null;
  checkIn: string | null;
  checkOut: string | null;
  fullName: string;
  email: string;
  phone: string;
  message: string;
};

export type AvailabilityFormProps = {
  selection: AvailabilityDateSelection;
  selectionRevision?: number;
  className?: string;
  /** URL real de la política de privacidad ya publicada. Sin ella no se envía. */
  privacyPolicyHref?: string;
};

const intlLocales: Record<Locale, string> = {
  es: "es-ES",
  en: "en-GB",
  fr: "fr-FR",
  de: "de-DE",
  it: "it-IT",
  pt: "pt-PT",
  nl: "nl-NL",
  pl: "pl-PL",
};

type FormCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  kindLabel: string;
  stay: string;
  general: string;
  provisional: string;
  chosenDates: string;
  arrival: string;
  departure: string;
  pendingDate: string;
  selectDates: string;
  guests: string;
  guestsPlaceholder: string;
  guest: string;
  guestsPlural: string;
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  message: string;
  messagePlaceholderStay: string;
  messagePlaceholderGeneral: string;
  preview: string;
  checking: string;
  change: string;
  reviewTitle: string;
  reviewIntro: string;
  nights: string;
  oneNight: string;
  noMessage: string;
  incompleteDates: string;
  invalidDates: string;
  notAvailable: string;
  booked: string;
  emptyMessage: string;
  reviewDisclaimer: string;
  belowForm: string;
  consent: string;
  privacyLink: string;
  privacyPending: string;
  turnstilePending: string;
  verify: string;
  send: string;
  sending: string;
  sentTitle: string;
  sentText: string;
  reference: string;
  sendError: string;
  sendConfigError: string;
  sendValidationError: string;
  sendAvailabilityError: string;
  sendBookedError: string;
  sendVerificationError: string;
};

const copy = {
  es: {
    eyebrow: "TU PRÓXIMA ESCAPADA · CONSULTAS",
    title: "Solicita tu estancia.",
    intro:
      "Cuéntanos cuándo te gustaría venir. Te responderemos antes de confirmar cualquier reserva.",
    kindLabel: "¿En qué podemos ayudarte?",
    stay: "Consultar disponibilidad",
    general: "Hacer otra consulta",
    provisional:
      "Las fechas son orientativas. Una solicitud no supone una reserva confirmada.",
    chosenDates: "FECHAS SELECCIONADAS",
    arrival: "Entrada",
    departure: "Salida",
    pendingDate: "Sin seleccionar",
    selectDates: "Elegir fechas en el calendario",
    guests: "Número de huéspedes",
    guestsPlaceholder: "Seleccionar",
    guest: "huésped",
    guestsPlural: "huéspedes",
    name: "Nombre y apellidos",
    namePlaceholder: "Tu nombre completo",
    email: "Correo electrónico",
    emailPlaceholder: "tunombre@correo.com",
    phone: "Teléfono (opcional)",
    phonePlaceholder: "Tu número de contacto",
    message: "Mensaje",
    messagePlaceholderStay: "¿Hay algo que debamos saber? (opcional)",
    messagePlaceholderGeneral: "Cuéntanos en qué podemos ayudarte",
    preview: "Ver resumen de consulta",
    checking: "Comprobando las fechas…",
    change: "Editar consulta",
    reviewTitle: "Resumen de tu consulta",
    reviewIntro: "Comprueba tus datos antes de continuar.",
    nights: "noches",
    oneNight: "noche",
    noMessage: "Sin mensaje adicional",
    incompleteDates:
      "Selecciona las fechas de entrada y salida en el calendario.",
    invalidDates: "Las fechas elegidas no forman un período válido.",
    notAvailable:
      "No se pueden verificar ahora mismo esas fechas. Prueba de nuevo más tarde o utiliza «Hacer otra consulta».",
    booked:
      "Algunas noches de ese período están ocupadas. Selecciona otras fechas.",
    emptyMessage: "Escribe tu consulta antes de continuar.",
    reviewDisclaimer:
      "Este resumen aún no se ha enviado. Casa Rocío confirmará cada solicitud antes de aceptar una reserva.",
    belowForm:
      "Las solicitudes no bloquean fechas ni constituyen reservas confirmadas.",
    consent:
      "He leído la política de privacidad y comprendo cómo se tratarán mis datos para responder a mi consulta.",
    privacyLink: "Leer política de privacidad",
    privacyPending:
      "Falta publicar la política de privacidad. El envío permanecerá desactivado.",
    turnstilePending:
      "Falta configurar la verificación antispam. El envío permanecerá desactivado.",
    verify: "Verificación de seguridad",
    send: "Enviar consulta",
    sending: "Enviando consulta…",
    sentTitle: "Consulta enviada",
    sentText:
      "Hemos recibido tu consulta. Casa Rocío tendrá que confirmar cualquier estancia antes de realizar una reserva.",
    reference: "Referencia",
    sendError:
      "No se ha podido enviar la consulta. Comprueba la conexión e inténtalo de nuevo.",
    sendConfigError: "El envío de consultas todavía no está configurado.",
    sendValidationError:
      "Revisa los datos de la consulta y vuelve a intentarlo.",
    sendAvailabilityError:
      "No podemos confirmar estas fechas ahora mismo. Inténtalo más tarde.",
    sendBookedError:
      "Las fechas elegidas ya no están libres. Selecciona otras fechas.",
    sendVerificationError:
      "No se ha podido verificar la solicitud. Repite la verificación de seguridad.",
  },
  en: {
    eyebrow: "YOUR NEXT GETAWAY · ENQUIRIES",
    title: "Enquire about your stay.",
    intro:
      "Tell us when you'd like to visit. We'll reply before any booking is confirmed.",
    kindLabel: "How can we help?",
    stay: "Check availability",
    general: "Ask another question",
    provisional: "Dates are indicative. An enquiry is not a confirmed booking.",
    chosenDates: "SELECTED DATES",
    arrival: "Check-in",
    departure: "Check-out",
    pendingDate: "Not selected",
    selectDates: "Choose dates in the calendar",
    guests: "Number of guests",
    guestsPlaceholder: "Select",
    guest: "guest",
    guestsPlural: "guests",
    name: "Full name",
    namePlaceholder: "Your full name",
    email: "Email address",
    emailPlaceholder: "you@example.com",
    phone: "Phone (optional)",
    phonePlaceholder: "Your contact number",
    message: "Message",
    messagePlaceholderStay: "Anything else we should know? (optional)",
    messagePlaceholderGeneral: "Tell us how we can help",
    preview: "Review enquiry",
    checking: "Checking dates…",
    change: "Edit enquiry",
    reviewTitle: "Your enquiry summary",
    reviewIntro: "Please check the details before proceeding.",
    nights: "nights",
    oneNight: "night",
    noMessage: "No additional message",
    incompleteDates:
      "Select your check-in and check-out dates in the calendar.",
    invalidDates: "The selected dates do not form a valid stay.",
    notAvailable:
      "We can't verify these dates right now. Try again later or choose a general enquiry.",
    booked: "Some nights in that period are booked. Please choose other dates.",
    emptyMessage: "Write your message before continuing.",
    reviewDisclaimer:
      "This enquiry has not been sent yet. Casa Rocío must confirm availability before any booking is made.",
    belowForm: "Enquiries do not block dates or constitute confirmed bookings.",
    consent:
      "I have read the privacy policy and understand how my data will be used to respond to my enquiry.",
    privacyLink: "Read the privacy policy",
    privacyPending:
      "The privacy policy has not been published yet. Sending remains disabled.",
    turnstilePending:
      "Spam protection has not been configured yet. Sending remains disabled.",
    verify: "Security verification",
    send: "Send enquiry",
    sending: "Sending enquiry…",
    sentTitle: "Enquiry sent",
    sentText:
      "Your enquiry has been received. Casa Rocío will need to confirm your stay before a booking can be made.",
    reference: "Reference",
    sendError:
      "We could not send your enquiry. Check your connection and try again.",
    sendConfigError: "Enquiry sending is not configured yet.",
    sendValidationError: "Please check your enquiry details and try again.",
    sendAvailabilityError:
      "We cannot verify these dates right now. Please try later.",
    sendBookedError:
      "These dates are no longer available. Please select others.",
    sendVerificationError:
      "Verification failed. Please complete the security check again.",
  },
  fr: {
    eyebrow: "VOTRE PROCHAIN SÉJOUR · DEMANDES",
    title: "Préparez votre séjour.",
    intro:
      "Indiquez-nous quand vous souhaitez venir. Nous vous répondrons avant toute confirmation de réservation.",
    kindLabel: "Comment pouvons-nous vous aider ?",
    stay: "Demander des disponibilités",
    general: "Poser une autre question",
    provisional:
      "Les dates sont indicatives. Une demande ne constitue pas une réservation confirmée.",
    chosenDates: "DATES CHOISIES",
    arrival: "Arrivée",
    departure: "Départ",
    pendingDate: "Non choisie",
    selectDates: "Choisir les dates dans le calendrier",
    guests: "Nombre de voyageurs",
    guestsPlaceholder: "Choisir",
    guest: "voyageur",
    guestsPlural: "voyageurs",
    name: "Nom et prénom",
    namePlaceholder: "Votre nom complet",
    email: "Adresse e-mail",
    emailPlaceholder: "vous@exemple.com",
    phone: "Téléphone (facultatif)",
    phonePlaceholder: "Votre numéro",
    message: "Message",
    messagePlaceholderStay: "Une précision utile ? (facultatif)",
    messagePlaceholderGeneral: "Expliquez-nous votre demande",
    preview: "Vérifier la demande",
    checking: "Vérification des dates…",
    change: "Modifier la demande",
    reviewTitle: "Récapitulatif de la demande",
    reviewIntro: "Vérifiez vos informations avant de continuer.",
    nights: "nuits",
    oneNight: "nuit",
    noMessage: "Aucun message complémentaire",
    incompleteDates:
      "Choisissez vos dates d'arrivée et de départ dans le calendrier.",
    invalidDates: "Les dates choisies ne constituent pas un séjour valide.",
    notAvailable:
      "Impossible de vérifier ces dates actuellement. Réessayez plus tard ou envoyez une question générale.",
    booked: "Certaines nuits sont réservées. Choisissez d'autres dates.",
    emptyMessage: "Écrivez votre demande avant de continuer.",
    reviewDisclaimer:
      "Cette demande n’a pas encore été envoyée. Casa Rocío confirmera les disponibilités avant toute réservation.",
    belowForm:
      "Une demande ne bloque aucune date et ne constitue pas une réservation confirmée.",
    consent:
      "J’ai lu la politique de confidentialité et comprends comment mes données seront utilisées pour répondre à ma demande.",
    privacyLink: "Lire la politique de confidentialité",
    privacyPending:
      "La politique de confidentialité n’est pas encore publiée. L’envoi est désactivé.",
    turnstilePending:
      "La protection antispam n’est pas configurée. L’envoi est désactivé.",
    verify: "Vérification de sécurité",
    send: "Envoyer la demande",
    sending: "Envoi en cours…",
    sentTitle: "Demande envoyée",
    sentText:
      "Votre demande a été reçue. Casa Rocío devra confirmer votre séjour avant toute réservation.",
    reference: "Référence",
    sendError:
      "Nous n’avons pas pu envoyer votre demande. Réessayez plus tard.",
    sendConfigError: "L’envoi des demandes n’est pas encore configuré.",
    sendValidationError: "Vérifiez les informations et réessayez.",
    sendAvailabilityError:
      "Impossible de vérifier ces dates actuellement. Réessayez plus tard.",
    sendBookedError:
      "Ces dates ne sont plus disponibles. Choisissez-en d’autres.",
    sendVerificationError:
      "Échec de la vérification. Recommencez le contrôle de sécurité.",
  },
  de: {
    eyebrow: "DEINE NÄCHSTE AUSZEIT · ANFRAGEN",
    title: "Aufenthalt anfragen.",
    intro:
      "Teile uns mit, wann du kommen möchtest. Wir melden uns, bevor eine Buchung bestätigt wird.",
    kindLabel: "Wie können wir helfen?",
    stay: "Verfügbarkeit anfragen",
    general: "Allgemeine Frage stellen",
    provisional:
      "Termine sind unverbindlich. Eine Anfrage ist noch keine bestätigte Buchung.",
    chosenDates: "GEWÄHLTE TERMINE",
    arrival: "Anreise",
    departure: "Abreise",
    pendingDate: "Nicht gewählt",
    selectDates: "Termine im Kalender wählen",
    guests: "Anzahl der Gäste",
    guestsPlaceholder: "Auswählen",
    guest: "Gast",
    guestsPlural: "Gäste",
    name: "Vor- und Nachname",
    namePlaceholder: "Dein vollständiger Name",
    email: "E-Mail-Adresse",
    emailPlaceholder: "name@beispiel.de",
    phone: "Telefon (optional)",
    phonePlaceholder: "Deine Telefonnummer",
    message: "Nachricht",
    messagePlaceholderStay: "Gibt es noch etwas Wichtiges? (optional)",
    messagePlaceholderGeneral: "Schreibe uns dein Anliegen",
    preview: "Anfrage prüfen",
    checking: "Termine werden geprüft…",
    change: "Anfrage bearbeiten",
    reviewTitle: "Zusammenfassung deiner Anfrage",
    reviewIntro: "Bitte prüfe die Angaben, bevor du fortfährst.",
    nights: "Nächte",
    oneNight: "Nacht",
    noMessage: "Keine zusätzliche Nachricht",
    incompleteDates: "Wähle im Kalender An- und Abreisedatum aus.",
    invalidDates: "Die gewählten Termine ergeben keinen gültigen Aufenthalt.",
    notAvailable:
      "Wir können die Termine derzeit nicht prüfen. Versuche es später oder stelle eine allgemeine Frage.",
    booked: "Einige Nächte sind belegt. Bitte wähle andere Termine.",
    emptyMessage: "Bitte gib deine Nachricht ein.",
    reviewDisclaimer:
      "Diese Anfrage wurde noch nicht versendet. Casa Rocío muss den Aufenthalt vor einer Buchung bestätigen.",
    belowForm:
      "Anfragen blockieren keine Termine und sind keine bestätigten Buchungen.",
    consent:
      "Ich habe die Datenschutzerklärung gelesen und weiß, wie meine Daten zur Beantwortung meiner Anfrage verarbeitet werden.",
    privacyLink: "Datenschutzerklärung lesen",
    privacyPending:
      "Die Datenschutzerklärung ist noch nicht veröffentlicht. Der Versand ist deaktiviert.",
    turnstilePending:
      "Der Spamschutz ist noch nicht eingerichtet. Der Versand ist deaktiviert.",
    verify: "Sicherheitsprüfung",
    send: "Anfrage senden",
    sending: "Anfrage wird gesendet…",
    sentTitle: "Anfrage versendet",
    sentText:
      "Deine Anfrage ist eingegangen. Casa Rocío muss den Aufenthalt vor einer Buchung bestätigen.",
    reference: "Referenz",
    sendError:
      "Die Anfrage konnte nicht gesendet werden. Bitte versuche es erneut.",
    sendConfigError: "Der Anfrageversand ist noch nicht eingerichtet.",
    sendValidationError:
      "Bitte überprüfe deine Angaben und versuche es erneut.",
    sendAvailabilityError:
      "Diese Termine können derzeit nicht überprüft werden. Versuche es später erneut.",
    sendBookedError: "Diese Termine sind nicht mehr frei. Wähle andere.",
    sendVerificationError:
      "Die Prüfung ist fehlgeschlagen. Bitte wiederhole die Sicherheitsprüfung.",
  },
  it: {
    eyebrow: "LA TUA PROSSIMA VACANZA · RICHIESTE",
    title: "Richiedi il tuo soggiorno.",
    intro:
      "Dicci quando vorresti arrivare. Ti risponderemo prima di confermare qualsiasi prenotazione.",
    kindLabel: "Come possiamo aiutarti?",
    stay: "Chiedere disponibilità",
    general: "Fare un'altra domanda",
    provisional:
      "Le date sono indicative. Una richiesta non è una prenotazione confermata.",
    chosenDates: "DATE SELEZIONATE",
    arrival: "Arrivo",
    departure: "Partenza",
    pendingDate: "Non selezionata",
    selectDates: "Scegli le date nel calendario",
    guests: "Numero di ospiti",
    guestsPlaceholder: "Seleziona",
    guest: "ospite",
    guestsPlural: "ospiti",
    name: "Nome e cognome",
    namePlaceholder: "Il tuo nome completo",
    email: "Indirizzo e-mail",
    emailPlaceholder: "nome@esempio.it",
    phone: "Telefono (facoltativo)",
    phonePlaceholder: "Il tuo numero",
    message: "Messaggio",
    messagePlaceholderStay: "C'è altro che dovremmo sapere? (facoltativo)",
    messagePlaceholderGeneral: "Spiegaci come possiamo aiutarti",
    preview: "Rivedi la richiesta",
    checking: "Verifica delle date…",
    change: "Modifica la richiesta",
    reviewTitle: "Riepilogo della richiesta",
    reviewIntro: "Controlla i dati prima di continuare.",
    nights: "notti",
    oneNight: "notte",
    noMessage: "Nessun messaggio aggiuntivo",
    incompleteDates: "Seleziona le date di arrivo e partenza nel calendario.",
    invalidDates: "Le date selezionate non costituiscono un soggiorno valido.",
    notAvailable:
      "Non possiamo verificare queste date ora. Riprova più tardi o invia una domanda generale.",
    booked: "Alcune notti sono occupate. Scegli altre date.",
    emptyMessage: "Scrivi il tuo messaggio prima di continuare.",
    reviewDisclaimer:
      "Questa richiesta non è ancora stata inviata. Casa Rocío dovrà confermare la disponibilità prima della prenotazione.",
    belowForm:
      "Le richieste non bloccano le date e non sono prenotazioni confermate.",
    consent:
      "Ho letto l’informativa sulla privacy e comprendo come saranno utilizzati i miei dati per rispondere alla richiesta.",
    privacyLink: "Leggi l’informativa sulla privacy",
    privacyPending:
      "L’informativa sulla privacy non è ancora pubblicata. L’invio è disattivato.",
    turnstilePending:
      "La protezione antispam non è configurata. L’invio è disattivato.",
    verify: "Verifica di sicurezza",
    send: "Invia richiesta",
    sending: "Invio in corso…",
    sentTitle: "Richiesta inviata",
    sentText:
      "Abbiamo ricevuto la richiesta. Casa Rocío dovrà confermare il soggiorno prima della prenotazione.",
    reference: "Riferimento",
    sendError:
      "Impossibile inviare la richiesta. Controlla la connessione e riprova.",
    sendConfigError: "L’invio delle richieste non è ancora configurato.",
    sendValidationError: "Controlla i dati inseriti e riprova.",
    sendAvailabilityError:
      "Non possiamo verificare queste date ora. Riprova più tardi.",
    sendBookedError: "Queste date non sono più disponibili. Scegline altre.",
    sendVerificationError:
      "Verifica non riuscita. Ripeti il controllo di sicurezza.",
  },
  pt: {
    eyebrow: "A SUA PRÓXIMA VIAGEM · PEDIDOS",
    title: "Peça a sua estadia.",
    intro:
      "Diga-nos quando gostaria de vir. Responderemos antes de confirmar qualquer reserva.",
    kindLabel: "Em que podemos ajudar?",
    stay: "Consultar disponibilidade",
    general: "Fazer outra pergunta",
    provisional:
      "As datas são indicativas. Um pedido não constitui uma reserva confirmada.",
    chosenDates: "DATAS SELECIONADAS",
    arrival: "Entrada",
    departure: "Saída",
    pendingDate: "Por escolher",
    selectDates: "Escolher datas no calendário",
    guests: "Número de hóspedes",
    guestsPlaceholder: "Selecionar",
    guest: "hóspede",
    guestsPlural: "hóspedes",
    name: "Nome completo",
    namePlaceholder: "O seu nome completo",
    email: "E-mail",
    emailPlaceholder: "nome@exemplo.pt",
    phone: "Telefone (opcional)",
    phonePlaceholder: "O seu número",
    message: "Mensagem",
    messagePlaceholderStay: "Há algo mais que devamos saber? (opcional)",
    messagePlaceholderGeneral: "Diga-nos como podemos ajudar",
    preview: "Rever pedido",
    checking: "A verificar as datas…",
    change: "Editar pedido",
    reviewTitle: "Resumo do pedido",
    reviewIntro: "Confirme os dados antes de continuar.",
    nights: "noites",
    oneNight: "noite",
    noMessage: "Sem mensagem adicional",
    incompleteDates: "Escolha as datas de entrada e saída no calendário.",
    invalidDates: "As datas escolhidas não constituem uma estadia válida.",
    notAvailable:
      "Não é possível verificar estas datas agora. Tente mais tarde ou envie uma questão geral.",
    booked: "Algumas noites estão ocupadas. Escolha outras datas.",
    emptyMessage: "Escreva a sua mensagem antes de continuar.",
    reviewDisclaimer:
      "Este pedido ainda não foi enviado. A Casa Rocío terá de confirmar a disponibilidade antes de qualquer reserva.",
    belowForm:
      "Os pedidos não bloqueiam datas nem constituem reservas confirmadas.",
    consent:
      "Li a política de privacidade e compreendo como os meus dados serão utilizados para responder ao pedido.",
    privacyLink: "Ler a política de privacidade",
    privacyPending:
      "A política de privacidade ainda não foi publicada. O envio está desativado.",
    turnstilePending:
      "A proteção antispam ainda não está configurada. O envio está desativado.",
    verify: "Verificação de segurança",
    send: "Enviar pedido",
    sending: "A enviar pedido…",
    sentTitle: "Pedido enviado",
    sentText:
      "Recebemos o seu pedido. A Casa Rocío terá de confirmar a estadia antes da reserva.",
    reference: "Referência",
    sendError:
      "Não foi possível enviar o pedido. Verifique a ligação e tente novamente.",
    sendConfigError: "O envio de pedidos ainda não está configurado.",
    sendValidationError: "Verifique os dados e tente novamente.",
    sendAvailabilityError:
      "Não podemos verificar estas datas agora. Tente mais tarde.",
    sendBookedError: "Estas datas já não estão disponíveis. Escolha outras.",
    sendVerificationError:
      "Falha na verificação. Repita a verificação de segurança.",
  },
  nl: {
    eyebrow: "JE VOLGENDE VERBLIJF · VRAGEN",
    title: "Vraag je verblijf aan.",
    intro:
      "Vertel ons wanneer je wilt komen. We reageren voordat een boeking wordt bevestigd.",
    kindLabel: "Waarmee kunnen we helpen?",
    stay: "Beschikbaarheid aanvragen",
    general: "Een andere vraag stellen",
    provisional:
      "Datums zijn indicatief. Een aanvraag is geen bevestigde boeking.",
    chosenDates: "GEKOZEN DATA",
    arrival: "Aankomst",
    departure: "Vertrek",
    pendingDate: "Niet gekozen",
    selectDates: "Datums kiezen in de kalender",
    guests: "Aantal gasten",
    guestsPlaceholder: "Selecteren",
    guest: "gast",
    guestsPlural: "gasten",
    name: "Voor- en achternaam",
    namePlaceholder: "Je volledige naam",
    email: "E-mailadres",
    emailPlaceholder: "naam@voorbeeld.nl",
    phone: "Telefoon (optioneel)",
    phonePlaceholder: "Je telefoonnummer",
    message: "Bericht",
    messagePlaceholderStay: "Nog iets dat we moeten weten? (optioneel)",
    messagePlaceholderGeneral: "Vertel ons waarmee we kunnen helpen",
    preview: "Aanvraag bekijken",
    checking: "Datums worden gecontroleerd…",
    change: "Aanvraag aanpassen",
    reviewTitle: "Overzicht van je aanvraag",
    reviewIntro: "Controleer de gegevens voordat je verdergaat.",
    nights: "nachten",
    oneNight: "nacht",
    noMessage: "Geen aanvullend bericht",
    incompleteDates: "Kies in de kalender eerst je aankomst- en vertrekdatum.",
    invalidDates: "De gekozen datums vormen geen geldige verblijfsperiode.",
    notAvailable:
      "We kunnen deze datums nu niet controleren. Probeer later opnieuw of stel een algemene vraag.",
    booked: "Sommige nachten zijn bezet. Kies andere datums.",
    emptyMessage: "Schrijf eerst je vraag.",
    reviewDisclaimer:
      "Deze aanvraag is nog niet verzonden. Casa Rocío bevestigt eerst de beschikbaarheid voordat een boeking mogelijk is.",
    belowForm:
      "Aanvragen blokkeren geen datums en zijn geen bevestigde boekingen.",
    consent:
      "Ik heb het privacybeleid gelezen en begrijp hoe mijn gegevens worden gebruikt om mijn vraag te beantwoorden.",
    privacyLink: "Privacybeleid lezen",
    privacyPending:
      "Het privacybeleid is nog niet gepubliceerd. Verzenden is uitgeschakeld.",
    turnstilePending:
      "Spambeveiliging is nog niet ingesteld. Verzenden is uitgeschakeld.",
    verify: "Beveiligingscontrole",
    send: "Aanvraag verzenden",
    sending: "Aanvraag wordt verzonden…",
    sentTitle: "Aanvraag verzonden",
    sentText:
      "Je aanvraag is ontvangen. Casa Rocío moet het verblijf eerst bevestigen voordat een boeking kan worden gemaakt.",
    reference: "Referentie",
    sendError:
      "De aanvraag kon niet worden verzonden. Controleer je verbinding en probeer opnieuw.",
    sendConfigError: "Het versturen van aanvragen is nog niet ingesteld.",
    sendValidationError: "Controleer je gegevens en probeer opnieuw.",
    sendAvailabilityError:
      "We kunnen deze datums nu niet controleren. Probeer het later opnieuw.",
    sendBookedError:
      "Deze datums zijn niet meer beschikbaar. Kies andere datums.",
    sendVerificationError:
      "Verificatie mislukt. Voer de beveiligingscontrole opnieuw uit.",
  },
  pl: {
    eyebrow: "TWÓJ KOLEJNY WYJAZD · ZAPYTANIA",
    title: "Zapytaj o pobyt.",
    intro:
      "Napisz nam, kiedy chcesz przyjechać. Odpowiemy, zanim jakakolwiek rezerwacja zostanie potwierdzona.",
    kindLabel: "W czym możemy pomóc?",
    stay: "Zapytaj o dostępność",
    general: "Zadaj inne pytanie",
    provisional:
      "Terminy są orientacyjne. Wysłanie zapytania nie oznacza potwierdzenia rezerwacji.",
    chosenDates: "WYBRANE DATY",
    arrival: "Przyjazd",
    departure: "Wyjazd",
    pendingDate: "Nie wybrano",
    selectDates: "Wybierz daty w kalendarzu",
    guests: "Liczba gości",
    guestsPlaceholder: "Wybierz",
    guest: "gość",
    guestsPlural: "goście",
    name: "Imię i nazwisko",
    namePlaceholder: "Twoje imię i nazwisko",
    email: "Adres e-mail",
    emailPlaceholder: "twoj@email.pl",
    phone: "Telefon (opcjonalnie)",
    phonePlaceholder: "Twój numer telefonu",
    message: "Wiadomość",
    messagePlaceholderStay:
      "Czy jest coś jeszcze, o czym powinniśmy wiedzieć? (opcjonalnie)",
    messagePlaceholderGeneral: "Napisz, w czym możemy pomóc",
    preview: "Sprawdź podsumowanie zapytania",
    checking: "Sprawdzamy terminy…",
    change: "Edytuj zapytanie",
    reviewTitle: "Podsumowanie zapytania",
    reviewIntro: "Sprawdź dane przed kontynuowaniem.",
    nights: "nocy",
    oneNight: "noc",
    noMessage: "Brak dodatkowej wiadomości",
    incompleteDates: "Wybierz w kalendarzu datę przyjazdu i wyjazdu.",
    invalidDates: "Wybrane daty nie tworzą prawidłowego okresu pobytu.",
    notAvailable:
      "Nie możemy teraz sprawdzić tych terminów. Spróbuj później lub wybierz ogólne zapytanie.",
    booked: "Niektóre noce w tym terminie są już zajęte. Wybierz inne daty.",
    emptyMessage: "Napisz wiadomość przed kontynuowaniem.",
    reviewDisclaimer:
      "To zapytanie nie zostało jeszcze wysłane. Casa Rocío potwierdzi dostępność przed przyjęciem rezerwacji.",
    belowForm:
      "Zapytania nie blokują terminów ani nie stanowią potwierdzonych rezerwacji.",
    consent:
      "Zapoznałem(-am) się z polityką prywatności i rozumiem, w jaki sposób moje dane zostaną wykorzystane do udzielenia odpowiedzi.",
    privacyLink: "Przeczytaj politykę prywatności",
    privacyPending:
      "Polityka prywatności nie została jeszcze opublikowana. Wysyłanie zapytań pozostaje wyłączone.",
    turnstilePending:
      "Weryfikacja antyspamowa nie została jeszcze skonfigurowana. Wysyłanie zapytań pozostaje wyłączone.",
    verify: "Weryfikacja bezpieczeństwa",
    send: "Wyślij zapytanie",
    sending: "Wysyłanie zapytania…",
    sentTitle: "Zapytanie wysłane",
    sentText:
      "Otrzymaliśmy Twoje zapytanie. Casa Rocío musi potwierdzić dostępność przed dokonaniem rezerwacji.",
    reference: "Numer referencyjny",
    sendError:
      "Nie udało się wysłać zapytania. Sprawdź połączenie i spróbuj ponownie.",
    sendConfigError: "Wysyłanie zapytań nie zostało jeszcze skonfigurowane.",
    sendValidationError: "Sprawdź dane zapytania i spróbuj ponownie.",
    sendAvailabilityError:
      "Nie możemy teraz sprawdzić wybranych terminów. Spróbuj później.",
    sendBookedError: "Wybrane terminy nie są już dostępne. Wybierz inne daty.",
    sendVerificationError:
      "Weryfikacja nie powiodła się. Wykonaj ponownie kontrolę bezpieczeństwa.",
  },
} satisfies Record<Locale, FormCopy>;

function readLocalDay(): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const find = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${find("year")}-${find("month")}-${find("day")}`;
}

function formatDay(date: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function countNights(checkIn: string, checkOut: string): number {
  const from = Date.parse(`${checkIn}T00:00:00Z`);
  const to = Date.parse(`${checkOut}T00:00:00Z`);
  return (to - from) / 86_400_000;
}

function isBlockedDateResponse(data: unknown): data is {
  status: "ok";
  from: string;
  until: string;
  blockedDates: string[];
} {
  if (!data || typeof data !== "object") return false;
  const result = data as Record<string, unknown>;
  return (
    result.status === "ok" &&
    typeof result.from === "string" &&
    typeof result.until === "string" &&
    Array.isArray(result.blockedDates) &&
    result.blockedDates.every((day: unknown) => typeof day === "string")
  );
}

type SubmitResponse = {
  status?: unknown;
  code?: unknown;
  reference?: unknown;
};

function parseSubmitResponse(value: unknown): SubmitResponse {
  return value && typeof value === "object" ? (value as SubmitResponse) : {};
}

export default function AvailabilityForm({
  selection,
  selectionRevision = 0,
  className = "",
  privacyPolicyHref,
}: AvailabilityFormProps) {
  const detectedLocale = useLocale().split("-")[0].toLowerCase();
  const locale: Locale =
    detectedLocale in copy ? (detectedLocale as Locale) : "es";
  const t = copy[locale];
  const intlLocale = intlLocales[locale];
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  const [fields, setFields] = useState<FormValues>({
    kind: "stay",
    guests: "2",
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });
  // El calendario puede cambiar desde el componente hermano.
  // Asociamos los resultados a la revisión de fechas que los originó,
  // sin tener que reiniciar estados durante un useEffect.
  const [reviewState, setReview] = useState<{
    revision: number;
    data: Review;
  } | null>(null);
  const [errorState, setErrorState] = useState<{
    revision: number;
    message: string;
  } | null>(null);
  const [checkingRevision, setCheckingRevision] = useState<number | null>(null);
  const requestVersion = useRef(0);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const submissionIdRef = useRef<string | null>(null);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileAttempt, setTurnstileAttempt] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [sentReference, setSentReference] = useState<string | null>(null);

  const review =
    reviewState?.revision === selectionRevision &&
    (reviewState.data.kind !== "stay" ||
      (reviewState.data.checkIn === selection.checkIn &&
        reviewState.data.checkOut === selection.checkOut))
      ? reviewState.data
      : null;
  const error =
    errorState?.revision === selectionRevision ? errorState.message : "";
  const isChecking = checkingRevision === selectionRevision;

  function setError(message: string): void {
    setErrorState(message ? { revision: selectionRevision, message } : null);
  }

  function setIsChecking(checking: boolean): void {
    setCheckingRevision(checking ? selectionRevision : null);
  }

  function invalidateReview(): void {
    requestVersion.current += 1;
    submissionIdRef.current = null;
    setReview(null);
    setError("");
    setIsChecking(false);
    setPrivacyAccepted(false);
    setTurnstileToken("");
    setSentReference(null);
  }

  function setField<Key extends keyof FormValues>(
    key: Key,
    value: FormValues[Key],
  ): void {
    invalidateReview();
    setFields((current) => ({ ...current, [key]: value }));
  }

  useEffect(() => {
    // Invalidar comprobaciones pendientes cuando el usuario cambia las fechas.
    // Los resultados obsoletos se ocultan por selectionRevision, sin setState aquí.
    requestVersion.current += 1;
  }, [selectionRevision, selection.checkIn, selection.checkOut]);

  async function handlePreview(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    const version = ++requestVersion.current;
    setError("");
    setReview(null);

    // Leer los valores reales de los controles: algunos navegadores rellenan
    // campos automáticamente sin sincronizar inmediatamente el estado de React.
    const formData = new FormData(event.currentTarget);
    const fieldValue = (name: string, fallback: string): string => {
      const value = formData.get(name);
      return (typeof value === "string" ? value : fallback).trim();
    };
    const fullName = fieldValue("fullName", fields.fullName);
    const email = fieldValue("email", fields.email);
    const phone = fieldValue("tel", fields.phone);
    const message = fieldValue("message", fields.message);

    if (fullName.length < 2 || !email) return;

    if (fields.kind === "general" && !message) {
      setError(t.emptyMessage);
      return;
    }

    const guests = fields.kind === "stay" ? Number(fields.guests) : null;
    if (
      fields.kind === "stay" &&
      (guests === null || !Number.isInteger(guests) || guests < 1 || guests > 4)
    )
      return;

    if (fields.kind === "stay") {
      const { checkIn, checkOut } = selection;
      if (!checkIn || !checkOut) {
        setError(t.incompleteDates);
        return;
      }
      const nights = countNights(checkIn, checkOut);
      if (
        checkIn < readLocalDay() ||
        !Number.isInteger(nights) ||
        nights < 1 ||
        nights > 365
      ) {
        setError(t.invalidDates);
        return;
      }

      setIsChecking(true);
      try {
        const query = new URLSearchParams({ from: checkIn, until: checkOut });
        const response = await fetch(
          `/api/disponibilidad?${query.toString()}`,
          {
            cache: "no-store",
          },
        );
        if (!response.ok) throw new Error("Unavailable");
        const result: unknown = await response.json();
        if (
          !isBlockedDateResponse(result) ||
          result.from !== checkIn ||
          result.until !== checkOut
        ) {
          throw new Error("Invalid response");
        }
        if (version !== requestVersion.current) return;
        if (
          result.blockedDates.some((day) => day >= checkIn && day < checkOut)
        ) {
          setError(t.booked);
          return;
        }
      } catch {
        if (version === requestVersion.current) setError(t.notAvailable);
        return;
      } finally {
        if (version === requestVersion.current) setIsChecking(false);
      }
    }

    if (version !== requestVersion.current) return;
    submissionIdRef.current = crypto.randomUUID();
    setPrivacyAccepted(false);
    setTurnstileToken("");
    setTurnstileAttempt((current) => current + 1);
    setReview({
      revision: selectionRevision,
      data: {
        kind: fields.kind,
        checkIn: fields.kind === "stay" ? selection.checkIn : null,
        checkOut: fields.kind === "stay" ? selection.checkOut : null,
        guests,
        fullName,
        email,
        phone,
        message,
      },
    });
  }

  async function handleSend(): Promise<void> {
    if (
      !review ||
      isSending ||
      !privacyAccepted ||
      !privacyPolicyHref ||
      !turnstileToken
    )
      return;
    if (!turnstileSiteKey) return;

    const requestId = submissionIdRef.current ?? crypto.randomUUID();
    submissionIdRef.current = requestId;
    const version = ++requestVersion.current;
    setError("");
    setIsSending(true);

    try {
      const response = await fetch("/api/consultas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          kind: review.kind,
          locale,
          fullName: review.fullName,
          email: review.email,
          phone: review.phone,
          message: review.message,
          guests: review.guests,
          checkIn: review.checkIn,
          checkOut: review.checkOut,
          requestId,
          turnstileToken,
          privacyAccepted,
          website: honeypotRef.current?.value ?? "",
        }),
      });

      const result = parseSubmitResponse(await response.json());
      if (version !== requestVersion.current) return;
      if (
        response.ok &&
        result.status === "ok" &&
        result.reference === requestId
      ) {
        setSentReference(requestId);
        setReview(null);
        setPrivacyAccepted(false);
        setTurnstileToken("");
        return;
      }
      const code = typeof result.code === "string" ? result.code : "";
      if (code === "SEND_NOT_CONFIGURED") setError(t.sendConfigError);
      else if (code === "INVALID_FORM") setError(t.sendValidationError);
      else if (code === "CALENDAR_UNAVAILABLE")
        setError(t.sendAvailabilityError);
      else if (code === "DATES_UNAVAILABLE") setError(t.sendBookedError);
      else if (code === "VERIFICATION_FAILED")
        setError(t.sendVerificationError);
      else setError(t.sendError);
      // Los tokens de Turnstile son de un solo uso: solicitar uno nuevo.
      setTurnstileToken("");
      setTurnstileAttempt((current) => current + 1);
    } catch {
      if (version === requestVersion.current) {
        setError(t.sendError);
        setTurnstileToken("");
        setTurnstileAttempt((current) => current + 1);
      }
    } finally {
      setIsSending(false);
    }
  }

  const inputClass =
    "mt-2 block h-13 w-full rounded-none border border-[#DCD5CA] bg-[#FFFCF8] px-4 text-sm text-[#253B33] outline-none transition-colors placeholder:text-[#9C9B92] focus:border-[#A9775D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A9775D]";
  const labelClass =
    "block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7F7164]";

  return (
    <section
      id="formulario-disponibilidad"
      aria-labelledby="availability-form-title"
      className={`min-w-0 bg-[#EEE9E0] px-5 py-7 sm:px-8 sm:py-9 lg:px-9 ${className}`}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AD7659] sm:text-[11px]">
        {t.eyebrow}
      </p>
      <h2
        id="availability-form-title"
        className="mt-4 font-serif text-3xl leading-tight font-normal text-[#253B33] sm:text-4xl"
      >
        {t.title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#61706B]">{t.intro}</p>

      <form
        autoComplete="on"
        className="mt-7 space-y-5"
        onSubmit={(event: FormEvent<HTMLFormElement>) =>
          void handlePreview(event)
        }
      >
        <div>
          <label htmlFor="availability-kind" className={labelClass}>
            {t.kindLabel}
          </label>
          <select
            id="availability-kind"
            name="enquiryType"
            value={fields.kind}
            onChange={(event: ChangeEvent<HTMLSelectElement>) =>
              setField("kind", event.currentTarget.value as EnquiryKind)
            }
            className={inputClass}
          >
            <option value="stay">{t.stay}</option>
            <option value="general">{t.general}</option>
          </select>
        </div>

        {fields.kind === "stay" && (
          <>
            <div className="border-l-3 border-[#B77B61] bg-[#FAF5ED] px-4 py-4">
              <p className="text-xs leading-6 text-[#66756C]">
                {t.provisional}
              </p>
            </div>

            <div>
              <p className={labelClass}>{t.chosenDates}</p>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <div className="min-w-0 border border-[#DCD5CA] bg-[#FFFCF8] px-3 py-3">
                  <p className="text-[10px] uppercase tracking-wider text-[#9E6F59]">
                    {t.arrival}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#29443B]">
                    {selection.checkIn
                      ? formatDay(selection.checkIn, intlLocale)
                      : t.pendingDate}
                  </p>
                </div>
                <div className="min-w-0 border border-[#DCD5CA] bg-[#FFFCF8] px-3 py-3">
                  <p className="text-[10px] uppercase tracking-wider text-[#9E6F59]">
                    {t.departure}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#29443B]">
                    {selection.checkOut
                      ? formatDay(selection.checkOut, intlLocale)
                      : t.pendingDate}
                  </p>
                </div>
              </div>
              <a
                href="#calendario-disponibilidad"
                className="mt-3 inline-flex border-b border-[#A9775D] pb-1 text-xs font-semibold text-[#805640] transition-colors hover:text-[#29443B]"
              >
                {t.selectDates} ↗
              </a>
            </div>

            <div>
              <label htmlFor="availability-guests" className={labelClass}>
                {t.guests}
              </label>
              <select
                id="availability-guests"
                name="guests"
                value={fields.guests}
                onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                  setField("guests", event.currentTarget.value)
                }
                required
                className={inputClass}
              >
                {[1, 2, 3, 4].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? t.guest : t.guestsPlural}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <div>
          <label htmlFor="availability-name" className={labelClass}>
            {t.name}
          </label>
          <input
            id="availability-name"
            name="fullName"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={120}
            value={fields.fullName}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setField("fullName", event.currentTarget.value)
            }
            placeholder={t.namePlaceholder}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="availability-email" className={labelClass}>
            {t.email}
          </label>
          <input
            id="availability-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={fields.email}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setField("email", event.currentTarget.value)
            }
            placeholder={t.emailPlaceholder}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="availability-phone" className={labelClass}>
            {t.phone}
          </label>
          <input
            id="availability-phone"
            name="tel"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            value={fields.phone}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setField("phone", event.currentTarget.value)
            }
            placeholder={t.phonePlaceholder}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="availability-message" className={labelClass}>
            {t.message}
          </label>
          <textarea
            id="availability-message"
            name="message"
            value={fields.message}
            onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
              setField("message", event.currentTarget.value)
            }
            placeholder={
              fields.kind === "stay"
                ? t.messagePlaceholderStay
                : t.messagePlaceholderGeneral
            }
            required={fields.kind === "general"}
            rows={4}
            maxLength={2000}
            className="mt-2 block min-h-28 w-full resize-y rounded-none border border-[#DCD5CA] bg-[#FFFCF8] px-4 py-3 text-sm leading-6 text-[#253B33] outline-none transition-colors placeholder:text-[#9C9B92] focus:border-[#A9775D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A9775D]"
          />
        </div>

        {error && !review && (
          <p
            role="alert"
            className="border-l-3 border-[#B77B61] bg-[#FAF5ED] px-4 py-3 text-sm leading-6 text-[#714A3B]"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isChecking}
          className="group flex min-h-15 w-full items-center justify-between gap-3 bg-[#29443B] px-6 py-4 text-left text-sm font-semibold text-white transition-colors hover:bg-[#38584C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A9775D] disabled:cursor-wait disabled:opacity-60"
        >
          {isChecking ? t.checking : t.preview}
          <span
            aria-hidden="true"
            className="text-xl font-normal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </button>
      </form>

      <p className="mt-4 text-xs leading-6 text-[#748078]">{t.belowForm}</p>

      {sentReference && (
        <div
          role="status"
          className="mt-7 border-l-4 border-[#29443B] bg-[#F4F8F4] px-5 py-5"
        >
          <h3 className="font-serif text-2xl text-[#253B33]">{t.sentTitle}</h3>
          <p className="mt-2 text-sm leading-7 text-[#57675D]">{t.sentText}</p>
          <p className="mt-3 break-all text-xs text-[#57675D]">
            {t.reference}: {sentReference}
          </p>
        </div>
      )}

      {review && (
        <section
          aria-labelledby="availability-review-title"
          className="mt-8 border-t border-[#D1C8BA] pt-6"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AD7659]">
            {t.reviewIntro}
          </p>
          <h3
            id="availability-review-title"
            className="mt-2 font-serif text-2xl text-[#253B33]"
          >
            {t.reviewTitle}
          </h3>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-b border-[#D9D1C6] pb-3">
              <dt className="font-semibold text-[#57675D]">{t.kindLabel}</dt>
              <dd className="text-[#253B33]">
                {review.kind === "stay" ? t.stay : t.general}
              </dd>
            </div>
            {review.kind === "stay" && review.checkIn && review.checkOut && (
              <>
                <div className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-b border-[#D9D1C6] pb-3">
                  <dt className="font-semibold text-[#57675D]">
                    {t.chosenDates}
                  </dt>
                  <dd className="text-[#253B33]">
                    {formatDay(review.checkIn, intlLocale)} –{" "}
                    {formatDay(review.checkOut, intlLocale)}
                    {" · "}
                    {countNights(review.checkIn, review.checkOut)}{" "}
                    {countNights(review.checkIn, review.checkOut) === 1
                      ? t.oneNight
                      : t.nights}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-b border-[#D9D1C6] pb-3">
                  <dt className="font-semibold text-[#57675D]">{t.guests}</dt>
                  <dd className="text-[#253B33]">{review.guests}</dd>
                </div>
              </>
            )}
            <div className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-b border-[#D9D1C6] pb-3">
              <dt className="font-semibold text-[#57675D]">{t.name}</dt>
              <dd className="max-w-full wrap-break-word text-[#253B33]">
                {review.fullName}
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-b border-[#D9D1C6] pb-3">
              <dt className="font-semibold text-[#57675D]">{t.email}</dt>
              <dd className="max-w-full break-all text-[#253B33]">
                {review.email}
              </dd>
            </div>
            {review.phone && (
              <div className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-b border-[#D9D1C6] pb-3">
                <dt className="font-semibold text-[#57675D]">{t.phone}</dt>
                <dd className="text-[#253B33]">{review.phone}</dd>
              </div>
            )}
            <div className="border-b border-[#D9D1C6] pb-3">
              <dt className="font-semibold text-[#57675D]">{t.message}</dt>
              <dd className="mt-2 whitespace-pre-wrap wrap-break-word text-[#253B33]">
                {review.message || t.noMessage}
              </dd>
            </div>
          </dl>
          <p className="mt-5 border-l-3 border-[#B77B61] bg-[#FAF5ED] px-4 py-4 text-sm leading-6 text-[#5E6F62]">
            {t.reviewDisclaimer}
          </p>
          <div className="mt-6 space-y-4">
            {privacyPolicyHref ? (
              <>
                <a
                  href={privacyPolicyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex border-b border-[#A9775D] pb-1 text-sm font-semibold text-[#805640] hover:text-[#29443B]"
                >
                  {t.privacyLink} ↗
                </a>
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#253B33]">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      setPrivacyAccepted(event.currentTarget.checked)
                    }
                    disabled={isSending}
                    className="mt-1 size-4 shrink-0 accent-[#29443B]"
                  />
                  <span>{t.consent}</span>
                </label>
              </>
            ) : (
              <p
                role="note"
                className="border-l-3 border-[#B77B61] bg-[#FAF5ED] px-4 py-3 text-sm leading-6 text-[#714A3B]"
              >
                {t.privacyPending}
              </p>
            )}
            {turnstileSiteKey ? (
              <div>
                <p className={labelClass}>{t.verify}</p>
                <div className="mt-3">
                  <TurnstileVerification
                    key={turnstileAttempt}
                    siteKey={turnstileSiteKey}
                    onTokenChange={setTurnstileToken}
                  />
                </div>
              </div>
            ) : (
              <p
                role="note"
                className="border-l-3 border-[#B77B61] bg-[#FAF5ED] px-4 py-3 text-sm leading-6 text-[#714A3B]"
              >
                {t.turnstilePending}
              </p>
            )}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="availability-website">Website</label>
              <input
                id="availability-website"
                ref={honeypotRef}
                type="text"
                autoComplete="off"
                tabIndex={-1}
              />
            </div>
            <button
              type="button"
              onClick={() => void handleSend()}
              disabled={
                isSending ||
                !privacyPolicyHref ||
                !privacyAccepted ||
                !turnstileToken ||
                !turnstileSiteKey
              }
              className="flex min-h-14 w-full items-center justify-center bg-[#29443B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#38584C] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSending ? t.sending : t.send}
            </button>
            {error && (
              <p role="alert" className="text-sm leading-6 text-[#8F453F]">
                {error}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => invalidateReview()}
            className="mt-4 border-b border-[#A9775D] pb-1 text-sm font-semibold text-[#805640] hover:text-[#29443B]"
          >
            {t.change}
          </button>
        </section>
      )}
    </section>
  );
}
