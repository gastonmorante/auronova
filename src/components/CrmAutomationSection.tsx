import { CheckCircle2 } from "lucide-react";
import { CrmFlowPreview } from "./CrmFlowPreview";

export function CrmAutomationSection() {
  return (
    <section
      id="automatizacion"
      className="bg-surface py-section px-md sm:px-lg border-t border-outline-subtle"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
        {/* Left column */}
        <div className="lg:col-span-6 flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <span className="font-mono text-mono-sm text-primary uppercase">
              02 · Captación Web &amp; CRM
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Sitio optimizado y seguimiento CRM sin pérdida de leads
            </h2>
          </div>

          <p className="font-body text-body-lg text-on-surface-muted text-pretty">
            También podemos optimizar su página web para facilitar el registro de
            interesados y automatizar el seguimiento en su CRM. Así, su equipo
            comercial puede identificar qué prospectos se ajustan al presupuesto
            y a las opciones de financiamiento del proyecto, y dar prioridad a
            quienes están listos para avanzar.
          </p>

          <ul className="flex flex-col gap-md pt-xs">
            <li className="flex items-start gap-md">
              <CheckCircle2
                className="w-5 h-5 text-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-on-surface">
                  Registro web pensado para convertir
                </span>
                <span className="font-body text-body-md text-on-surface-muted">
                  Formularios ágiles conectados a sus piezas audiovisuales y
                  respuesta inmediata al interesado.
                </span>
              </div>
            </li>
            <li className="flex items-start gap-md">
              <CheckCircle2
                className="w-5 h-5 text-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-xs">
                <span className="font-title text-title-md text-on-surface">
                  Prioridad automática para tu fuerza de ventas
                </span>
                <span className="font-body text-body-md text-on-surface-muted">
                  Cada asesor identifica de un vistazo presupuesto, financiamiento
                  y nivel de intención antes de llamar.
                </span>
              </div>
            </li>
          </ul>
        </div>

        {/* Right column */}
        <div className="lg:col-span-6">
          <CrmFlowPreview />
        </div>
      </div>
    </section>
  );
}
