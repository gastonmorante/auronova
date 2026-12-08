/**
 * Configuración global de la propuesta NegocioUp × Aura Nova.
 * Configura `NEXT_PUBLIC_WHATSAPP_NUMBER` en `.env.local` (formato internacional sin `+`, ej. 529841234567).
 */
export const BASE_PATH = "/auranova";

export function withBasePath(path: string): string {
  if (!path) return path;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith(`${BASE_PATH}/`) || path === BASE_PATH) return path;
  return path.startsWith("/") ? `${BASE_PATH}${path}` : `${BASE_PATH}/${path}`;
}

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "529841047963";

export const SITE_URL = "https://negocioup.com.mx";

export const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1saNIgcu8Uqk3pXZoDV0blhxrxy0Xan_S";

export const BRAND_ASSETS = {
  negocioupLogo: withBasePath("/logo.png"),
  auraNovaLogo: withBasePath("/aura-nova-logo.png"),
} as const;
