import { Building2, MapPin, Trees } from "lucide-react";
import { MediaGallery } from "./MediaGallery";

export function RivieraMayaSection() {
  return (
    <section
      id="experiencia"
      className="bg-surface-alt py-section px-md sm:px-lg border-t border-outline-subtle"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-2xl">
        <div className="max-w-3xl flex flex-col gap-sm">
          <span className="font-mono text-mono-sm text-primary uppercase">
            03 · Trayectoria Regional
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Experiencia comprobada en Playa del Carmen
          </h2>
          <p className="font-body text-body-lg text-on-surface-muted text-pretty">
            Nos especializamos en el sector inmobiliario de la Riviera Maya y
            conocemos de primera mano el mercado de Playa del Carmen. Hemos
            colaborado en proyectos con perfiles de comprador tan distintos como
            Jardines de Mayakoba y Mayakoba Country Club, adaptando el contenido
            y la estrategia a los objetivos comerciales de cada cliente.
          </p>
        </div>

        {/* Comparative Cards / Badges: Jardines de Mayakoba vs Mayakoba Country Club */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
          <article className="bg-surface border border-outline rounded-lg p-xl shadow-sm flex flex-col gap-md h-full">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <span className="inline-flex items-center gap-xs font-mono text-mono-sm text-primary bg-coastal-cyan-soft px-sm py-xs rounded-full">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Vivienda Residencial · Volumen</span>
              </span>
              <span className="inline-flex items-center gap-xs font-label text-label-sm text-on-surface-muted">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Playa del Carmen</span>
              </span>
            </div>

            <h3 className="font-title text-headline-md text-on-surface">
              Jardines de Mayakoba
            </h3>

            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Comunicación cercana y práctica enfocada en vida familiar,
              amenidades cotidianas y claridad en requisitos de compra para
              convertir interés digital en visitas a sala de ventas.
            </p>

            <div className="mt-auto pt-sm border-t border-outline-subtle flex flex-wrap gap-xs">
              <span className="font-label text-label-sm text-aura-navy bg-surface-alt border border-outline px-sm py-xs rounded-full">
                Comprador final
              </span>
              <span className="font-label text-label-sm text-aura-navy bg-surface-alt border border-outline px-sm py-xs rounded-full">
                Reels explicativos
              </span>
              <span className="font-label text-label-sm text-aura-navy bg-surface-alt border border-outline px-sm py-xs rounded-full">
                Generación de citas
              </span>
            </div>
          </article>

          <article className="bg-surface border border-outline rounded-lg p-xl shadow-sm flex flex-col gap-md h-full">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <span className="inline-flex items-center gap-xs font-mono text-mono-sm text-aura-navy bg-surface-container px-sm py-xs rounded-full">
                <Trees className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Residencial &amp; Golf · Patrimonial</span>
              </span>
              <span className="inline-flex items-center gap-xs font-label text-label-sm text-on-surface-muted">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Riviera Maya</span>
              </span>
            </div>

            <h3 className="font-title text-headline-md text-on-surface">
              Mayakoba Country Club
            </h3>

            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Narrativa editorial de alto estándar para inversionistas y
              compradores patrimoniales, cuidando estética arquitectónica, entorno
              natural y posicionamiento de marca.
            </p>

            <div className="mt-auto pt-sm border-t border-outline-subtle flex flex-wrap gap-xs">
              <span className="font-label text-label-sm text-aura-navy bg-surface-alt border border-outline px-sm py-xs rounded-full">
                Perfil patrimonial
              </span>
              <span className="font-label text-label-sm text-aura-navy bg-surface-alt border border-outline px-sm py-xs rounded-full">
                Producción editorial
              </span>
              <span className="font-label text-label-sm text-aura-navy bg-surface-alt border border-outline px-sm py-xs rounded-full">
                Calificación de leads
              </span>
            </div>
          </article>
        </div>

        {/* 9:16 Vertical Gallery */}
        <MediaGallery />
      </div>
    </section>
  );
}
