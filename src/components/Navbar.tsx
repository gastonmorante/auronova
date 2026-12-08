import Image from "next/image";
import { Calendar } from "lucide-react";
import { BRAND_ASSETS } from "@/config/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-outline">
      <div className="max-w-6xl mx-auto px-md sm:px-lg py-sm sm:py-md flex items-center justify-between gap-sm sm:gap-md">
        {/* Co-branding lockup strictly on pure white #FFFFFF */}
        <div className="flex items-center gap-sm sm:gap-md min-w-0">
          <a
            href="#inicio"
            aria-label="NegocioUp Inicio"
            className="inline-flex items-center bg-white py-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm shrink-0"
          >
            <Image
              src={BRAND_ASSETS.negocioupLogo}
              alt="NegocioUp"
              width={951}
              height={262}
              priority
              className="h-6 sm:h-8 w-auto object-contain"
            />
          </a>

          <span
            className="h-6 sm:h-7 w-px bg-outline shrink-0"
            aria-hidden="true"
          />

          <a
            href="#inicio"
            aria-label="Aura Nova · Playa del Carmen"
            className="inline-flex items-center gap-sm bg-white px-xs py-xs rounded-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              src={BRAND_ASSETS.auraNovaLogo}
              alt="Aura Nova · Playa del Carmen"
              width={400}
              height={517}
              priority
              className="h-8 sm:h-10 w-auto object-contain"
            />
            <span className="hidden md:inline-block font-label text-label-sm text-on-surface-muted whitespace-nowrap">
              Aura Nova · CADU
            </span>
          </a>
        </div>

        <a
          href="#agendar"
          className="inline-flex items-center justify-center gap-xs sm:gap-sm bg-tech-blue hover:bg-aura-navy text-on-primary font-label text-label-sm sm:text-label-lg px-sm sm:px-md py-sm rounded-DEFAULT transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 shrink-0 whitespace-nowrap"
        >
          <Calendar className="w-4 h-4 hidden sm:block" aria-hidden="true" />
          <span>Agendar 20 min</span>
        </a>
      </div>
    </header>
  );
}
