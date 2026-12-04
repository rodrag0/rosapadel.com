import type { Language } from "./siteCopy";

export type MarketCode = "MX" | "DE" | "ES" | "AR";
export type MarketPage = {
  code: MarketCode; path: string; locale: string; language: Language; name: string;
  title: string; description: string; heading: string; intro: string; cta: string; watch: string;
  proofTitle: string; proofBody: string; proofCaption: string;
  workflowTitle: string; steps: { title: string; body: string }[];
  productsTitle: string; vision: string; portable: string; events: string; scope: string;
  faqTitle: string; faqs: { question: string; answer: string }[];
  enquiryTitle: string; enquiryBody: string;
  form: { market: string; city: string; courts: string; optional: string; other: string; required: string; courtsError: string; submit: string; successTitle: string; successBody: string };
};

export const INVICTO_PREVIEW = "https://cloud.rosapadel.com/media/invicto-20261025/preview-a2ab3377007c.mp4";
export const INVICTO_POSTER = "https://cloud.rosapadel.com/media/invicto-20261025/poster-b5238bdc7f05.webp";
export const marketNames: Record<MarketCode, string> = { MX: "México", DE: "Deutschland", ES: "España", AR: "Argentina" };

export function localizedMarketNames(language: Language): Record<MarketCode, string> {
  return {
    en: { MX: "Mexico", DE: "Germany", ES: "Spain", AR: "Argentina" },
    es: { MX: "México", DE: "Alemania", ES: "España", AR: "Argentina" },
    de: { MX: "Mexiko", DE: "Deutschland", ES: "Spanien", AR: "Argentinien" },
  }[language];
}

