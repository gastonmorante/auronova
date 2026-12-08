/**
 * Configuración global de la propuesta NegocioUp × Aura Nova.
 * Configura `NEXT_PUBLIC_WHATSAPP_NUMBER` en `.env.local` (formato internacional sin `+`, ej. 529841234567).
 */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "529841047963";

export const SITE_URL = "https://negocioup.com.mx";

export const BRAND_ASSETS = {
  negocioupLogo: "/logo.png",
  auraNovaLogo: "/aura-nova-logo.png",
} as const;
