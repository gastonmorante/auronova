"use client";

import { useEffect, useRef, useState } from "react";
import {
  Compass,
  ExternalLink,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { DRIVE_FOLDER_URL } from "@/config/site";
import {
  CLOUDPANO_TOUR_ID,
  HORIZONTAL_VIDEOS,
  type MediaItem,
  VERTICAL_VIDEOS,
} from "@/data/gallery";

interface MediaCardProps {
  item: MediaItem;
  isActive: boolean;
  isMuted: boolean;
  hasAnyActive: boolean;
  onActivate: (id: string) => void;
  onToggleMute: () => void;
  onOpenModal: (item: MediaItem) => void;
}

function MediaCard({
  item,
  isActive,
  isMuted,
  hasAnyActive,
  onActivate,
  onToggleMute,
  onOpenModal,
}: MediaCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHoverPlaying, setIsHoverPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const aspectClass =
    item.aspectRatio === "9/16"
      ? "w-full min-w-0 aspect-[9/16]"
      : "w-full min-w-0 aspect-[4/3] lg:aspect-video";

  useEffect(() => {
    const video = videoRef.current;
    if (!video || item.type !== "video") return;

    if (isActive) {
      setIsHoverPlaying(false);
      video.muted = isMuted;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => undefined);
      });
    } else if (!isHoverPlaying) {
      video.pause();
    }
  }, [isActive, isMuted, isHoverPlaying, item.type]);

  const handleMouseEnter = () => {
    const video = videoRef.current;
    if (!video || item.type !== "video" || isActive || hasAnyActive) return;
    video.muted = true;
    setIsHoverPlaying(true);
    video.play().catch(() => setIsHoverPlaying(false));
  };

  const handleMouseLeave = () => {
    const video = videoRef.current;
    if (!video || item.type !== "video" || isActive) return;
    setIsHoverPlaying(false);
    video.pause();
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  if (item.type === "embed" && item.embedUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-lg border border-outline bg-charcoal shadow-sm ${aspectClass}`}
      >
        <iframe
          src={item.embedUrl}
          title={item.title}
          className="h-full w-full border-0"
          allow="autoplay; fullscreen"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent p-md text-on-charcoal">
          <p className="font-headline text-title-md">{item.title}</p>
          <p className="font-body text-label-sm text-white/80">
            {item.subtitle}
          </p>
        </div>
      </div>
    );
  }

  const isPlayingVisual = isActive || isHoverPlaying;

  return (
    <article
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-lg border bg-charcoal shadow-sm transition-all duration-state-change ease-state-change hover:shadow-md ${
        isActive
          ? "border-tech-blue ring-2 ring-tech-blue/35"
          : "border-outline"
      } ${aspectClass}`}
    >
      <video
        ref={videoRef}
        src={item.src}
        poster={item.poster}
        preload="metadata"
        playsInline
        loop
        onTimeUpdate={handleTimeUpdate}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Área principal de clic sin controles nativos */}
      <button
        type="button"
        onClick={() => onActivate(item.id)}
        className={`absolute inset-0 z-10 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-blue ${
          item.aspectRatio === "16/9" ? "pb-14 lg:pb-0" : ""
        }`}
        aria-label={
          isActive ? `Pausar ${item.title}` : `Reproducir ${item.title}`
        }
      >
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-charcoal/60 text-white transition-all duration-surface-enter ease-surface-enter lg:h-14 lg:w-14 ${
            isPlayingVisual
              ? "scale-90 opacity-0 group-hover:opacity-100"
              : "scale-100 opacity-100 group-hover:scale-105 group-hover:bg-charcoal/80"
          }`}
        >
          {isActive ? (
            <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
          )}
        </span>
      </button>

      {/* Etiquetas superiores */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-xs p-3">
        {item.tag && (
          <span className="rounded-full bg-tech-blue px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-white shadow-sm">
            {item.tag}
          </span>
        )}
        <div className="pointer-events-auto flex items-center gap-1.5">
          {item.duration && (
            <span className="rounded-full bg-charcoal/75 px-2 py-0.5 font-mono text-[11px] tabular-nums text-white border border-white/15">
              {item.duration}
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal(item);
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-charcoal/75 text-white border border-white/15 transition-colors duration-state-change hover:bg-charcoal"
            aria-label={`Ver ${item.title} en pantalla completa`}
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Información inferior y control de audio */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-charcoal/95 via-charcoal/55 to-transparent px-md pb-3.5 pt-12 text-on-charcoal">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-headline text-title-md font-medium leading-snug text-white">
              {item.title}
            </h3>
            <p className="mt-0.5 line-clamp-2 font-body text-label-sm font-normal text-white/80">
              {item.subtitle}
            </p>
          </div>

          {isActive && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMute();
              }}
              className="pointer-events-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white transition-colors duration-state-change hover:bg-white/30"
              aria-label={isMuted ? "Activar audio" : "Silenciar audio"}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        {/* Barra de progreso */}
        <div className="mt-2.5 h-0.5 w-full overflow-hidden rounded-full bg-white/25">
          <div
            className="h-full bg-white transition-all duration-state-change"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </article>
  );
}

function CloudPanoEmbed({ tourId }: { tourId: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (
      container.querySelector("script") ||
      container.querySelector("iframe")
    ) {
      return;
    }

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.setAttribute("data-short", tourId);
    script.setAttribute("data-path", "tours");
    script.setAttribute("data-is-self-hosted", "false");
    script.setAttribute("width", "100%");
    script.setAttribute("height", "500px");
    script.referrerPolicy = "strict-origin-when-cross-origin";
    script.src = "https://app.cloudpano.com/public/shareScript.js";
    container.appendChild(script);
  }, [tourId]);

  return (
    <div
      id={tourId}
      ref={containerRef}
      className="w-full min-h-[500px] overflow-hidden rounded-lg border border-outline bg-charcoal shadow-sm"
    />
  );
}

export function MediaGallery() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [modalItem, setModalItem] = useState<MediaItem | null>(null);

  const handleActivate = (id: string) => {
    setActiveVideoId((current) => (current === id ? null : id));
  };

  const handleOpenModal = (item: MediaItem) => {
    setActiveVideoId(null);
    setModalItem(item);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="muestras"
      className="bg-surface py-section px-md sm:px-lg border-t border-outline-subtle"
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="mb-10 flex flex-col justify-between gap-md md:flex-row md:items-end">
          <div className="max-w-2xl flex flex-col gap-sm">
            <span className="font-mono text-mono-sm text-primary uppercase">
              04 · Portafolio de Producción
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Muestras de producción y recorridos 360°
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Pasa el cursor para previsualizar o haz clic en cualquier pieza
              para reproducir con audio limpio.
            </p>
          </div>

          <a
            href={DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-xs whitespace-nowrap rounded-full border border-outline bg-surface px-md py-sm font-label text-label-sm text-on-surface-muted transition-colors duration-state-change ease-state-change hover:border-tech-blue hover:text-tech-blue"
          >
            <span>Carpeta Drive</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Composición unificada: 2 verticales 9:16 + 2 horizontales 16:9 */}
        <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.52fr)] lg:items-stretch">
          {VERTICAL_VIDEOS.map((item) => (
            <MediaCard
              key={item.id}
              item={item}
              isActive={activeVideoId === item.id}
              isMuted={isMuted}
              hasAnyActive={activeVideoId !== null}
              onActivate={handleActivate}
              onToggleMute={() => setIsMuted((prev) => !prev)}
              onOpenModal={handleOpenModal}
            />
          ))}

          <div className="grid grid-cols-1 gap-md sm:col-span-2 sm:grid-cols-2 lg:col-span-1 lg:flex lg:flex-col lg:justify-between">
            {HORIZONTAL_VIDEOS.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                isActive={activeVideoId === item.id}
                isMuted={isMuted}
                hasAnyActive={activeVideoId !== null}
                onActivate={handleActivate}
                onToggleMute={() => setIsMuted((prev) => !prev)}
                onOpenModal={handleOpenModal}
              />
            ))}
          </div>
        </div>

        {/* Spotlight Banner: Recorrido Virtual 360° real (CloudPano VwCoSrG9h) */}
        <div className="mt-xl w-full rounded-xl border border-outline bg-surface-alt p-lg shadow-sm sm:p-xl">
          <div className="mb-lg flex flex-col justify-between gap-md lg:flex-row lg:items-end">
            <div className="max-w-3xl flex flex-col gap-sm">
              <div className="inline-flex w-fit items-center gap-xs rounded-full border border-emerald-badge/30 bg-emerald-soft px-3 py-1 font-label text-label-sm uppercase text-emerald-ink">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Recorrido Virtual 360° · Muestra interactiva</span>
              </div>

              <h3 className="font-headline text-headline-lg-mobile sm:text-[30px] sm:leading-[38px] font-medium text-on-surface text-balance">
                Recorrido Virtual 360° Inmersivo para Compradores Remotos
              </h3>
              <p className="font-body text-body-md sm:text-body-lg text-on-surface-muted text-pretty">
                También podemos integrar recorridos virtuales 360° de unidades
                muestra y áreas comunes de Aura Nova para acelerar decisiones
                con compradores foráneos o que aún no visitan Playa del Carmen.
              </p>
              <p className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-DEFAULT border border-outline bg-surface px-3 py-1.5 font-body text-label-sm font-normal text-on-surface-muted">
                <span className="font-semibold text-emerald-ink">
                  Requisito:
                </span>
                <span>
                  Se realiza con fotografías reales en unidades muestra o áreas
                  terminadas.
                </span>
              </p>
            </div>
          </div>

          <CloudPanoEmbed tourId={CLOUDPANO_TOUR_ID} />
        </div>
      </div>

      {/* Modal Lightbox */}
      {modalItem && (
        <div
          onClick={() => setModalItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-md"
          role="dialog"
          aria-modal="true"
          aria-label={modalItem.title}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative overflow-hidden rounded-xl border border-outline bg-surface shadow-2xl ${
              modalItem.aspectRatio === "9/16"
                ? "w-full max-w-sm"
                : "w-full max-w-4xl"
            }`}
          >
            <button
              type="button"
              onClick={() => setModalItem(null)}
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-charcoal/75 text-white transition-colors duration-state-change hover:bg-charcoal"
              aria-label="Cerrar vista ampliada"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {modalItem.type === "video" && modalItem.src && (
              <video
                src={modalItem.src}
                controls
                autoPlay
                playsInline
                className={`w-full bg-charcoal ${
                  modalItem.aspectRatio === "9/16"
                    ? "aspect-[9/16]"
                    : "aspect-video"
                }`}
              />
            )}

            <div className="border-t border-outline bg-surface px-5 py-3.5 text-on-surface">
              <p className="font-headline text-title-md font-medium">
                {modalItem.title}
              </p>
              <p className="font-body text-label-sm font-normal text-on-surface-muted">
                {modalItem.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
