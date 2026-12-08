"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/config/site";

const SUGGESTED_SLOTS = [
  "Mañana · 10:00 AM",
  "Medio día · 12:30 PM",
  "Tarde · 4:30 PM",
] as const;

export function MeetingCta() {
  const [nombre, setNombre] = useState("");
  const [area, setArea] = useState<"Comercial" | "Marketing">("Comercial");
  const [horario, setHorario] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const buildWhatsappHref = (
    nameValue: string,
    areaValue: string,
    slotValue: string
  ) => {
    const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
    const message = [
      "Hola Julio Chacón (NegocioUp),",
      `Soy ${nameValue.trim()} del área de ${areaValue} de Aura Nova / CADU Inmobiliaria.`,
      `Me gustaría agendar la reunión de 20 minutos para revisar la propuesta audiovisual y de automatización CRM.`,
      `Horario preferido: ${slotValue.trim()}.`,
    ].join(" ");
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!nombre.trim() || !horario.trim()) return;

    const url = buildWhatsappHref(nombre, area, horario);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="agendar"
      className="bg-surface-alt py-section px-md sm:px-lg border-t border-outline-subtle"
    >
      <div className="max-w-5xl mx-auto bg-charcoal text-on-charcoal rounded-2xl p-lg sm:p-xl md:p-2xl shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
          {/* Left column copy */}
          <div className="lg:col-span-6 flex flex-col gap-md">
            <span className="font-mono text-mono-sm text-coastal-cyan uppercase">
              Siguiente paso · 20 minutos
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-charcoal text-balance">
              Agendemos una breve reunión para Aura Nova
            </h2>
            <p className="font-body text-body-lg text-charcoal-muted text-pretty">
              ¿Podemos agendar una reunión de 20 minutos con la persona
              responsable del área comercial o de marketing? Nos gustaría
              mostrarles ejemplos de nuestro trabajo y compartir algunas ideas
              concretas para su desarrollo.
            </p>
          </div>

          {/* Right column quick WhatsApp form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="bg-surface text-on-surface rounded-xl p-md sm:p-lg flex flex-col gap-md"
            >
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-lg text-on-surface">
                  Nombre
                </span>
                <input
                  type="text"
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Tu nombre y apellido"
                  className="w-full rounded-DEFAULT border border-outline bg-surface px-md py-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary"
                />
              </label>

              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-lg text-on-surface">
                  Área
                </span>
                <div
                  className="grid grid-cols-2 gap-sm"
                  role="group"
                  aria-label="Área"
                >
                  {(["Comercial", "Marketing"] as const).map((option) => {
                    const selected = area === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setArea(option)}
                        aria-pressed={selected}
                        className={`rounded-DEFAULT border px-md py-sm font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          selected
                            ? "bg-coastal-cyan-soft border-tech-blue text-aura-navy"
                            : "bg-surface border-outline text-on-surface-muted hover:bg-surface-alt"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-lg text-on-surface">
                    Horario preferido
                  </span>
                  <div className="relative flex items-center">
                    <Clock
                      className="w-4 h-4 absolute left-3 text-on-surface-muted pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      required
                      value={horario}
                      onChange={(e) => setHorario(e.target.value)}
                      placeholder="Ej. Jueves 10:00 AM (hora Playa del Carmen)"
                      className="w-full rounded-DEFAULT border border-outline bg-surface pl-10 pr-md py-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </label>

                <div className="flex flex-wrap gap-xs pt-xs">
                  {SUGGESTED_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setHorario(slot)}
                      className="font-mono text-mono-sm text-on-surface-muted hover:text-aura-navy bg-surface-alt hover:bg-coastal-cyan-soft border border-outline rounded-full px-sm py-xs transition-colors duration-state-change"
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-sm bg-tech-blue hover:bg-aura-navy text-on-primary font-label text-label-lg px-md py-md rounded-DEFAULT transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-blue focus-visible:ring-offset-2 mt-xs"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Confirmar reunión por WhatsApp</span>
              </button>

              {whatsappUrl && (
                <div
                  role="status"
                  className="bg-emerald-soft border border-emerald-badge/30 rounded-DEFAULT p-md flex flex-col gap-xs"
                >
                  <div className="flex items-center gap-sm text-emerald-ink">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-badge shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm">
                      Mensaje listo para Julio Chacón por WhatsApp
                    </span>
                  </div>
                  <p className="font-body text-body-md text-emerald-ink">
                    Si no se abrió automáticamente,{" "}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold"
                    >
                      haz clic aquí para abrir WhatsApp
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
