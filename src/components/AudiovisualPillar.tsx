import { Compass, Home, KeyRound } from "lucide-react";

const PILLARS = [
  {
    number: "01",
    title: "Cómo se vive en el desarrollo",
    description: "Recorridos visuales del entorno, amenidades y vida cotidiana.",
    icon: Home,
  },
  {
    number: "02",
    title: "Qué incluye cada unidad",
    description:
      "Piezas claras para redes y pauta que responden dudas frecuentes.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Cómo dar el primer paso para comprar",
    description:
      "Guía directa para convertir el interés en una visita agendada.",
    icon: KeyRound,
  },
] as const;

export function AudiovisualPillar() {
  return (
    <section
      id="estrategia"
      className="bg-surface-alt py-section px-md sm:px-lg border-t border-outline-subtle"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-2xl">
        <div className="max-w-3xl flex flex-col gap-sm">
          <span className="font-mono text-mono-sm text-primary uppercase">
            01 · Estrategia Audiovisual
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Contenido que resuelve dudas y genera visitas
          </h2>
          <p className="font-body text-body-lg text-on-surface-muted text-pretty">
            En vivienda de interés social, un buen video puede resolver dudas que
            influyen en la decisión de agendar una visita. Por eso, proponemos
            crear recorridos y piezas para redes y campañas que muestren:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.number}
                className="bg-surface border border-outline rounded-lg p-xl shadow-sm flex flex-col gap-md h-full transition-colors duration-state-change ease-state-change hover:border-coastal-cyan/50"
              >
                <div className="flex items-center justify-between gap-sm">
                  <div className="w-11 h-11 rounded-md bg-coastal-cyan-soft text-aura-navy flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-mono-sm text-on-surface-muted">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="font-title text-title-md text-on-surface">
                  {pillar.title}
                </h3>

                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
