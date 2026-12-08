import Image from "next/image";
import { ArrowDown, Calendar } from "lucide-react";
import { BRAND_ASSETS } from "@/config/site";

export function Hero() {
  return (
    <section id="inicio" className="bg-surface pt-xl sm:pt-2xl pb-section px-md sm:px-lg">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-xl">
        {/* Pure-white co-branding dedication card */}
        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row items-center gap-md sm:gap-lg max-w-2xl">
          <div className="bg-white px-sm py-xs flex items-center justify-center shrink-0">
            <Image
              src={BRAND_ASSETS.auraNovaLogo}
              alt="Aura Nova · Playa del Carmen"
              width={400}
              height={517}
              priority
              className="w-20 sm:w-24 h-auto object-contain"
            />
          </div>

          <span
            className="hidden sm:block h-14 w-px bg-outline shrink-0"
            aria-hidden="true"
          />

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-xs">
            <span className="font-mono text-mono-sm text-coastal-cyan uppercase tracking-wider">
              Playa del Carmen · Riviera Maya
            </span>
            <p className="font-label text-label-lg text-aura-navy leading-snug">
              Asunto: Propuesta de colaboración comercial para Aura Nova · CADU Inmobiliaria
            </p>
          </div>
        </div>

        {/* Editorial H1 & Subheadline */}
        <div className="flex flex-col items-center gap-lg max-w-3xl">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Equipo audiovisual externo y automatización comercial para Aura Nova
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-2xl">
            A quien corresponda: Soy{" "}
            <strong className="font-semibold text-on-surface">
              Julio Chacón
            </strong>
            , de NegocioUp. Nos gustaría reunirnos contigo para presentarte una
            propuesta de colaboración como equipo audiovisual externo de Aura
            Nova.
          </p>
        </div>

        {/* Hero Actions */}
        <div className="flex flex-wrap items-center justify-center gap-md pt-xs">
          <a
            href="#agendar"
            className="inline-flex items-center justify-center gap-sm bg-tech-blue hover:bg-aura-navy text-on-primary font-label text-label-lg px-lg py-md rounded-DEFAULT transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-blue focus-visible:ring-offset-2"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Agendar reunión de 20 min</span>
          </a>

          <a
            href="#estrategia"
            className="inline-flex items-center justify-center gap-sm bg-surface hover:bg-surface-alt text-on-surface border border-outline font-label text-label-lg px-lg py-md rounded-DEFAULT transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span>Ver estrategia completa</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
