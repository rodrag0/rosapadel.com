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
];

export function getMarketPage(path: string) {
  const pathname = new URL(path, "https://www.rosapadel.com").pathname.replace(/\/+$/, "");
  return marketPages.find((market) => market.path === pathname);
}
