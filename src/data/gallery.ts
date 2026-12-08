export interface GalleryItem {
  id: string;
  title: string;
  pillar: string;
  duration: string;
  projectTag: string;
  description: string;
  deliverables: string[];
  /** Ruta relativa desde `/public`, ej. "/galeria/recorrido-entorno.mp4" */
  videoSrc?: string;
  /** Portada opcional desde `/public`, ej. "/galeria/recorrido-entorno.jpg" */
  posterSrc?: string;
  gradientClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "entorno-desarrollo",
    title: "Así se vive en el desarrollo",
    pillar: "Pilar 01 · Entorno",
    duration: "0:38",
    projectTag: "Aura Nova · Playa del Carmen",
    description:
      "Recorrido dinámico por áreas comunes, vialidades, luz natural y vida cotidiana para generar conexión emocional desde el primer segundo.",
    deliverables: [
      "Tomas aéreas y de estabilizador en horario dorado",
      "Ritmo ágil con subtítulos legibles sin audio",
      "Llamado a la acción directo a visita presencial",
    ],
    // videoSrc: "/galeria/recorrido-entorno.mp4",
    // posterSrc: "/galeria/recorrido-entorno.jpg",
    gradientClass: "from-[#1E3A8A] via-[#009CDE]/70 to-[#1E2025]",
  },
  {
    id: "unidad-muestra",
    title: "Recorrido real de unidad muestra",
    pillar: "Pilar 02 · Producto",
    duration: "0:45",
    projectTag: "Reels / TikTok / Pauta",
    description:
      "Pieza clara para redes y campañas que muestra distribución, espacios aprovechados, acabados y lo que incluye cada vivienda sin rodeos.",
    deliverables: [
      "Respuestas visuales a dudas frecuentes del comprador",
      "Enfoque en amplitud, iluminación y equipamiento",
      "Formato 9:16 optimizado para Meta Ads y orgánico",
    ],
    // videoSrc: "/galeria/unidad-muestra.mp4",
    // posterSrc: "/galeria/unidad-muestra.jpg",
    gradientClass: "from-[#0F172A] via-[#2563EB]/75 to-[#1E2025]",
  },
  {
    id: "primer-paso-compra",
    title: "Cómo dar el primer paso para comprar",
    pillar: "Pilar 03 · Conversión",
    duration: "0:52",
    projectTag: "Guía de Compra",
    description:
      "Explicación directa sobre requisitos iniciales, opciones de financiamiento, apartado y cómo agendar una cita en sala de ventas.",
    deliverables: [
      "Guion estructurado para reducir objeciones previas",
      "Explicación clara de crédito e inversión inicial",
      "Cierre conectado al registro web y CRM",
    ],
    // videoSrc: "/galeria/primer-paso.mp4",
    // posterSrc: "/galeria/primer-paso.jpg",
    gradientClass: "from-[#1E2025] via-[#1E3A8A]/85 to-[#009CDE]/50",
  },
  {
    id: "experiencia-riviera-maya",
    title: "Producción vertical · Riviera Maya",
    pillar: "Caso Regional",
    duration: "0:41",
    projectTag: "Playa del Carmen",
    description:
      "Muestra del estándar de producción aplicado en proyectos de la zona como Jardines de Mayakoba y Mayakoba Country Club.",
    deliverables: [
      "Adaptación de tono según perfil de comprador",
      "Edición enfocada en retención en los primeros 3 s",
      "Versiones para pauta, WhatsApp y seguimiento comercial",
    ],
    // videoSrc: "/galeria/riviera-maya.mp4",
    // posterSrc: "/galeria/riviera-maya.jpg",
    gradientClass: "from-[#14532D]/80 via-[#1E3A8A]/80 to-[#1E2025]",
  },
];
