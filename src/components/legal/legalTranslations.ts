// Contenido de trabajo, sujeto a validación jurídica y de proveedores antes de publicación.
export type LegalLocale = "es" | "en" | "fr" | "de" | "it" | "pt" | "nl" | "pl";
export type LegalPageType = "notice" | "privacy" | "cookies";
type LegalSection = { heading: string; paragraphs: string[] };
type LegalText = {
  title: string;
  description: string;
  sections: LegalSection[];
};
type LegalDictionary = {
  kicker: string;
  backHome: string;
  draftTitle: string;
  draftDescription: string;
  toConfirm: string;
  notApplicable: string;
  onThisPage: string;
  related: string;
  pages: Record<LegalPageType, LegalText>;
};

export const legalTranslations: Record<LegalLocale, LegalDictionary> = {
  es: {
    kicker: "CASA ROCÍO · INFORMACIÓN LEGAL",
    backHome: "Volver a Casa Rocío",
    draftTitle: "Versión de revisión.",
    draftDescription:
      "Faltan datos del titular y una comprobación final. No utilizar como política publicada.",
    toConfirm: "[Pendiente de confirmar]",
    notApplicable: "No procede, si el titular lo confirma",
    onThisPage: "En esta página",
    related: "Otras páginas legales",
    pages: {
      notice: {
        title: "Aviso legal",
        description:
          "Información sobre el titular y las condiciones de uso del sitio web de Casa Rocío.",
        sections: [
          {
            heading: "Titular del sitio web",
            paragraphs: [
              "Titular: {OWNER}. Identificación fiscal: {TAX_ID}. Domicilio a efectos de contacto: {ADDRESS}. Correo electrónico: {EMAIL}.",
              "Datos registrales, cuando procedan: {REGISTER}. Número de registro turístico del alojamiento: {TOURISM}.",
            ],
          },
          {
            heading: "Finalidad de esta web",
            paragraphs: [
              "El sitio web informa sobre el alojamiento turístico Casa Rocío, sus características, ubicación y entorno, y permite enviar consultas sobre posibles estancias.",
              "La consulta de disponibilidad no supone una reserva confirmada. La propiedad debe responder y confirmar expresamente las condiciones antes de cualquier contratación.",
            ],
          },
          {
            heading: "Uso de los contenidos",
            paragraphs: [
              "Los textos, fotografías, elementos gráficos y demás contenidos están protegidos por la normativa de propiedad intelectual que resulte aplicable. No se autoriza su reproducción o explotación sin los permisos correspondientes.",
            ],
          },
          {
            heading: "Información y enlaces externos",
            paragraphs: [
              "Se procura mantener actualizados los contenidos, pero los servicios, horarios, precios o condiciones de terceros pueden cambiar. Compruébalos en las páginas oficiales.",
              "Los enlaces a plataformas de reservas, mapas y servicios externos conducen a sitios con sus propias condiciones y políticas.",
            ],
          },
          {
            heading: "Uso responsable",
            paragraphs: [
              "No se permite utilizar el sitio con fines ilícitos, introducir código malicioso o interferir con su funcionamiento.",
            ],
          },
          {
            heading: "Normativa aplicable",
            paragraphs: [
              "Este sitio se encuentra sujeto a la normativa española y europea que resulte de aplicación, sin perjuicio de los derechos irrenunciables de las personas consumidoras.",
            ],
          },
        ],
      },
      privacy: {
        title: "Política de privacidad",
        description:
          "Explicamos qué datos se recogen al enviar una consulta sobre Casa Rocío, para qué se utilizan y cómo ejercer tus derechos.",
        sections: [
          {
            heading: "Responsable del tratamiento",
            paragraphs: [
              "Responsable: {OWNER}. Domicilio de contacto: {ADDRESS}. Correo para consultas de privacidad: {PRIVACY_EMAIL}.",
            ],
          },
          {
            heading: "Datos que recibimos",
            paragraphs: [
              "Al utilizar los formularios podemos recibir nombre y apellidos, correo electrónico, teléfono opcional, fechas de estancia, número de huéspedes y el mensaje que envíes.",
              "También se procesan datos técnicos mínimos para la seguridad del formulario y la prevención de envíos automatizados. No solicitamos datos bancarios a través del formulario.",
            ],
          },
          {
            heading: "Finalidad y base jurídica",
            paragraphs: [
              "Los datos se utilizan para atender consultas y, si se solicita una estancia, valorar la disponibilidad y facilitar las gestiones previas a una eventual reserva.",
              "La atención de una solicitud de estancia puede apoyarse en medidas precontractuales solicitadas por la persona interesada (artículo 6.1.b del RGPD). La base jurídica de las consultas generales debe concretarse antes de publicar esta política. Los datos del formulario no se utilizarán para enviar publicidad ni comunicaciones comerciales.",
            ],
          },
          {
            heading: "Proveedores y destinatarios",
            paragraphs: [
              "La web utiliza Vercel para el alojamiento, Resend para tramitar el envío de consultas y Cloudflare Turnstile para la protección antispam. Antes de publicar esta política debe revisarse su función en el tratamiento, el acceso a los datos y las garantías aplicables.",
              "No se prevé comunicar los datos a plataformas de alojamiento por el mero envío del formulario, salvo necesidad justificada y previamente informada. Es preciso revisar si existe alguna transferencia internacional y sus garantías.",
            ],
          },
          {
            heading: "Conservación",
            paragraphs: [
              "Las consultas se conservarán durante el tiempo necesario para atenderlas y, cuando corresponda, durante los plazos exigidos por la normativa o para atender responsabilidades. El plazo o criterio concreto debe documentarse antes de la publicación.",
            ],
          },
          {
            heading: "Derechos y reclamaciones",
            paragraphs: [
              "Puedes solicitar el acceso, rectificación, supresión, portabilidad o limitación del tratamiento de tus datos, así como oponerte cuando proceda, escribiendo a {PRIVACY_EMAIL}.",
              "Si consideras que tus derechos no han sido atendidos, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).",
            ],
          },
          {
            heading: "Servicios externos y cookies",
            paragraphs: [
              "Al consultar mapas o utilizar mecanismos de verificación pueden intervenir servicios externos. Su funcionamiento y el posible almacenamiento de información en el dispositivo se explican en la Política de cookies.",
            ],
          },
        ],
      },
      cookies: {
        title: "Política de cookies",
        description:
          "Información sobre tecnologías de almacenamiento y servicios externos utilizados en Casa Rocío. El inventario deberá verificarse antes de publicarse.",
        sections: [
          {
            heading: "Qué son las cookies",
            paragraphs: [
              "Las cookies y tecnologías similares permiten guardar o consultar información en un dispositivo. Algunas son necesarias para prestar un servicio solicitado; otras pueden utilizarse para análisis, personalización u otras finalidades.",
            ],
          },
          {
            heading: "Tecnologías técnicas",
            paragraphs: [
              "La web utiliza Next.js y servicios técnicos para funcionar. Algunas tecnologías pueden resultar estrictamente necesarias para seguridad, navegación o funcionamiento. La relación exacta de cookies, proveedores y duración está pendiente de auditoría.",
            ],
          },
          {
            heading: "Servicios de terceros",
            paragraphs: [
              "El sitio integra Google Maps en las secciones de ubicación y Cloudflare Turnstile en el formulario. Estos servicios pueden establecer conexiones con terceros y, según su configuración, guardar o consultar información en el dispositivo; hay que verificar su comportamiento real.",
              "Antes de activar recursos no necesarios para la navegación debe verificarse si requieren consentimiento y, en ese caso, impedir su carga hasta recibirlo.",
            ],
          },
          {
            heading: "Consentimiento y preferencias",
            paragraphs: [
              "Cuando se utilicen cookies no exentas, la web debe ofrecer opciones equivalentes para aceptar y rechazar y permitir cambiar la decisión posteriormente. No se considera consentimiento válido seguir navegando sin más.",
              "No se instalarán tecnologías opcionales antes de obtener, en su caso, el consentimiento necesario.",
            ],
          },
          {
            heading: "Inventario pendiente de revisión",
            paragraphs: [
              "Antes de publicar esta política debe elaborarse una relación verificada con nombre, proveedor, finalidad, categoría y duración de cada cookie o tecnología equivalente.",
              "No debe afirmarse que el sitio carece de cookies de terceros sin comprobarlo en el navegador y en los servicios desplegados.",
            ],
          },
          {
            heading: "Cómo gestionarlas",
            paragraphs: [
              "Puedes revisar o borrar las cookies desde la configuración de tu navegador. La retirada del consentimiento para tecnologías opcionales, cuando existan, deberá ofrecerse también desde la propia web.",
            ],
          },
        ],
      },
    },
  },
  en: {
    kicker: "CASA ROCÍO · LEGAL INFORMATION",
    backHome: "Back to Casa Rocío",
    draftTitle: "Draft for review.",
    draftDescription:
      "The owner’s details and a final review are still required. Do not use as a published legal policy.",
    toConfirm: "[To be confirmed]",
    notApplicable: "Not applicable, subject to owner confirmation",
    onThisPage: "On this page",
    related: "Other legal pages",
    pages: {
      notice: {
        title: "Legal notice",
        description:
          "Information about the website operator and the terms of use of the Casa Rocío website.",
        sections: [
          {
            heading: "Website operator",
            paragraphs: [
              "Operator: {OWNER}. Tax identification: {TAX_ID}. Contact address: {ADDRESS}. Email: {EMAIL}.",
              "Registration details, where applicable: {REGISTER}. Tourism registration number for the accommodation: {TOURISM}.",
            ],
          },
          {
            heading: "Purpose of the website",
            paragraphs: [
              "This website provides information about the Casa Rocío holiday apartment, its facilities, location and surrounding area, and allows visitors to enquire about possible stays.",
              "An availability enquiry is not a confirmed reservation. The property must expressly confirm the terms before any booking is finalised.",
            ],
          },
          {
            heading: "Website content",
            paragraphs: [
              "Text, photographs, graphics and other content are subject to applicable intellectual property rights. Reproduction or commercial use without the appropriate permission is not authorised.",
            ],
          },
          {
            heading: "Accuracy and external links",
            paragraphs: [
              "We aim to keep information current, but third-party opening times, services, prices and conditions can change. Please check official sources.",
              "Links to booking platforms, maps and other services lead to websites with their own terms and privacy notices.",
            ],
          },
          {
            heading: "Responsible use",
            paragraphs: [
              "Users must not use this website unlawfully, introduce malicious code or interfere with its operation.",
            ],
          },
          {
            heading: "Applicable law",
            paragraphs: [
              "Spanish and European law applies where relevant, without prejudice to mandatory consumer rights.",
            ],
          },
        ],
      },
      privacy: {
        title: "Privacy policy",
        description:
          "How we handle personal details you provide when enquiring about Casa Rocío, and how you can exercise your rights.",
        sections: [
          {
            heading: "Data controller",
            paragraphs: [
              "Controller: {OWNER}. Contact address: {ADDRESS}. Privacy contact email: {PRIVACY_EMAIL}.",
            ],
          },
          {
            heading: "Information we collect",
            paragraphs: [
              "Our forms may collect your name, email address, optional phone number, proposed stay dates, number of guests and the message you send.",
              "Limited technical data may also be processed to protect the form against automated submissions. We do not request payment card details through the enquiry form.",
            ],
          },
          {
            heading: "Purposes and legal grounds",
            paragraphs: [
              "We use this information to answer enquiries and, where a stay is requested, to check availability and take steps before a potential booking.",
              "A stay enquiry may be processed as a pre-contractual step at your request under Article 6(1)(b) GDPR. The legal ground for general enquiries must be specified before publication. Information provided through the form will not be used to send advertising or marketing communications.",
            ],
          },
          {
            heading: "Service providers and disclosures",
            paragraphs: [
              "The website uses Vercel for hosting, Resend to process enquiry emails and Cloudflare Turnstile for anti-spam protection. Their roles, access to data and applicable safeguards must be reviewed before this policy is published.",
              "Submitting the form does not, by itself, mean your data are shared with booking platforms. Any relevant international transfers and safeguards must be assessed.",
            ],
          },
          {
            heading: "Retention",
            paragraphs: [
              "Enquiry details are kept only as long as needed to respond and, where necessary, to meet legal duties or defend claims. The specific retention periods or criteria must be documented before publication.",
            ],
          },
          {
            heading: "Your rights",
            paragraphs: [
              "You may request access, correction, deletion, portability, restriction or, where applicable, object to processing by writing to {PRIVACY_EMAIL}.",
              "You may lodge a complaint with the Spanish Data Protection Authority (www.aepd.es).",
            ],
          },
          {
            heading: "Third-party services and cookies",
            paragraphs: [
              "Maps and security verification may use third-party services. Details of device storage and related technologies are covered by our Cookies policy.",
            ],
          },
        ],
      },
      cookies: {
        title: "Cookies policy",
        description:
          "Information about cookies, similar storage technologies and external services. The final inventory requires a technical audit.",
        sections: [
          {
            heading: "What cookies are",
            paragraphs: [
              "Cookies and similar technologies store or access information on a device. Some are needed to provide a requested service; others may serve analytics, personalisation or other purposes.",
            ],
          },
          {
            heading: "Technical technologies",
            paragraphs: [
              "The website uses Next.js and supporting technical services. Certain storage may be strictly necessary for security or operation. The exact list, providers and lifetimes are pending audit.",
            ],
          },
          {
            heading: "Third-party services",
            paragraphs: [
              "The website embeds Google Maps in its location sections and uses Cloudflare Turnstile in the enquiry form. These services may connect to third parties or store or access device information; their actual behaviour must be verified.",
              "Non-essential services must be assessed and, where consent is required, prevented from loading until valid consent has been obtained.",
            ],
          },
          {
            heading: "Consent and choices",
            paragraphs: [
              "If non-exempt cookies are used, visitors must be offered equally prominent accept and reject choices and a way to change their decision later. Simply continuing to browse is not valid consent.",
              "Optional technologies must not load before the required consent is given.",
            ],
          },
          {
            heading: "Inventory awaiting verification",
            paragraphs: [
              "Before publication, a verified inventory must identify the name, provider, purpose, category and lifetime of each cookie or equivalent technology.",
              "The website must not be described as free of third-party cookies without checking the deployed site and its services.",
            ],
          },
          {
            heading: "Managing cookies",
            paragraphs: [
              "You can review or delete cookies in your browser settings. If optional cookies are used, withdrawal of consent must also be available on the website.",
            ],
          },
        ],
      },
    },
  },
  fr: {
    kicker: "CASA ROCÍO · INFORMATIONS LÉGALES",
    backHome: "Retour à Casa Rocío",
    draftTitle: "Version à vérifier.",
    draftDescription:
      "Les informations du propriétaire et une validation finale sont nécessaires. Ne pas publier en l’état.",
    toConfirm: "[À confirmer]",
    notApplicable: "Sans objet, sous réserve de confirmation",
    onThisPage: "Sur cette page",
    related: "Autres pages légales",
    pages: {
      notice: {
        title: "Mentions légales",
        description:
          "Informations sur l’éditeur et les conditions d’utilisation du site Casa Rocío.",
        sections: [
          {
            heading: "Éditeur du site",
            paragraphs: [
              "Responsable : {OWNER}. Numéro d’identification fiscale : {TAX_ID}. Adresse de contact : {ADDRESS}. Courriel : {EMAIL}.",
              "Informations d’immatriculation, le cas échéant : {REGISTER}. Numéro d’enregistrement touristique de l’hébergement : {TOURISM}.",
            ],
          },
          {
            heading: "Objet du site",
            paragraphs: [
              "Ce site présente l’appartement de vacances Casa Rocío, ses équipements, sa situation et ses environs, et permet de demander des renseignements sur un séjour.",
              "Une demande de disponibilité ne constitue pas une réservation confirmée. Les conditions doivent être expressément confirmées par le propriétaire.",
            ],
          },
          {
            heading: "Contenus",
            paragraphs: [
              "Les textes, photographies et éléments graphiques sont protégés par les droits de propriété intellectuelle applicables. Toute réutilisation sans autorisation est interdite.",
            ],
          },
          {
            heading: "Informations et liens externes",
            paragraphs: [
              "Nous nous efforçons de tenir les informations à jour, mais les horaires, tarifs et conditions des tiers peuvent évoluer. Veuillez consulter leurs sites officiels.",
              "Les liens vers les plateformes de réservation, cartes et autres services renvoient à leurs propres politiques.",
            ],
          },
          {
            heading: "Utilisation responsable",
            paragraphs: [
              "Il est interdit de faire un usage illicite du site, d’introduire un code malveillant ou de perturber son fonctionnement.",
            ],
          },
          {
            heading: "Droit applicable",
            paragraphs: [
              "Les dispositions espagnoles et européennes pertinentes s’appliquent, sans préjudice des droits impératifs des consommateurs.",
            ],
          },
        ],
      },
      privacy: {
        title: "Politique de confidentialité",
        description:
          "Comment nous utilisons les données transmises lors d’une demande concernant Casa Rocío et comment exercer vos droits.",
        sections: [
          {
            heading: "Responsable du traitement",
            paragraphs: [
              "Responsable : {OWNER}. Adresse : {ADDRESS}. Courriel consacré à la confidentialité : {PRIVACY_EMAIL}.",
            ],
          },
          {
            heading: "Données collectées",
            paragraphs: [
              "Les formulaires peuvent recueillir vos nom et prénom, votre adresse électronique, votre téléphone facultatif, les dates souhaitées, le nombre de voyageurs et votre message.",
              "Des données techniques limitées peuvent servir à sécuriser le formulaire. Aucune donnée bancaire n’est demandée dans ce formulaire.",
            ],
          },
          {
            heading: "Finalités et bases légales",
            paragraphs: [
              "Ces données permettent de répondre aux demandes et, pour un séjour, de vérifier la disponibilité et de préparer une éventuelle réservation.",
              "Une demande de séjour peut relever des mesures précontractuelles sollicitées par la personne concernée (article 6, paragraphe 1, point b du RGPD). La base juridique des demandes générales reste à définir avant publication. Les données du formulaire ne serviront pas à envoyer de publicité ni de communications commerciales.",
            ],
          },
          {
            heading: "Prestataires et destinataires",
            paragraphs: [
              "Le site utilise Vercel pour l’hébergement, Resend pour l’envoi des demandes et Cloudflare Turnstile pour la protection antispam. Leurs rôles, leurs accès aux données et les garanties applicables devront être vérifiés avant publication.",
              "Le simple envoi du formulaire n’entraîne pas de transmission aux plateformes de réservation. Les éventuels transferts internationaux doivent être évalués.",
            ],
          },
          {
            heading: "Durée de conservation",
            paragraphs: [
              "Les demandes sont conservées le temps nécessaire à leur traitement, puis selon les obligations légales ou les besoins de défense des droits. Les durées exactes restent à documenter.",
            ],
          },
          {
            heading: "Vos droits",
            paragraphs: [
              "Vous pouvez demander l’accès, la rectification, l’effacement, la portabilité ou la limitation de vos données, ainsi que vous opposer au traitement lorsque cela s’applique, à {PRIVACY_EMAIL}.",
              "Vous pouvez déposer une réclamation auprès de l’autorité espagnole de protection des données (www.aepd.es).",
            ],
          },
          {
            heading: "Services externes et cookies",
            paragraphs: [
              "Les cartes et contrôles de sécurité peuvent recourir à des tiers. La politique de cookies explique les technologies de stockage éventuellement employées.",
            ],
          },
        ],
      },
      cookies: {
        title: "Politique de cookies",
        description:
          "Informations sur les cookies et services externes. L’inventaire définitif reste soumis à un audit.",
        sections: [
          {
            heading: "Que sont les cookies ?",
            paragraphs: [
              "Les cookies et technologies analogues permettent de stocker ou de consulter des informations sur un appareil. Certains sont nécessaires au service demandé ; d’autres servent à l’analyse ou à la personnalisation.",
            ],
          },
          {
            heading: "Technologies techniques",
            paragraphs: [
              "Le site utilise Next.js et des services techniques. Certains stockages peuvent être indispensables à la sécurité ou au fonctionnement. Leur liste et leur durée doivent être vérifiées.",
            ],
          },
          {
            heading: "Services tiers",
            paragraphs: [
              "Le site intègre Google Maps dans les sections de localisation et Cloudflare Turnstile dans le formulaire. Ces services peuvent communiquer avec des tiers et stocker ou consulter des données sur l’appareil ; leur fonctionnement réel reste à vérifier.",
              "Les services non indispensables doivent être évalués et, si nécessaire, bloqués jusqu’à l’obtention d’un consentement valable.",
            ],
          },
          {
            heading: "Consentement et choix",
            paragraphs: [
              "Si des cookies non exemptés sont employés, accepter et refuser doivent être proposés avec la même visibilité, avec une possibilité de modifier son choix. La simple poursuite de la navigation ne vaut pas consentement.",
              "Les technologies facultatives ne doivent pas être chargées avant le consentement requis.",
            ],
          },
          {
            heading: "Inventaire à vérifier",
            paragraphs: [
              "Avant publication, un inventaire doit préciser le nom, le fournisseur, la finalité, la catégorie et la durée de chaque cookie ou technologie équivalente.",
              "Il ne faut pas affirmer l’absence de cookies tiers sans vérification du site déployé.",
            ],
          },
          {
            heading: "Gérer les cookies",
            paragraphs: [
              "Vous pouvez effacer ou gérer les cookies dans votre navigateur. Le retrait du consentement aux cookies facultatifs doit également être possible sur le site.",
            ],
          },
        ],
      },
    },
  },
  de: {
    kicker: "CASA ROCÍO · RECHTLICHE INFORMATIONEN",
    backHome: "Zurück zu Casa Rocío",
    draftTitle: "Entwurf zur Prüfung.",
    draftDescription:
      "Angaben des Betreibers und die abschließende Prüfung fehlen noch. Nicht als endgültige Erklärung veröffentlichen.",
    toConfirm: "[Noch zu bestätigen]",
    notApplicable: "Nicht zutreffend, vorbehaltlich Bestätigung",
    onThisPage: "Auf dieser Seite",
    related: "Weitere Rechtstexte",
    pages: {
      notice: {
        title: "Impressum",
        description:
          "Angaben zum Betreiber und zu den Nutzungsbedingungen der Website von Casa Rocío.",
        sections: [
          {
            heading: "Verantwortlicher Betreiber",
            paragraphs: [
              "Betreiber: {OWNER}. Steuerliche Kennnummer: {TAX_ID}. Kontaktanschrift: {ADDRESS}. E-Mail: {EMAIL}.",
              "Registerangaben, soweit zutreffend: {REGISTER}. Touristische Registrierungsnummer der Unterkunft: {TOURISM}.",
            ],
          },
          {
            heading: "Zweck der Website",
            paragraphs: [
              "Diese Website informiert über die Ferienwohnung Casa Rocío, ihre Ausstattung, Lage und Umgebung. Besucher können unverbindliche Anfragen zu Aufenthalten stellen.",
              "Eine Verfügbarkeitsanfrage ist keine bestätigte Buchung. Der Vermieter muss die Bedingungen ausdrücklich bestätigen.",
            ],
          },
          {
            heading: "Inhalte",
            paragraphs: [
              "Texte, Fotos und Grafiken unterliegen den geltenden Urheber- und Schutzrechten. Eine nicht genehmigte Nutzung ist untersagt.",
            ],
          },
          {
            heading: "Informationen und externe Links",
            paragraphs: [
              "Wir bemühen uns um aktuelle Angaben. Öffnungszeiten, Preise und Bedingungen externer Anbieter können sich ändern; bitte die offiziellen Quellen prüfen.",
              "Links zu Buchungsplattformen, Karten und anderen Diensten führen zu Websites mit eigenen Regeln und Datenschutzhinweisen.",
            ],
          },
          {
            heading: "Verantwortungsvolle Nutzung",
            paragraphs: [
              "Die Website darf nicht rechtswidrig genutzt, mit Schadcode belastet oder in ihrer Funktion gestört werden.",
            ],
          },
          {
            heading: "Geltendes Recht",
            paragraphs: [
              "Es gelten die einschlägigen spanischen und europäischen Vorschriften, unbeschadet zwingender Verbraucherrechte.",
            ],
          },
        ],
      },
      privacy: {
        title: "Datenschutzerklärung",
        description:
          "Welche Daten wir bei Anfragen zu Casa Rocío verarbeiten und wie du deine Rechte wahrnehmen kannst.",
        sections: [
          {
            heading: "Verantwortlicher",
            paragraphs: [
              "Verantwortlicher: {OWNER}. Kontaktanschrift: {ADDRESS}. Datenschutzkontakt: {PRIVACY_EMAIL}.",
            ],
          },
          {
            heading: "Erhobene Daten",
            paragraphs: [
              "Die Formulare können Name, E-Mail-Adresse, freiwillige Telefonnummer, gewünschte Reisedaten, Gästezahl und Nachricht erfassen.",
              "Zur Abwehr automatisierter Anfragen können zudem begrenzte technische Daten verarbeitet werden. Zahlungsdaten werden im Anfrageformular nicht abgefragt.",
            ],
          },
          {
            heading: "Zwecke und Rechtsgrundlagen",
            paragraphs: [
              "Die Daten dienen zur Beantwortung von Anfragen sowie zur Prüfung der Verfügbarkeit und Vorbereitung eines möglichen Aufenthalts.",
              "Aufenthaltsanfragen können als vorvertragliche Maßnahme auf Anfrage der betroffenen Person nach Art. 6 Abs. 1 lit. b DSGVO verarbeitet werden. Die Rechtsgrundlage allgemeiner Anfragen muss vor Veröffentlichung geklärt werden. Formulardaten werden nicht für Werbung oder kommerzielle Mitteilungen verwendet.",
            ],
          },
          {
            heading: "Dienstleister und Empfänger",
            paragraphs: [
              "Die Website nutzt Vercel für das Hosting, Resend für den Versand von Anfragen und Cloudflare Turnstile als Spamschutz. Ihre Rollen, der Datenzugriff und die geltenden Schutzmaßnahmen müssen vor Veröffentlichung geprüft werden.",
              "Durch das Absenden wird nicht automatisch eine Buchungsplattform informiert. Mögliche internationale Datenübermittlungen und Schutzmaßnahmen müssen geprüft werden.",
            ],
          },
          {
            heading: "Speicherdauer",
            paragraphs: [
              "Anfragen werden so lange aufbewahrt, wie dies für die Bearbeitung oder aufgrund gesetzlicher Pflichten und möglicher Ansprüche notwendig ist. Konkrete Fristen sind noch zu dokumentieren.",
            ],
          },
          {
            heading: "Deine Rechte",
            paragraphs: [
              "Du kannst unter {PRIVACY_EMAIL} Auskunft, Berichtigung, Löschung, Datenübertragbarkeit oder Einschränkung verlangen sowie gegebenenfalls Widerspruch einlegen.",
              "Beschwerden können bei der spanischen Datenschutzbehörde (www.aepd.es) eingereicht werden.",
            ],
          },
          {
            heading: "Externe Dienste und Cookies",
            paragraphs: [
              "Karten und Sicherheitsprüfungen können externe Dienste verwenden. Einzelheiten stehen in der Cookie-Richtlinie.",
            ],
          },
        ],
      },
      cookies: {
        title: "Cookie-Richtlinie",
        description:
          "Informationen zu Cookies, ähnlichen Technologien und externen Diensten. Die endgültige Liste muss geprüft werden.",
        sections: [
          {
            heading: "Was sind Cookies?",
            paragraphs: [
              "Cookies und ähnliche Technologien speichern Informationen auf einem Gerät oder greifen darauf zu. Manche sind für einen gewünschten Dienst erforderlich, andere dienen Analyse oder Personalisierung.",
            ],
          },
          {
            heading: "Technisch notwendige Technologien",
            paragraphs: [
              "Die Website basiert auf Next.js und weiteren technischen Diensten. Bestimmte Speicherungen können für Sicherheit und Betrieb erforderlich sein. Die vollständige Liste und Laufzeiten müssen geprüft werden.",
            ],
          },
          {
            heading: "Drittanbieter",
            paragraphs: [
              "Die Website bindet Google Maps in den Standortbereichen und Cloudflare Turnstile im Anfrageformular ein. Diese Dienste können Verbindungen zu Dritten herstellen oder Geräteinformationen speichern bzw. abrufen; das tatsächliche Verhalten muss geprüft werden.",
              "Nicht erforderliche Dienste sind zu prüfen und gegebenenfalls bis zur gültigen Einwilligung zu blockieren.",
            ],
          },
          {
            heading: "Einwilligung und Auswahl",
            paragraphs: [
              "Bei nicht ausgenommenen Cookies müssen Ablehnen und Akzeptieren gleichwertig angeboten werden; die Wahl muss sich später ändern lassen. Bloßes Weitersurfen ist keine Einwilligung.",
              "Optionale Technologien dürfen nicht vor der notwendigen Einwilligung geladen werden.",
            ],
          },
          {
            heading: "Cookie-Inventar in Prüfung",
            paragraphs: [
              "Vor Veröffentlichung müssen Name, Anbieter, Zweck, Kategorie und Speicherdauer jeder Technologie erfasst werden.",
              "Ohne technische Prüfung darf keine Aussage getroffen werden, dass die Seite keine Drittanbieter-Cookies verwendet.",
            ],
          },
          {
            heading: "Cookies verwalten",
            paragraphs: [
              "Cookies lassen sich im Browser verwalten oder löschen. Werden optionale Cookies verwendet, muss auch ein Widerruf auf der Website möglich sein.",
            ],
          },
        ],
      },
    },
  },
  it: {
    kicker: "CASA ROCÍO · INFORMAZIONI LEGALI",
    backHome: "Torna a Casa Rocío",
    draftTitle: "Bozza da verificare.",
    draftDescription:
      "Mancano i dati del titolare e la revisione finale. Non pubblicare come informativa definitiva.",
    toConfirm: "[Da confermare]",
    notApplicable: "Non applicabile, previa conferma",
    onThisPage: "In questa pagina",
    related: "Altre pagine legali",
    pages: {
      notice: {
        title: "Note legali",
        description:
          "Informazioni sul titolare e sulle condizioni d’uso del sito di Casa Rocío.",
        sections: [
          {
            heading: "Titolare del sito",
            paragraphs: [
              "Titolare: {OWNER}. Identificativo fiscale: {TAX_ID}. Indirizzo di contatto: {ADDRESS}. E-mail: {EMAIL}.",
              "Iscrizione al registro, se pertinente: {REGISTER}. Numero di registrazione turistica dell’alloggio: {TOURISM}.",
            ],
          },
          {
            heading: "Finalità del sito",
            paragraphs: [
              "Il sito presenta l’appartamento turistico Casa Rocío, i servizi, la posizione e i dintorni e permette di chiedere informazioni su eventuali soggiorni.",
              "Una richiesta di disponibilità non costituisce una prenotazione confermata. Il proprietario deve confermare espressamente le condizioni.",
            ],
          },
          {
            heading: "Contenuti",
            paragraphs: [
              "Testi, fotografie e grafica sono tutelati dalle norme applicabili in materia di proprietà intellettuale. È vietato riutilizzarli senza autorizzazione.",
            ],
          },
          {
            heading: "Informazioni e link esterni",
            paragraphs: [
              "Ci impegniamo a mantenere aggiornati i contenuti, ma orari, prezzi e condizioni di terzi possono cambiare. Consulta le fonti ufficiali.",
              "I collegamenti a piattaforme, mappe e altri servizi rimandano a siti con condizioni e informative proprie.",
            ],
          },
          {
            heading: "Uso corretto",
            paragraphs: [
              "È vietato usare il sito illecitamente, inserire codice dannoso o interferire con il funzionamento.",
            ],
          },
          {
            heading: "Normativa applicabile",
            paragraphs: [
              "Si applicano le norme spagnole ed europee pertinenti, fatti salvi i diritti inderogabili dei consumatori.",
            ],
          },
        ],
      },
      privacy: {
        title: "Informativa sulla privacy",
        description:
          "Come trattiamo i dati forniti tramite le richieste relative a Casa Rocío e come esercitare i tuoi diritti.",
        sections: [
          {
            heading: "Titolare del trattamento",
            paragraphs: [
              "Titolare: {OWNER}. Indirizzo di contatto: {ADDRESS}. E-mail privacy: {PRIVACY_EMAIL}.",
            ],
          },
          {
            heading: "Dati raccolti",
            paragraphs: [
              "I moduli possono raccogliere nome e cognome, e-mail, telefono facoltativo, date del soggiorno, numero di ospiti e messaggio.",
              "Possono essere trattati dati tecnici minimi per proteggere il modulo dagli invii automatici. Non chiediamo dati di pagamento nel modulo.",
            ],
          },
          {
            heading: "Finalità e basi giuridiche",
            paragraphs: [
              "I dati servono a rispondere alle richieste e, per i soggiorni, a verificare la disponibilità e svolgere attività preliminari a un’eventuale prenotazione.",
              "Le richieste di soggiorno possono basarsi su misure precontrattuali richieste dall’interessato (art. 6, par. 1, lett. b RGPD). La base giuridica delle richieste generali va definita prima della pubblicazione. I dati del modulo non saranno utilizzati per inviare pubblicità o comunicazioni commerciali.",
            ],
          },
          {
            heading: "Fornitori e destinatari",
            paragraphs: [
              "Il sito utilizza Vercel per l’hosting, Resend per l’invio delle richieste e Cloudflare Turnstile per la protezione antispam. I loro ruoli, gli accessi ai dati e le garanzie applicabili devono essere verificati prima della pubblicazione.",
              "L’invio del modulo non comporta di per sé la comunicazione alle piattaforme di prenotazione. Vanno esaminati eventuali trasferimenti internazionali.",
            ],
          },
          {
            heading: "Conservazione",
            paragraphs: [
              "Le richieste sono conservate per il tempo necessario a rispondere e per gli ulteriori periodi imposti dalla legge o utili alla tutela dei diritti. I termini concreti restano da definire.",
            ],
          },
          {
            heading: "Diritti",
            paragraphs: [
              "Puoi chiedere accesso, rettifica, cancellazione, portabilità, limitazione e, ove previsto, opposizione scrivendo a {PRIVACY_EMAIL}.",
              "Puoi proporre reclamo all’autorità spagnola per la protezione dei dati (www.aepd.es).",
            ],
          },
          {
            heading: "Servizi esterni e cookie",
            paragraphs: [
              "Mappe e verifiche di sicurezza possono coinvolgere servizi esterni. Per le tecnologie di archiviazione consulta la Politica sui cookie.",
            ],
          },
        ],
      },
      cookies: {
        title: "Politica sui cookie",
        description:
          "Informazioni su cookie e servizi esterni. L’elenco definitivo richiede una verifica tecnica.",
        sections: [
          {
            heading: "Cosa sono i cookie",
            paragraphs: [
              "I cookie e tecnologie analoghe salvano o leggono informazioni su un dispositivo. Alcuni sono necessari al servizio richiesto; altri servono per analisi o personalizzazione.",
            ],
          },
          {
            heading: "Tecnologie tecniche",
            paragraphs: [
              "Il sito usa Next.js e servizi tecnici. Alcune funzioni di archiviazione possono essere strettamente necessarie per sicurezza e funzionamento. L’elenco effettivo deve essere verificato.",
            ],
          },
          {
            heading: "Servizi di terzi",
            paragraphs: [
              "Il sito integra Google Maps nelle sezioni sulla posizione e Cloudflare Turnstile nel modulo di richiesta. Questi servizi possono collegarsi a terzi o salvare e consultare dati sul dispositivo; occorre verificarne il comportamento effettivo.",
              "I servizi non indispensabili vanno verificati e, quando richiesto, bloccati fino al consenso valido.",
            ],
          },
          {
            heading: "Consenso e preferenze",
            paragraphs: [
              "Per cookie non esenti, accettazione e rifiuto devono avere pari evidenza e la scelta deve poter essere modificata. Continuare a navigare non costituisce consenso.",
              "Le tecnologie facoltative non devono essere caricate prima del consenso necessario.",
            ],
          },
          {
            heading: "Elenco da verificare",
            paragraphs: [
              "Prima della pubblicazione occorre indicare nome, fornitore, finalità, categoria e durata di ciascun cookie o tecnologia equivalente.",
              "Non si può dichiarare l’assenza di cookie di terzi senza una verifica del sito pubblicato.",
            ],
          },
          {
            heading: "Gestione dei cookie",
            paragraphs: [
              "Puoi gestire o eliminare i cookie dal browser. Per cookie facoltativi deve essere possibile revocare il consenso anche sul sito.",
            ],
          },
        ],
      },
    },
  },
  pt: {
    kicker: "CASA ROCÍO · INFORMAÇÃO LEGAL",
    backHome: "Voltar à Casa Rocío",
    draftTitle: "Versão em revisão.",
    draftDescription:
      "Faltam dados do titular e a validação final. Não publicar como versão definitiva.",
    toConfirm: "[Por confirmar]",
    notApplicable: "Não aplicável, após confirmação",
    onThisPage: "Nesta página",
    related: "Outras páginas legais",
    pages: {
      notice: {
        title: "Aviso legal",
        description:
          "Informações sobre o titular e as condições de utilização do site Casa Rocío.",
        sections: [
          {
            heading: "Titular do site",
            paragraphs: [
              "Titular: {OWNER}. Número de identificação fiscal: {TAX_ID}. Morada de contacto: {ADDRESS}. E-mail: {EMAIL}.",
              "Dados de registo, se aplicáveis: {REGISTER}. Número de registo turístico do alojamento: {TOURISM}.",
            ],
          },
          {
            heading: "Finalidade do site",
            paragraphs: [
              "Este site apresenta o apartamento turístico Casa Rocío, os equipamentos, a localização e a zona envolvente, permitindo enviar pedidos de informação sobre estadias.",
              "Um pedido de disponibilidade não constitui uma reserva confirmada. O proprietário deve confirmar expressamente as condições.",
            ],
          },
          {
            heading: "Conteúdos",
            paragraphs: [
              "Os textos, fotografias e outros elementos estão protegidos pelos direitos de propriedade intelectual aplicáveis. A utilização sem autorização não é permitida.",
            ],
          },
          {
            heading: "Informações e ligações externas",
            paragraphs: [
              "Procuramos manter as informações atualizadas, mas horários, preços e condições de terceiros podem mudar. Consulte as fontes oficiais.",
              "As ligações para plataformas de reservas, mapas e outros serviços conduzem a sites com políticas próprias.",
            ],
          },
          {
            heading: "Utilização responsável",
            paragraphs: [
              "Não é permitido utilizar o site para fins ilícitos, introduzir código malicioso ou interferir com o seu funcionamento.",
            ],
          },
          {
            heading: "Lei aplicável",
            paragraphs: [
              "Aplicam-se as normas espanholas e europeias relevantes, sem prejuízo dos direitos obrigatórios dos consumidores.",
            ],
          },
        ],
      },
      privacy: {
        title: "Política de privacidade",
        description:
          "Como tratamos os dados fornecidos em consultas sobre a Casa Rocío e como exercer os seus direitos.",
        sections: [
          {
            heading: "Responsável pelo tratamento",
            paragraphs: [
              "Responsável: {OWNER}. Morada de contacto: {ADDRESS}. E-mail de privacidade: {PRIVACY_EMAIL}.",
            ],
          },
          {
            heading: "Dados recolhidos",
            paragraphs: [
              "Os formulários podem recolher nome, e-mail, telefone opcional, datas pretendidas, número de hóspedes e mensagem.",
              "Podem também ser tratados dados técnicos limitados para proteger o formulário contra envios automáticos. Não solicitamos dados bancários neste formulário.",
            ],
          },
          {
            heading: "Finalidades e fundamentos jurídicos",
            paragraphs: [
              "Os dados permitem responder a consultas e, para estadias, verificar a disponibilidade e preparar uma eventual reserva.",
              "Os pedidos de estadia podem basear-se em diligências pré-contratuais solicitadas pelo titular dos dados (artigo 6.º, n.º 1, alínea b), do RGPD). O fundamento jurídico das consultas gerais deve ser definido antes da publicação. Os dados do formulário não serão utilizados para enviar publicidade ou comunicações comerciais.",
            ],
          },
          {
            heading: "Prestadores e destinatários",
            paragraphs: [
              "O site utiliza Vercel para alojamento, Resend para envio das consultas e Cloudflare Turnstile para proteção antispam. É necessário verificar as funções dos fornecedores, o acesso aos dados e as garantias aplicáveis antes de publicar.",
              "O envio do formulário não implica, por si só, comunicar dados a plataformas de reservas. Eventuais transferências internacionais devem ser avaliadas.",
            ],
          },
          {
            heading: "Conservação",
            paragraphs: [
              "Os pedidos são conservados pelo período necessário à resposta e, quando aplicável, ao cumprimento da lei ou à defesa de direitos. Os critérios concretos ainda devem ser definidos.",
            ],
          },
          {
            heading: "Direitos",
            paragraphs: [
              "Pode pedir acesso, retificação, apagamento, portabilidade, limitação e, quando aplicável, opor-se ao tratamento através de {PRIVACY_EMAIL}.",
              "Pode apresentar reclamação à autoridade espanhola de proteção de dados (www.aepd.es).",
            ],
          },
          {
            heading: "Serviços externos e cookies",
            paragraphs: [
              "Os mapas e os mecanismos de segurança podem usar serviços de terceiros. Consulte a Política de cookies para mais informações.",
            ],
          },
        ],
      },
      cookies: {
        title: "Política de cookies",
        description:
          "Informações sobre cookies e serviços externos. O inventário definitivo depende de auditoria.",
        sections: [
          {
            heading: "O que são cookies",
            paragraphs: [
              "As cookies e tecnologias semelhantes armazenam ou consultam informações num dispositivo. Algumas são necessárias para o serviço pedido; outras podem servir para análise ou personalização.",
            ],
          },
          {
            heading: "Tecnologias técnicas",
            paragraphs: [
              "O site utiliza Next.js e serviços técnicos. Alguns mecanismos podem ser essenciais para segurança e funcionamento. A lista exata e a duração devem ser verificadas.",
            ],
          },
          {
            heading: "Serviços de terceiros",
            paragraphs: [
              "O site integra Google Maps nas secções de localização e Cloudflare Turnstile no formulário. Estes serviços podem estabelecer ligações a terceiros ou armazenar e consultar dados no dispositivo; o funcionamento efetivo deve ser verificado.",
              "Os serviços não essenciais devem ser avaliados e, quando aplicável, bloqueados até existir consentimento válido.",
            ],
          },
          {
            heading: "Consentimento e escolhas",
            paragraphs: [
              "Quando existirem cookies não isentas, aceitar e rejeitar devem estar ao mesmo nível de destaque e a decisão deve poder ser alterada. A simples navegação não constitui consentimento.",
              "As tecnologias opcionais não devem ser carregadas antes do consentimento necessário.",
            ],
          },
          {
            heading: "Inventário por verificar",
            paragraphs: [
              "Antes da publicação deve indicar-se o nome, fornecedor, finalidade, categoria e duração de cada cookie ou tecnologia equivalente.",
              "Não se deve afirmar que não existem cookies de terceiros sem verificar o site publicado.",
            ],
          },
          {
            heading: "Como gerir cookies",
            paragraphs: [
              "Pode gerir ou apagar cookies nas definições do navegador. Para cookies opcionais deve existir também uma forma de retirar o consentimento no site.",
            ],
          },
        ],
      },
    },
  },
  nl: {
    kicker: "CASA ROCÍO · JURIDISCHE INFORMATIE",
    backHome: "Terug naar Casa Rocío",
    draftTitle: "Concept ter controle.",
    draftDescription:
      "De gegevens van de eigenaar en een eindcontrole ontbreken nog. Niet publiceren als definitief beleid.",
    toConfirm: "[Nog te bevestigen]",
    notApplicable: "Niet van toepassing, na bevestiging",
    onThisPage: "Op deze pagina",
    related: "Andere juridische pagina’s",
    pages: {
      notice: {
        title: "Juridische informatie",
        description:
          "Gegevens van de beheerder en voorwaarden voor het gebruik van de website van Casa Rocío.",
        sections: [
          {
            heading: "Beheerder van de website",
            paragraphs: [
              "Beheerder: {OWNER}. Fiscaal identificatienummer: {TAX_ID}. Contactadres: {ADDRESS}. E-mail: {EMAIL}.",
              "Registratiegegevens, indien van toepassing: {REGISTER}. Toeristisch registratienummer van de accommodatie: {TOURISM}.",
            ],
          },
          {
            heading: "Doel van de website",
            paragraphs: [
              "Deze website informeert over vakantieappartement Casa Rocío, de voorzieningen, ligging en omgeving en biedt de mogelijkheid informatie over een verblijf aan te vragen.",
              "Een beschikbaarheidsaanvraag is geen bevestigde reservering. De eigenaar moet de voorwaarden uitdrukkelijk bevestigen.",
            ],
          },
          {
            heading: "Inhoud",
            paragraphs: [
              "Teksten, foto’s en illustraties zijn beschermd door de toepasselijke intellectuele-eigendomsrechten. Gebruik zonder toestemming is niet toegestaan.",
            ],
          },
          {
            heading: "Informatie en externe links",
            paragraphs: [
              "We streven naar actuele informatie, maar openingstijden, tarieven en voorwaarden van derden kunnen veranderen. Controleer officiële bronnen.",
              "Links naar boekingsplatforms, kaarten en andere diensten leiden naar websites met eigen voorwaarden en privacyverklaringen.",
            ],
          },
          {
            heading: "Verantwoord gebruik",
            paragraphs: [
              "Het is niet toegestaan de website onrechtmatig te gebruiken, schadelijke code toe te voegen of de werking te verstoren.",
            ],
          },
          {
            heading: "Toepasselijk recht",
            paragraphs: [
              "De toepasselijke Spaanse en Europese regels gelden, met behoud van dwingende consumentenrechten.",
            ],
          },
        ],
      },
      privacy: {
        title: "Privacyverklaring",
        description:
          "Hoe wij omgaan met gegevens uit vragen over Casa Rocío en hoe je je rechten kunt uitoefenen.",
        sections: [
          {
            heading: "Verwerkingsverantwoordelijke",
            paragraphs: [
              "Verantwoordelijke: {OWNER}. Contactadres: {ADDRESS}. E-mail voor privacyvragen: {PRIVACY_EMAIL}.",
            ],
          },
          {
            heading: "Welke gegevens verzamelen we?",
            paragraphs: [
              "Formulieren kunnen naam, e-mailadres, optioneel telefoonnummer, gewenste verblijfsdata, aantal gasten en bericht verzamelen.",
              "Beperkte technische gegevens kunnen worden verwerkt om het formulier tegen automatische berichten te beschermen. In dit formulier vragen we geen betaalgegevens.",
            ],
          },
          {
            heading: "Doeleinden en rechtsgronden",
            paragraphs: [
              "De gegevens dienen om vragen te beantwoorden en, bij een verblijf, de beschikbaarheid te controleren en een mogelijke boeking voor te bereiden.",
              "Een verblijfsaanvraag kan worden verwerkt als precontractuele stap op verzoek van de betrokkene (artikel 6 lid 1 onder b AVG). De rechtsgrond voor algemene vragen moet vóór publicatie worden vastgesteld. Formuliergegevens worden niet gebruikt om reclame of commerciële berichten te versturen.",
            ],
          },
          {
            heading: "Dienstverleners en ontvangers",
            paragraphs: [
              "De website gebruikt Vercel voor hosting, Resend voor het versturen van aanvragen en Cloudflare Turnstile voor spambescherming. Hun rollen, toegang tot gegevens en toepasselijke waarborgen moeten vóór publicatie worden gecontroleerd.",
              "Het versturen van een formulier betekent niet automatisch dat gegevens met boekingsplatforms worden gedeeld. Internationale doorgiften en waarborgen moeten worden beoordeeld.",
            ],
          },
          {
            heading: "Bewaartermijn",
            paragraphs: [
              "We bewaren vragen zolang nodig voor beantwoording en, waar van toepassing, om aan wettelijke verplichtingen te voldoen of aanspraken te behandelen. Concrete termijnen moeten nog worden vastgesteld.",
            ],
          },
          {
            heading: "Jouw rechten",
            paragraphs: [
              "Je kunt via {PRIVACY_EMAIL} verzoeken om inzage, rectificatie, verwijdering, overdraagbaarheid, beperking of, waar van toepassing, bezwaar maken.",
              "Je kunt een klacht indienen bij de Spaanse gegevensbeschermingsautoriteit (www.aepd.es).",
            ],
          },
          {
            heading: "Externe diensten en cookies",
            paragraphs: [
              "Kaarten en beveiligingscontroles kunnen diensten van derden gebruiken. In het cookiebeleid lees je meer over eventuele opslagtechnologieën.",
            ],
          },
        ],
      },
      cookies: {
        title: "Cookiebeleid",
        description:
          "Informatie over cookies en externe diensten. De definitieve inventaris vereist een technische controle.",
        sections: [
          {
            heading: "Wat zijn cookies?",
            paragraphs: [
              "Cookies en vergelijkbare technieken slaan informatie op een apparaat op of lezen deze uit. Sommige zijn nodig voor een gevraagde dienst; andere kunnen dienen voor analyse of personalisatie.",
            ],
          },
          {
            heading: "Technisch noodzakelijke technieken",
            paragraphs: [
              "De website gebruikt Next.js en technische diensten. Sommige opslag kan nodig zijn voor veiligheid en werking. De exacte lijst en bewaartermijnen moeten worden gecontroleerd.",
            ],
          },
          {
            heading: "Diensten van derden",
            paragraphs: [
              "De website bevat Google Maps in de locatieonderdelen en Cloudflare Turnstile in het aanvraagformulier. Deze diensten kunnen verbinding maken met derden en gegevens op het apparaat opslaan of uitlezen; het daadwerkelijke gedrag moet worden gecontroleerd.",
              "Niet-noodzakelijke diensten moeten worden beoordeeld en zo nodig geblokkeerd totdat geldige toestemming is verkregen.",
            ],
          },
          {
            heading: "Toestemming en keuzes",
            paragraphs: [
              "Bij niet-vrijgestelde cookies moeten accepteren en weigeren even duidelijk worden aangeboden en moet de keuze later aanpasbaar zijn. Alleen verder surfen is geen geldige toestemming.",
              "Optionele technieken mogen niet worden geladen voordat de vereiste toestemming is gegeven.",
            ],
          },
          {
            heading: "Inventaris nog te controleren",
            paragraphs: [
              "Vóór publicatie moeten naam, aanbieder, doel, categorie en bewaartermijn van elke cookie of vergelijkbare techniek worden vastgelegd.",
              "Zonder controle van de live website mag niet worden beweerd dat er geen cookies van derden zijn.",
            ],
          },
          {
            heading: "Cookies beheren",
            paragraphs: [
              "Je kunt cookies beheren of verwijderen via je browser. Bij optionele cookies moet toestemming ook via de website kunnen worden ingetrokken.",
            ],
          },
        ],
      },
    },
  },
  pl: {
    kicker: "CASA ROCÍO · INFORMACJE PRAWNE",
    backHome: "Wróć na stronę Casa Rocío",
    draftTitle: "Wersja robocza.",
    draftDescription:
      "Brakuje danych właściciela oraz końcowej weryfikacji. Nie należy traktować tego tekstu jako opublikowanej polityki.",
    toConfirm: "[Do potwierdzenia]",
    notApplicable: "Nie dotyczy, jeśli właściciel to potwierdzi",
    onThisPage: "Na tej stronie",
    related: "Pozostałe informacje prawne",
    pages: {
      notice: {
        title: "Informacje prawne",
        description:
          "Informacje o właścicielu witryny Casa Rocío oraz zasadach korzystania z serwisu.",
        sections: [
          {
            heading: "Właściciel witryny",
            paragraphs: [
              "Właściciel: {OWNER}. Numer identyfikacji podatkowej: {TAX_ID}. Adres do korespondencji: {ADDRESS}. Adres e-mail: {EMAIL}.",
              "Dane rejestrowe, jeśli są wymagane: {REGISTER}. Numer rejestracyjny obiektu turystycznego: {TOURISM}.",
            ],
          },
          {
            heading: "Cel witryny",
            paragraphs: [
              "Strona przedstawia apartament wakacyjny Casa Rocío, jego wyposażenie, lokalizację oraz okolicę i umożliwia przesyłanie zapytań dotyczących pobytu.",
              "Zapytanie o dostępność nie oznacza potwierdzenia rezerwacji. Przed zawarciem umowy właściciel musi odpowiedzieć na zapytanie i wyraźnie potwierdzić warunki pobytu.",
            ],
          },
          {
            heading: "Korzystanie z treści",
            paragraphs: [
              "Teksty, zdjęcia, grafiki i inne materiały są chronione odpowiednimi przepisami dotyczącymi własności intelektualnej. Ich kopiowanie lub wykorzystywanie bez wymaganej zgody nie jest dozwolone.",
            ],
          },
          {
            heading: "Informacje i odnośniki zewnętrzne",
            paragraphs: [
              "Dokładamy starań, aby informacje były aktualne, jednak usługi, godziny otwarcia, ceny i warunki podmiotów trzecich mogą się zmieniać. Należy sprawdzać je na oficjalnych stronach.",
              "Odnośniki do platform rezerwacyjnych, map i innych usług prowadzą do zewnętrznych serwisów, które mają własne zasady korzystania i polityki prywatności.",
            ],
          },
          {
            heading: "Odpowiedzialne korzystanie",
            paragraphs: [
              "Zabrania się korzystania z witryny w celach niezgodnych z prawem, wprowadzania złośliwego kodu oraz zakłócania jej działania.",
            ],
          },
          {
            heading: "Prawo właściwe",
            paragraphs: [
              "Do witryny zastosowanie mają odpowiednie przepisy prawa hiszpańskiego i Unii Europejskiej, bez uszczerbku dla bezwzględnie obowiązujących praw konsumentów.",
            ],
          },
        ],
      },
      privacy: {
        title: "Polityka prywatności",
        description:
          "Wyjaśniamy, jakie dane zbieramy podczas przesyłania zapytań dotyczących Casa Rocío, w jakim celu je wykorzystujemy i jak można skorzystać ze swoich praw.",
        sections: [
          {
            heading: "Administrator danych osobowych",
            paragraphs: [
              "Administrator: {OWNER}. Adres kontaktowy: {ADDRESS}. Adres e-mail do spraw prywatności: {PRIVACY_EMAIL}.",
            ],
          },
          {
            heading: "Jakie dane otrzymujemy",
            paragraphs: [
              "Za pośrednictwem formularzy możemy otrzymywać imię i nazwisko, adres e-mail, opcjonalny numer telefonu, daty pobytu, liczbę gości oraz treść przesłanej wiadomości.",
              "Przetwarzamy również niezbędne dane techniczne służące zabezpieczeniu formularza i ochronie przed automatycznym wysyłaniem wiadomości. Formularz nie służy do zbierania danych bankowych.",
            ],
          },
          {
            heading: "Cel i podstawa prawna przetwarzania",
            paragraphs: [
              "Dane wykorzystujemy do odpowiadania na zapytania oraz, w przypadku zapytań o pobyt, do sprawdzenia dostępności i podjęcia działań poprzedzających ewentualną rezerwację.",
              "Obsługa zapytania o pobyt może opierać się na działaniach podejmowanych na żądanie osoby, której dane dotyczą, przed zawarciem umowy (art. 6 ust. 1 lit. b RODO). Podstawę prawną zapytań ogólnych należy określić przed publikacją. Dane z formularza nie będą wykorzystywane do wysyłania reklam ani wiadomości marketingowych.",
            ],
          },
          {
            heading: "Dostawcy usług i odbiorcy danych",
            paragraphs: [
              "Witryna korzysta z Vercel do hostingu, Resend do wysyłania zapytań oraz Cloudflare Turnstile do ochrony antyspamowej. Zakres ich ról, dostępu do danych i stosowane zabezpieczenia należy zweryfikować przed opublikowaniem tej polityki.",
              "Samo wysłanie formularza nie powinno skutkować przekazaniem danych platformom rezerwacyjnym, chyba że będzie to uzasadnione i uprzednio zakomunikowane. Należy sprawdzić możliwość przekazywania danych poza Europejski Obszar Gospodarczy oraz odpowiednie zabezpieczenia.",
            ],
          },
          {
            heading: "Okres przechowywania danych",
            paragraphs: [
              "Zapytania będą przechowywane przez czas niezbędny do udzielenia odpowiedzi, a w stosownych przypadkach przez okres wymagany przepisami lub potrzebny do dochodzenia i obrony roszczeń. Przed publikacją należy udokumentować dokładny okres lub kryterium jego ustalania.",
            ],
          },
          {
            heading: "Prawa osób i składanie skarg",
            paragraphs: [
              "Możesz żądać dostępu do swoich danych, ich sprostowania, usunięcia, przeniesienia lub ograniczenia przetwarzania, a także wnieść sprzeciw, gdy ma to zastosowanie. W tym celu napisz na adres {PRIVACY_EMAIL}.",
              "Jeżeli uważasz, że Twoje prawa nie zostały należycie uwzględnione, możesz złożyć skargę do hiszpańskiego organu ochrony danych osobowych, Agencia Española de Protección de Datos (www.aepd.es).",
            ],
          },
          {
            heading: "Usługi zewnętrzne i pliki cookie",
            paragraphs: [
              "Podczas korzystania z map lub mechanizmów weryfikacji mogą działać usługi zewnętrzne. Ich funkcjonowanie i ewentualne zapisywanie informacji na urządzeniu opisano w Polityce plików cookie.",
            ],
          },
        ],
      },
      cookies: {
        title: "Polityka plików cookie",
        description:
          "Informacje o technologiach przechowywania danych i usługach zewnętrznych wykorzystywanych w Casa Rocío. Przed publikacją konieczna jest weryfikacja pełnej listy tych technologii.",
        sections: [
          {
            heading: "Czym są pliki cookie",
            paragraphs: [
              "Pliki cookie i podobne technologie umożliwiają zapisywanie informacji na urządzeniu lub uzyskiwanie do nich dostępu. Niektóre są niezbędne do świadczenia żądanej usługi, inne mogą służyć analizie, personalizacji lub innym celom.",
            ],
          },
          {
            heading: "Technologie niezbędne do działania strony",
            paragraphs: [
              "Witryna korzysta z Next.js oraz usług technicznych. Niektóre technologie mogą być ściśle niezbędne do zapewnienia bezpieczeństwa, nawigacji i prawidłowego działania. Dokładną listę plików cookie, dostawców i okresów przechowywania należy potwierdzić podczas audytu.",
            ],
          },
          {
            heading: "Usługi podmiotów trzecich",
            paragraphs: [
              "Strona korzysta z Google Maps w sekcjach lokalizacji i Cloudflare Turnstile w formularzu. Usługi te mogą łączyć się z podmiotami trzecimi oraz zapisywać lub odczytywać dane na urządzeniu; ich rzeczywiste działanie wymaga weryfikacji.",
              "Przed uruchomieniem zasobów, które nie są niezbędne do korzystania ze strony, należy sprawdzić, czy wymagają zgody, a jeśli tak, zablokować ich ładowanie do czasu jej uzyskania.",
            ],
          },
          {
            heading: "Zgoda i preferencje",
            paragraphs: [
              "Jeśli stosowane są pliki cookie niewyłączone z wymogu zgody, witryna musi udostępniać równie widoczne opcje ich akceptacji i odrzucenia oraz umożliwiać późniejszą zmianę decyzji. Samo dalsze przeglądanie strony nie oznacza ważnej zgody.",
              "Opcjonalne technologie nie mogą być uruchamiane przed uzyskaniem wymaganej zgody.",
            ],
          },
          {
            heading: "Lista technologii wymagająca weryfikacji",
            paragraphs: [
              "Przed publikacją tej polityki należy sporządzić zweryfikowaną listę zawierającą nazwę, dostawcę, cel, kategorię i czas przechowywania każdego pliku cookie lub równoważnej technologii.",
              "Nie należy deklarować, że witryna nie korzysta z plików cookie podmiotów trzecich bez sprawdzenia tego w przeglądarce i w uruchomionych usługach.",
            ],
          },
          {
            heading: "Jak zarządzać plikami cookie",
            paragraphs: [
              "Plikami cookie można zarządzać lub usuwać je w ustawieniach przeglądarki. W przypadku opcjonalnych technologii wycofanie zgody powinno być możliwe również bezpośrednio na stronie.",
            ],
          },
        ],
      },
    },
  },
};
