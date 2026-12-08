import Image from "next/image";
import { BRAND_ASSETS, SITE_URL } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-white border-t border-outline py-xl px-md sm:px-lg">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-lg">
        {/* Co-branding lockup strictly on pure #FFFFFF */}
        <div className="bg-white flex flex-wrap items-center justify-center gap-md sm:gap-lg py-xs">
          <Image
            src={BRAND_ASSETS.negocioupLogo}
            alt="NegocioUp"
            width={951}
            height={262}
            className="h-7 sm:h-8 w-auto object-contain"
          />

          <span className="h-7 w-px bg-outline" aria-hidden="true" />

          <Image
            src={BRAND_ASSETS.auraNovaLogo}
            alt="Aura Nova · Playa del Carmen"
            width={400}
            height={517}
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </div>

        <p className="font-body text-body-md text-on-surface-muted text-center md:text-right">
          Propuesta preparada por Julio Chacón · NegocioUp ·{" "}
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface hover:text-primary underline underline-offset-4 transition-colors duration-state-change"
          >
            negocioup.com.mx
          </a>
        </p>
      </div>
    </footer>
  );
}
