import { withBasePath } from "@/config/site";

export type MediaItemType = "video" | "image" | "embed";

export interface MediaItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  type: MediaItemType;
  aspectRatio: "9/16" | "16/9";
  /** Ruta local dentro de `/public/galeria/` (resuelta con `withBasePath`) */
  src?: string;
  /** Enlace iframe opcional para embeds externos */
  embedUrl?: string;
  /** Imagen opcional de portada antes de reproducir */
  poster?: string;
  duration?: string;
  tag?: string;
}

export const CLOUDPANO_TOUR_ID = "VwCoSrG9h";

export const VERTICAL_VIDEOS: MediaItem[] = [
  {
    id: "viceroy-reel",
    title: "Viceroy · Acabado Residencial",
    subtitle: "Ritmo editorial vertical para redes sociales y pauta en Meta",
    category: "Reel vertical 9:16",
    type: "video",
    aspectRatio: "9/16",
    src: withBasePath("/galeria/viceroy-reel.mp4"),
    duration: "0:59",
    tag: "9:16 · Muestra real",
  },
  {
    id: "eternity-esp",
    title: "Eternity · Presentación en Español",
    subtitle:
      "Narrativa guiada con corrección de color y presencia a cuadro",
    category: "Reel vertical 9:16",
    type: "video",
    aspectRatio: "9/16",
    src: withBasePath("/galeria/eternity-esp.mp4"),
    duration: "0:54",
    tag: "9:16 · Muestra real",
  },
];

export const HORIZONTAL_VIDEOS: MediaItem[] = [
  {
    id: "nido-de-amor-2025",
    title: "Nido de Amor · Edición 2025",
    subtitle:
      "Producción inmobiliaria de narrativa amplia y encuadre arquitectónico",
    category: "Producción 16:9",
    type: "video",
    aspectRatio: "16/9",
    src: withBasePath("/galeria/nido-de-amor-2025.mp4"),
    duration: "1:03",
    tag: "16:9 · Muestra real",
  },
  {
    id: "sizzle-video",
    title: "Sizzle Reel · Dirección de Fotografía",
    subtitle: "Dinámica de cortes, luz natural y acabado visual para marca",
    category: "Producción 16:9",
    type: "video",
    aspectRatio: "16/9",
    src: withBasePath("/galeria/sizzle-video.mp4"),
    duration: "0:58",
    tag: "16:9 · Muestra real",
  },
];
