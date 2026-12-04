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
    vision: "Unser Hauptsystem verbindet Spielstand, Livestream mit Score, Aufzeichnung, Replay und KI-Analyse. Coaching-Werkzeuge sind in Vision integriert; eine separate Coach-Hardware ist dafür nicht das Produktangebot.",
    portable: "Die Alternative für einen mobilen LED-Spielstand mit kabellosen Pads und Betrieb ohne Internet. Portable ist auf das Scoring ausgerichtet; Kamera, Video und Eventverwaltung gehören nicht dazu.",
    events: "Turniere und Ligen können nach bestätigten offiziellen Ergebnissen automatisch fortschreiten. Die jeweiligen Melde- und Bestätigungsregeln bleiben maßgeblich; bei Americanos trägt der Organisator die Ergebnisse ein.",
    scope: "Vision ist im Vorverkauf. Analyse setzt geeignete Aufnahmen, abgeschlossene Verarbeitung, Court-Kalibrierung und Spielerzuordnung voraus. Ausstattung und Funktionsumfang werden für deine Anlage geklärt.",
    faqTitle: "Fragen vor der Ausstattung deiner Anlage",
    faqs: [
      { question: "Was braucht ein bestehender Padelplatz?", answer: "Für die Planung prüfen wir Bildschirmposition, Kameramontage, Stromversorgung und Netzwerk. Nenne uns Standort und Anzahl der Plätze. Welche Komponenten und Videooptionen passen, wird für die konkrete Anlage geklärt, nicht pauschal versprochen." },
      { question: "Zählt die Anzeigetafel selbstständig?", answer: "Die Spieler geben Punkte über Pads oder autorisierte Steuerungen ein. ROSA aktualisiert den Spielstand nach den eingestellten Regeln. Das ist keine Zusage für kamerabasiertes autonomes Scoring oder automatische Linienentscheidungen." },
      { question: "Ist die Adresse in Heilbronn eine Installationsreferenz?", answer: "Das Impressum nennt eine Kontaktadresse in Heilbronn. Eine Anbieteradresse belegt keine Installation. Das hier gezeigte Court-Material stammt ausdrücklich aus Mexiko; passende Referenzen und die Umsetzung für deinen Standort besprechen wir in der Anfrage." },
      { question: "Wie bekomme ich ein Angebot für Deutschland?", answer: "Frage eine Demo an und nenne Stadt und Anzahl der Plätze. Preis, Lieferumfang, mögliche Installation und Support müssen für das Projekt bestätigt werden. Auf dieser Seite wird weder ein pauschaler Preis noch ein bundesweiter Liefer- oder Servicetermin zugesagt." },
    ],
    enquiryTitle: "Sprechen wir über deine Padelanlage.",
    enquiryBody: "Nenne uns den Standort und die Anzahl deiner Plätze. Du kannst das Land im Formular korrigieren. Gemeinsam klären wir Ausstattung und nächsten Schritt, bevor ein Angebot entsteht.",
    form: { market: "Land der Anlage", city: "Stadt der Anlage", courts: "Anzahl der Padelplätze", optional: "Optional", other: "Anderes Land", required: "Bitte fülle dieses Pflichtfeld aus.", courtsError: "Gib 1 bis 1.000 Plätze an oder lass das Feld leer.", submit: "Demo anfragen", successTitle: "Deine Demo-Anfrage ist eingegangen.", successBody: "Danke. Das ROSA-Team prüft die Angaben zur Anlage und meldet sich für die nächsten Schritte." },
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