export const marketPages: MarketPage[] = [
  {
    code: "MX", path: "/es/mexico", locale: "es-MX", language: "es", name: "México",
    title: "Marcador para canchas de pádel en México | rosa Padel",
    description: "Conoce rosa Vision para marcador, video y repeticiones en cancha. Mira un punto real en Invicto Pádel y solicita una demo para tu club en México.",
    heading: "Marcador y video para canchas de pádel en México",
    intro: "El punto lo marcan los jugadores. Rosa lo muestra en cancha. Con rosa Vision, el marcador, el video y las repeticiones forman parte de una misma experiencia para tu club.",
    cta: "Solicitar una demo para mi club", watch: "Ver un punto en Invicto Pádel",
    proofTitle: "Un punto real. En Invicto Pádel.",
    proofBody: "Este fragmento muestra juego grabado en Invicto Pádel, México; no es una transmisión en vivo. La fotografía de la instalación muestra el marcador en cancha. Para conocer los controles de replay, las transmisiones y el análisis, explora Vision o solicita una demo.",
    proofCaption: "Invicto Pádel, México · 25 de octubre de 2026 · Fragmento grabado de 27 segundos",
    workflowTitle: "Del primer punto a volver a verlo",
    steps: [
      { title: "Los jugadores llevan el marcador", body: "En una cancha equipada, el pad o los controles autorizados del teléfono registran el punto. La pantalla muestra puntos, juegos y sets. Las cámaras no deciden el resultado por sí solas." },
      { title: "Piden revisar una jugada", body: "En una cancha Vision con replay habilitado, los jugadores pueden solicitar una repetición y revisarla en la TV con controles de video. Es una herramienta de revisión, no arbitraje automático. La disponibilidad del gesto depende de la instalación." },
      { title: "El público sigue el partido", body: "Un livestream autorizado puede mostrar el partido y el marcador a los espectadores, sin darles control sobre la cancha. El resultado mostrado es el último recibido; no está sincronizado con el instante captado por la cámara. Ver el partido después requiere una grabación guardada y subida." },
    ],
    productsTitle: "La configuración que necesita tu club",
    vision: "Marcador en vivo, transmisiones con resultado en pantalla, grabación, replay y análisis con IA. Vision es nuestro sistema principal; las herramientas de coaching están integradas.",
    portable: "La alternativa para llevar puntos, juegos y sets en un marcador LED con pads inalámbricos y operación sin internet. No incluye cámara, video ni gestión de eventos.",
    events: "Explora torneos, ligas y Americanos. El avance automático depende de los resultados oficiales y sus reglas de confirmación; en Americanos, el organizador registra los resultados.",
    scope: "Vision está en preventa. El análisis requiere una grabación elegible, procesamiento, calibración e identificación de jugadores. La disponibilidad de cada función y la configuración de tu cancha se revisan en la propuesta.",
    faqTitle: "Antes de equipar tus canchas",
    faqs: [
      { question: "¿El marcador cuenta los puntos automáticamente?", answer: "No se presenta como conteo autónomo por cámara. Los jugadores registran los puntos con pads o controles autorizados; el sistema actualiza el marcador y aplica las reglas de puntuación configuradas." },
      { question: "¿Qué necesita una cancha para usar Vision?", answer: "Para revisar la configuración necesitamos conocer tu ciudad, el número de canchas, la ubicación de las pantallas, la alimentación y la conectividad. El montaje, la cámara y las funciones de video se confirman para tu instalación; no prometemos compatibilidad sin revisarla." },
      { question: "¿Puedo ver el partido después?", answer: "Cuando se habilita y guarda una grabación, los participantes vinculados pueden encontrarla en Mis partidos una vez que termine de subirse y mientras el acceso siga disponible. El modo livestream con VAR por sí solo no guarda necesariamente el partido completo." },
      { question: "¿Cuál es el precio y cuándo pueden instalar en mi ciudad?", answer: "Solicita una demo e indica la ciudad y cuántas canchas quieres equipar. El equipo comercial debe confirmar alcance, precio, entrega, instalación y soporte para tu caso. No publicamos una tarifa ni un plazo universal para México." },
    ],
    enquiryTitle: "Hablemos de tu club en México.",
    enquiryBody: "Cuéntanos en qué ciudad está tu club y cuántas canchas quieres equipar. Puedes corregir el país en el formulario. Revisaremos contigo el alcance antes de preparar una propuesta.",
    form: { market: "País del club", city: "Ciudad del club", courts: "Número de canchas", optional: "Opcional", other: "Otro país", required: "Completa este campo obligatorio.", courtsError: "Indica entre 1 y 1,000 canchas, o deja el campo vacío.", submit: "Solicitar una demo", successTitle: "Recibimos tu solicitud de demo.", successBody: "Gracias. El equipo de ROSA revisará los datos de tu club y te contactará para los siguientes pasos." },
  },
  {
    code: "DE", path: "/de/deutschland", locale: "de-DE", language: "de", name: "Deutschland",
    title: "Digitale Anzeigetafel für Padelplätze in Deutschland | rosa Padel",
    description: "Spielstand, Videoaufzeichnung und Spieler-Replay für deine Padelanlage. Sieh ROSA im echten Court-Einsatz in Mexiko und frage eine Demo für deinen Club an.",
    heading: "Digitale Anzeigetafel für Padelplätze in Deutschland",
    intro: "Ein gut lesbarer Spielstand am Court. Video zum Wiederansehen. Rosa Vision verbindet beides mit der Spieler-App. Für deine Padelanlage klären wir zuerst, welche Ausstattung und Funktionen zu den vorhandenen Plätzen passen.",
    cta: "Demo für meine Anlage anfragen", watch: "Aufzeichnung aus Mexiko ansehen",
    proofTitle: "Echter Court-Einsatz. In Mexiko.",
    proofBody: "Die Aufnahme stammt von Invicto Pádel in Mexiko und zeigt aufgezeichnetes Spiel, keinen aktuellen Livestream. Auf dem separaten Installationsfoto ist die ROSA-Anzeige am Court zu sehen. Das Material ist eine Produktdemonstration, keine Referenz für eine Installation in Deutschland.",
    proofCaption: "Invicto Pádel, Mexiko · Aufnahme vom 25. Oktober 2026 · 27 Sekunden",
    workflowTitle: "Was Spieler und Zuschauer bedienen",
    steps: [
      { title: "Die Spieler tragen den Punkt ein", body: "Mit Pads oder freigegebenen Smartphone-Steuerungen erfassen die Spieler den Punkt. ROSA aktualisiert Punkte, Spiele und Sätze auf der Anzeige. Die Kamera zählt den Spielstand nicht eigenständig." },
      { title: "Eine Szene am TV prüfen", body: "Auf einem dafür eingerichteten Vision-Court können Spieler eine Wiederholung anfordern und am TV prüfen. Verfügbare Gesten hängen von der installierten Konfiguration ab. Replay ist eine Review-Hilfe, kein automatischer Schiedsrichter." },
      { title: "Von außen zuschauen", body: "Ein freigegebener Livestream zeigt das Spiel und den zuletzt empfangenen Spielstand, ohne Court-Steuerrechte zu vergeben. Der Score ist nicht zeitgleich mit dem Kamerabild synchronisiert. Späteres Ansehen setzt eine gespeicherte, hochgeladene Aufnahme voraus." },
    ],
    productsTitle: "Welche Ausstattung passt zur Anlage?",
    vision: "Unser Hauptsystem verbindet Spielstand, Livestream mit Score, Aufzeichnung, Replay und KI-Analyse. Coaching-Werkzeuge sind in Vision integriert.",
    portable: "Die Alternative für einen mobilen LED-Spielstand mit kabellosen Pads und Betrieb ohne Internet. Portable ist auf das Scoring ausgerichtet; Kamera, Video und Eventverwaltung gehören nicht dazu.",
    events: "Turniere und Ligen können nach bestätigten offiziellen Ergebnissen automatisch fortschreiten. Die jeweiligen Melde- und Bestätigungsregeln bleiben maßgeblich; bei Americanos trägt der Organisator die Ergebnisse ein.",
    scope: "Vision ist im Vorverkauf. Analyse setzt geeignete Aufnahmen, abgeschlossene Verarbeitung, Court-Kalibrierung und Spielerzuordnung voraus. Ausstattung und Funktionsumfang werden für deine Anlage geklärt.",
    faqTitle: "Fragen vor der Ausstattung deiner Anlage",
    faqs: [
      { question: "Was braucht ein bestehender Padelplatz?", answer: "Für die Planung prüfen wir Bildschirmposition, Kameramontage, Stromversorgung und Netzwerk. Nenne uns Standort und Anzahl der Plätze. Welche Komponenten und Videooptionen passen, wird für die konkrete Anlage geklärt, nicht pauschal versprochen." },
      { question: "Zählt die Anzeigetafel selbstständig?", answer: "Die Spieler geben Punkte über Pads oder autorisierte Steuerungen ein. ROSA aktualisiert den Spielstand nach den eingestellten Regeln. Das ist keine Zusage für kamerabasiertes autonomes Scoring oder automatische Linienentscheidungen." },
      { question: "Kann ich eine Installation in Deutschland ansehen?", answer: "Auf dieser Seite zeigen wir eine Installation in Mexiko. Das Impressum nennt eine Kontaktadresse in Heilbronn, keine deutsche Court-Referenz. Frage uns nach einer passenden Referenz und der möglichen Umsetzung für deinen Standort." },
      { question: "Wie bekomme ich ein Angebot für Deutschland?", answer: "Frage eine Demo an und nenne Stadt und Anzahl der Plätze. Preis, Lieferumfang, mögliche Installation und Support müssen für das Projekt bestätigt werden. Auf dieser Seite wird weder ein pauschaler Preis noch ein bundesweiter Liefer- oder Servicetermin zugesagt." },
    ],
    enquiryTitle: "Sprechen wir über deine Padelanlage.",
    enquiryBody: "Nenne uns den Standort und die Anzahl deiner Plätze. Du kannst das Land im Formular korrigieren. Gemeinsam klären wir Ausstattung und nächsten Schritt, bevor ein Angebot entsteht.",
    form: { market: "Land der Anlage", city: "Stadt der Anlage", courts: "Anzahl der Padelplätze", optional: "Optional", other: "Anderes Land", required: "Bitte fülle dieses Pflichtfeld aus.", courtsError: "Gib 1 bis 1.000 Plätze an oder lass das Feld leer.", submit: "Demo anfragen", successTitle: "Deine Demo-Anfrage ist eingegangen.", successBody: "Danke. Das ROSA-Team prüft die Angaben zur Anlage und meldet sich für die nächsten Schritte." },
  },
  {
    code: "ES", path: "/es/espana", locale: "es-ES", language: "es", name: "España",
    title: "Marcador para pistas de pádel en España | rosa Padel",
    description: "Marcador, vídeo y repeticiones solicitadas por los jugadores en pistas equipadas con rosa Vision. Conoce el sistema y solicita una demo para tu club en España.",
    heading: "Marcador y vídeo para pistas de pádel en España",
    intro: "El resultado, a la vista. Una jugada dudosa, de vuelta en la TV. En una pista equipada con rosa Vision, los jugadores llevan el marcador y pueden solicitar una repetición sin convertir cada punto en una interrupción de la mesa de control.",
    cta: "Solicitar una demo para mi club", watch: "Ver una grabación real",
    proofTitle: "Así se ve desde una pista real.",
    proofBody: "El fragmento está grabado en Invicto Pádel, México. La fotografía muestra una instalación ROSA con marcador en pista. Es una demostración de producto, no una emisión en directo ni una referencia de instalación en España. El uso del replay se revisa por separado para cada pista equipada.",
    proofCaption: "Invicto Pádel, México · Grabación del 25 de octubre de 2026 · Fragmento de 27 segundos",
    workflowTitle: "Anotar, revisar y volver a ver",
    steps: [
      { title: "Anotar desde la pista", body: "Los jugadores registran los puntos mediante pads o controles autorizados del móvil. ROSA actualiza el marcador y las reglas de puntuación configuradas; no se presenta como conteo autónomo por cámara." },
      { title: "Pedir una repetición", body: "En una pista Vision con replay habilitado, los jugadores pueden solicitar una jugada para verla en la TV y usar sus controles de revisión. La disponibilidad del gesto depende de la instalación. No es un sistema de arbitraje automático." },
      { title: "Seguir el partido fuera de la pista", body: "La visualización pública o compartida de un directo es distinta del VAR de la TV y no da permisos de control. El resultado mostrado es el último recibido, no un marcador sincronizado con el instante de captura del vídeo. Volver a verlo después requiere una grabación guardada y subida." },
    ],
    productsTitle: "Una pista conectada o un marcador portátil",
    vision: "Vision es el sistema principal: marcador, directo con resultado en pantalla, grabación, replay y análisis con IA. Las herramientas de coaching forman parte de Vision y de la experiencia de los jugadores.",
    portable: "Un marcador LED con pads inalámbricos para llevar puntos, juegos y sets sin internet. Portable es la alternativa centrada en el marcador; no incluye cámara, vídeo ni gestión de eventos.",
    events: "Los torneos y las ligas pueden avanzar automáticamente después de los resultados oficiales y sus confirmaciones. Los resultados provisionales no sustituyen esa validación. En Americanos, el organizador registra los resultados.",
    scope: "Vision está en preventa. Las funciones de análisis necesitan una grabación elegible, procesamiento, calibración e identificación de jugadores. Antes de equipar una pista se confirma su configuración y el alcance de las funciones.",
    faqTitle: "Lo que conviene resolver para tu club",
    faqs: [
      { question: "¿Quién solicita el replay y desde dónde?", answer: "Los jugadores pueden solicitar una repetición en una pista habilitada; no es una función reservada al árbitro. Se revisa en la TV con controles de vídeo. Las formas de activarla y cerrarla dependen de la versión y los controles disponibles en esa instalación." },
      { question: "¿La repetición decide quién gana el punto?", answer: "No. Permite revisar una jugada y tomar una decisión; no se promete detección automática de líneas ni arbitraje por cámara. El registro del resultado sigue siendo una acción de los jugadores o de quien tenga autorización." },
      { question: "¿Los jugadores pueden guardar y revisar sus partidos?", answer: "Si se habilita y guarda una grabación, los participantes vinculados podrán encontrarla en Mis partidos cuando termine de subirse y mientras conserven acceso. Un directo con VAR por sí solo no garantiza conservar el partido completo." },
      { question: "¿Qué hay que confirmar antes de instalar en nuestras pistas?", answer: "Indica la localidad y el número de pistas. Se revisan pantallas, cámara, corriente, red y las funciones de vídeo solicitadas. El equipo comercial debe confirmar precio, entrega, instalación y soporte para el club; no publicamos un plazo ni una tarifa general para España." },
    ],
    enquiryTitle: "Hablemos de las pistas de tu club.",
    enquiryBody: "Indica dónde está el club y cuántas pistas quieres equipar. Puedes corregir el país del formulario. Revisaremos la configuración y las funciones que necesitas antes de concretar una propuesta.",
    form: { market: "País del club", city: "Localidad del club", courts: "Número de pistas", optional: "Opcional", other: "Otro país", required: "Completa este campo obligatorio.", courtsError: "Indica entre 1 y 1.000 pistas, o deja el campo vacío.", submit: "Solicitar una demo", successTitle: "Hemos recibido tu solicitud de demo.", successBody: "Gracias. El equipo de ROSA revisará los datos del club y se pondrá en contacto contigo para los siguientes pasos." },
  },
  {
    code: "AR", path: "/es/argentina", locale: "es-AR", language: "es", name: "Argentina",
    title: "Marcador para canchas de pádel en Argentina | rosa Padel",
    description: "Conocé rosa Vision y Portable para tu club: marcador, video y replay según la configuración. Mirá una demostración real y pedí una propuesta para tus canchas.",
    heading: "Marcador y video para canchas de pádel en Argentina",
    intro: "Empezá por lo que necesitás en tu club: un marcador LED o una cancha con marcador, video y repeticiones. Rosa Vision es nuestro sistema principal; Portable es la alternativa cuando buscás solo el marcador.",
    cta: "Pedí una demo para tu club", watch: "Mirá una grabación real",
    proofTitle: "Una demostración desde México.",
    proofBody: "Mirá un fragmento grabado en Invicto Pádel, México. La foto de la instalación muestra el marcador en cancha; el clip muestra el juego grabado. No es una transmisión actual ni una referencia de instalación en Argentina. Usalo para conocer el producto y contanos qué necesita tu club.",
    proofCaption: "Invicto Pádel, México · Grabación del 25 de octubre de 2026 · Fragmento de 27 segundos",
    workflowTitle: "Qué hace cada parte del sistema",
    steps: [
      { title: "El jugador carga el punto", body: "Los puntos se registran con pads o controles autorizados del teléfono. ROSA actualiza el marcador y aplica las reglas configuradas. No se promete que una cámara lleve el tanteador de forma autónoma." },
      { title: "Pedís revisar la jugada", body: "En una cancha Vision con replay habilitado, los jugadores pueden pedir una repetición y revisarla en la TV. Los controles y la disponibilidad del gesto dependen de la instalación. Es una ayuda para revisar, no un árbitro automático." },
      { title: "Lo seguís o volvés a verlo", body: "Un espectador puede ver un directo autorizado sin controlar la cancha. El marcador muestra el último resultado recibido, no el resultado sincronizado al instante de captura de la cámara. Para mirar el partido completo después hace falta una grabación guardada y subida." },
    ],
    productsTitle: "Armá la consulta según tus canchas",
    vision: "Nuestro sistema principal reúne marcador, transmisiones con resultado en pantalla, grabación, replay y análisis con IA. Las herramientas de coaching están integradas en Vision y en la experiencia de los jugadores.",
    portable: "La alternativa de marcador LED con pads inalámbricos y funcionamiento sin internet. Lleva puntos, games y sets. No incluye cámara, video ni gestión de eventos.",
    events: "Torneos y ligas pueden avanzar automáticamente una vez que los resultados son oficiales, respetando sus reglas de carga y confirmación. Los marcadores provisionales no reemplazan esa validación. En Americanos, el organizador carga los resultados.",
    scope: "Vision está en preventa. El análisis necesita una grabación elegible, procesamiento, calibración e identificación de jugadores. Antes de avanzar, se confirma la configuración y el alcance para cada cancha.",
    faqTitle: "Antes de pedir una propuesta",
    faqs: [
      { question: "¿Qué datos necesitás para consultar por mi club?", answer: "Contanos el nombre del club, la ciudad y cuántas canchas querés equipar. Si ya tenés pantallas, cámara o una instalación de red, mencioná esos elementos al conversar con el equipo. La revisión de corriente, montaje y conectividad define el alcance; no se da por hecho que cualquier cancha es compatible." },
      { question: "¿Cómo se confirman precio, entrega e instalación?", answer: "El equipo comercial tiene que confirmar la moneda, el alcance, los impuestos, la logística y el soporte aplicables a tu proyecto antes de cerrar una propuesta. En esta página no se publican precios ni se prometen plazos fijos de entrega o instalación para Argentina." },
      { question: "¿Necesito una cámara para tener marcador?", answer: "No para rosa Portable: es una alternativa de marcador LED con pads y operación sin internet. Si querés video, transmisiones, replay o análisis, consultá por Vision y por el equipamiento y la conectividad que requiere tu cancha." },
      { question: "¿Transmitir significa que el partido queda guardado?", answer: "No necesariamente. El modo de directo con VAR por sí solo no garantiza guardar el partido completo. Para revisarlo después tiene que habilitarse y guardarse una grabación, terminar de subirse y estar disponible para los participantes vinculados." },
    ],
    enquiryTitle: "Contanos sobre tu club.",
    enquiryBody: "Decinos en qué ciudad está el club y cuántas canchas querés equipar. Podés corregir el país en el formulario. Revisaremos la configuración y los pasos necesarios para preparar una propuesta.",
    form: { market: "País del club", city: "Ciudad del club", courts: "Cantidad de canchas", optional: "Opcional", other: "Otro país", required: "Completá este campo obligatorio.", courtsError: "Indicá entre 1 y 1.000 canchas, o dejá el campo vacío.", submit: "Pedí una demo", successTitle: "Recibimos tu pedido de demo.", successBody: "Gracias. El equipo de ROSA revisará los datos del club y se pondrá en contacto con vos para los próximos pasos." },
  },
];

export function getMarketPage(path: string) {
  const pathname = new URL(path, "https://www.rosapadel.com").pathname.replace(/\/+$/, "");
  return marketPages.find((market) => market.path === pathname);
}

export function getEnquiryMarket(path: string) {
  const url = new URL(path, "https://www.rosapadel.com");
  const direct = getMarketPage(url.pathname);
  if (direct) return direct;
  const market = marketPages.find(page => page.code === url.searchParams.get("market"));
  const locale = url.searchParams.get("locale");
  return market && (!locale || locale === market.locale) ? market : undefined;
}

export function withMarketContext(path: string, market?: MarketPage) {
  if (!market || getMarketPage(path)) return path;
  const url = new URL(path, "https://www.rosapadel.com");
  if (url.origin !== "https://www.rosapadel.com") return path;
  url.searchParams.set("market", market.code);
  url.searchParams.set("locale", market.locale);
  return url.pathname + url.search + url.hash;
}
