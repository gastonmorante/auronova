"use client";

import { useState } from "react";
import { Film, Play, Volume2, X, CheckCircle2 } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";
import { withBasePath } from "@/config/site";

export function MediaGallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleCardAction = (item: GalleryItem) => {
    if (item.videoSrc) {
      setPlayingId((prev) => (prev === item.id ? null : item.id));
    } else {
      setSelectedItem(item);
    }
  };

  return (
    <div className="pt-md flex flex-col gap-lg">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-sm">
        <div className="flex flex-col gap-xs">
          <h3 className="font-title text-title-md text-on-surface">
            Formato vertical 9:16 listo para pauta y orgánico
          </h3>
          <p className="font-body text-body-md text-on-surface-muted">
            Piezas ágiles diseñadas para retener atención en Instagram Reels,
            TikTok, YouTube Shorts y envío directo por WhatsApp.
          </p>
        </div>
        <span className="font-mono text-mono-sm text-on-surface-muted bg-white border border-outline px-sm py-xs rounded-full self-start sm:self-auto shrink-0">
          4 piezas · 9:16 vertical
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg justify-items-center">
        {GALLERY_ITEMS.map((item) => {
          const hasVideo = Boolean(item.videoSrc);
          const isPlaying = playingId === item.id;

          return (
            <article
              key={item.id}
              className="w-full max-w-[270px] bg-charcoal rounded-2xl p-sm shadow-lg border border-outline flex flex-col"
            >
              <div className="relative aspect-[9/16] w-full rounded-xl overflow-hidden bg-charcoal">
                {hasVideo ? (
                  <video
                    src={item.videoSrc ? withBasePath(item.videoSrc) : undefined}
                    poster={item.posterSrc ? withBasePath(item.posterSrc) : undefined}
                    controls={isPlaying}
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                    onEnded={() => setPlayingId(null)}
                  />
                ) : (
                  <div
                    className={`w-full h-full bg-gradient-to-br ${item.gradientClass} flex flex-col justify-between p-md relative`}
                  >
                    {/* Subtle editorial architectural grid lines */}
                    <div
                      className="absolute inset-0 opacity-15 pointer-events-none"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)",
                        backgroundSize: "32px 32px",
                      }}
                      aria-hidden="true"
                    />
                  </div>
                )}

                {(!hasVideo || !isPlaying) && (
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/30 to-charcoal/40 flex flex-col justify-between p-md">
                    <div className="flex items-center justify-between gap-xs">
                      <span className="font-mono text-mono-sm text-on-charcoal bg-charcoal/80 border border-white/15 px-sm py-xs rounded-full">
                        Reel · {item.duration}
                      </span>
                      <span
                        className="w-7 h-7 rounded-full bg-charcoal/70 border border-white/15 flex items-center justify-center text-on-charcoal"
                        aria-hidden="true"
                      >
                        {hasVideo ? (
                          <Volume2 className="w-3.5 h-3.5" />
                        ) : (
                          <Film className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </div>

                    <div className="flex flex-col gap-sm">
                      <button
                        type="button"
                        onClick={() => handleCardAction(item)}
                        aria-label={`Ver ${item.title}`}
                        className="w-12 h-12 rounded-full bg-white text-on-surface flex items-center justify-center shadow-md hover:scale-105 transition-transform duration-state-change ease-state-change self-center mb-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coastal-cyan"
                      >
                        <Play
                          className="w-5 h-5 fill-current ml-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <div className="flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-coastal-cyan-soft">
                          {item.pillar}
                        </span>
                        <h4 className="font-title text-title-md text-on-charcoal leading-snug">
                          {item.title}
                        </h4>
                        <span className="font-mono text-mono-sm text-charcoal-muted">
                          {hasVideo
                            ? "Reproducir pieza"
                            : "Ver estructura del video"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Storyboard / Preview Modal for placeholder cards */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/80 flex items-center justify-center p-md sm:p-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-surface rounded-xl max-w-md w-full p-lg sm:p-xl border border-outline shadow-xl flex flex-col gap-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-mono text-mono-sm text-primary uppercase">
                  {selectedItem.pillar} · {selectedItem.duration}
                </span>
                <h4
                  id="reel-modal-title"
                  className="font-title text-headline-md text-on-surface"
                >
                  {selectedItem.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Cerrar vista previa"
                className="w-9 h-9 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-surface-alt transition-colors duration-state-change shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-body-md text-on-surface-muted">
              {selectedItem.description}
            </p>

            <div className="bg-surface-alt border border-outline rounded-lg p-md flex flex-col gap-xs">
              <span className="font-mono text-mono-sm text-aura-navy uppercase">
                Qué incluye esta pieza
              </span>
              <ul className="flex flex-col gap-xs pt-xs">
                {selectedItem.deliverables.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-xs font-body text-body-md text-on-surface"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-badge mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-xs flex items-center justify-between gap-md">
              <span className="font-mono text-mono-sm text-on-surface-muted">
                {selectedItem.projectTag}
              </span>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="bg-tech-blue hover:bg-aura-navy text-on-primary font-label text-label-lg px-md py-sm rounded-DEFAULT transition-colors duration-state-change"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
