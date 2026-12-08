"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  BellRing,
  CheckCircle2,
  Globe,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { BRAND_ASSETS } from "@/config/site";

interface PipelineStep {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  detailLabel: string;
  detailText: string;
  sampleLead: {
    name: string;
    source: string;
    budget: string;
    financing: string;
    status: string;
  };
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: 1,
    code: "01",
    title: "Registro web optimizado",
    subtitle: "Captura rápida desde pauta audiovisual y sitio web",
    detailLabel: "Entrada de prospecto",
    detailText:
      "El interesado llega desde un video vertical o campaña y completa un registro claro en menos de 45 segundos.",
    sampleLead: {
      name: "María Fernanda R.",
      source: "Reel Aura Nova · Meta Ads",
      budget: "Por validar",
      financing: "Interés en vivienda",
      status: "Capturado en CRM",
    },
  },
  {
    id: 2,
    code: "02",
    title: "Filtro automático",
    subtitle: "Presupuesto + opciones de financiamiento del proyecto",
    detailLabel: "Calificación automática",
    detailText:
      "El sistema valida rango de presupuesto, enganche disponible y esquema (Infonavit, Fovissste, bancario o contado).",
    sampleLead: {
      name: "María Fernanda R.",
      source: "Cuestionario web automatizado",
      budget: "Acorde a Aura Nova",
      financing: "Crédito Infonavit activo",
      status: "Perfil calificado (92%)",
    },
  },
  {
    id: 3,
    code: "03",
    title: "Alerta de prioridad para asesores",
    subtitle: "Prospecto calificado con ficha lista para seguimiento",
    detailLabel: "Notificación inmediata",
    detailText:
      "Tu equipo comercial recibe primero a quienes cumplen con el perfil financiero y quieren agendar visita en Playa del Carmen.",
    sampleLead: {
      name: "María Fernanda R.",
      source: "Asignada a Asesor CADU",
      budget: "Aprobado en filtro",
      financing: "Infonavit · Enganche listo",
      status: "Listo para avanzar",
    },
  },
];

export function CrmFlowPreview() {
  const [activeStep, setActiveStep] = useState<number>(3);
  const current =
    PIPELINE_STEPS.find((step) => step.id === activeStep) ?? PIPELINE_STEPS[2];

  const handleSimulateNext = () => {
    setActiveStep((prev) => (prev >= 3 ? 1 : prev + 1));
  };

  return (
    <div className="bg-white border border-outline rounded-xl shadow-lg overflow-hidden">
      {/* Top branded header strictly on pure white #FFFFFF */}
      <div className="bg-white border-b border-outline px-md sm:px-lg py-md flex flex-wrap items-center justify-between gap-sm">
        <div className="flex items-center gap-sm sm:gap-md">
          <div className="bg-white shrink-0">
            <Image
              src={BRAND_ASSETS.auraNovaLogo}
              alt="Aura Nova"
              width={400}
              height={517}
              className="h-10 w-auto object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-label text-label-lg text-aura-navy leading-tight">
              Embudo Automatizado · Aura Nova
            </span>
            <span className="font-mono text-mono-sm text-on-surface-muted">
              Simulación interactiva de calificación
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSimulateNext}
          className="inline-flex items-center gap-xs font-mono text-mono-sm text-aura-navy bg-coastal-cyan-soft hover:bg-coastal-cyan/20 px-sm py-xs rounded-full transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Simular paso {activeStep}/3</span>
        </button>
      </div>

      {/* Interactive 3-step funnel */}
      <div className="p-md sm:p-lg flex flex-col gap-sm bg-white">
        {PIPELINE_STEPS.map((step, index) => {
          const isActive = step.id === activeStep;
          const isStepThree = step.id === 3;

          const StepIcon =
            step.id === 1
              ? Globe
              : step.id === 2
                ? SlidersHorizontal
                : BellRing;

          return (
            <div key={step.id} className="flex flex-col gap-sm">
              <button
                type="button"
                onClick={() => setActiveStep(step.id)}
                aria-pressed={isActive}
                className={`w-full text-left rounded-lg p-md border transition-all duration-state-change ease-state-change flex items-center justify-between gap-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isStepThree
                    ? isActive
                      ? "bg-emerald-soft border-emerald-badge/50 shadow-sm"
                      : "bg-emerald-soft/70 border-emerald-badge/30 hover:border-emerald-badge/50"
                    : isActive
                      ? "bg-surface-alt border-primary/50 shadow-sm"
                      : "bg-white border-outline hover:bg-surface-alt"
                }`}
              >
                <div className="flex items-start sm:items-center gap-md min-w-0">
                  <span
                    className={`font-mono text-mono-sm w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      isStepThree
                        ? "bg-white text-emerald-ink border border-emerald-badge/40"
                        : isActive
                          ? "bg-tech-blue text-white"
                          : "bg-coastal-cyan-soft text-aura-navy"
                    }`}
                  >
                    {step.code}
                  </span>

                  <div className="flex flex-col gap-xs min-w-0">
                    <div className="flex flex-wrap items-center gap-xs">
                      <span
                        className={`font-title text-body-md sm:text-title-md leading-snug ${
                          isStepThree ? "text-emerald-ink" : "text-on-surface"
                        }`}
                      >
                        {step.title}
                      </span>

                      {isStepThree && (
                        <span className="inline-flex items-center gap-xs bg-white border border-emerald-badge/40 text-emerald-ink font-label text-label-sm px-sm py-0.5 rounded-full">
                          <span
                            className="w-2 h-2 rounded-full bg-emerald-badge"
                            aria-hidden="true"
                          />
                          <span>Listo para avanzar</span>
                        </span>
                      )}
                    </div>

                    <span
                      className={`font-body text-body-md leading-snug ${
                        isStepThree
                          ? "text-emerald-ink/85"
                          : "text-on-surface-muted"
                      }`}
                    >
                      {step.subtitle}
                    </span>
                  </div>
                </div>

                <StepIcon
                  className={`w-5 h-5 shrink-0 ${
                    isStepThree
                      ? "text-emerald-ink"
                      : isActive
                        ? "text-tech-blue"
                        : "text-aura-navy"
                  }`}
                  aria-hidden="true"
                />
              </button>

              {index < PIPELINE_STEPS.length - 1 && (
                <div className="flex justify-center" aria-hidden="true">
                  <ArrowDown className="w-4 h-4 text-on-surface-muted/70" />
                </div>
              )}
            </div>
          );
        })}

        {/* Active Step Inspector Card */}
        <div className="mt-sm bg-surface-alt border border-outline rounded-lg p-md flex flex-col gap-sm">
          <div className="flex items-center justify-between gap-sm">
            <span className="font-mono text-mono-sm text-primary uppercase">
              Paso {current.code} · {current.detailLabel}
            </span>
            <span className="inline-flex items-center gap-xs font-label text-label-sm text-emerald-ink">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-badge" aria-hidden="true" />
              <span>{current.sampleLead.status}</span>
            </span>
          </div>

          <p className="font-body text-body-md text-on-surface-muted">
            {current.detailText}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm pt-xs border-t border-outline">
            <div className="flex flex-col">
              <span className="font-mono text-mono-sm text-on-surface-muted">
                Prospecto
              </span>
              <span className="font-label text-label-sm text-on-surface">
                {current.sampleLead.name}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-mono-sm text-on-surface-muted">
                Presupuesto
              </span>
              <span className="font-label text-label-sm text-on-surface">
                {current.sampleLead.budget}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-mono-sm text-on-surface-muted">
                Financiamiento
              </span>
              <span className="font-label text-label-sm text-on-surface">
                {current.sampleLead.financing}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
