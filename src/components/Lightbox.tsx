"use client";

import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxSlide {
  src: string;
  title?: string;
  subtitle?: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  index: number;
  onClose: () => void;
  onIndexChange: (next: number) => void;
  actionLabel?: string;
  onAction?: () => void;
}

export function Lightbox({
  slides,
  index,
  onClose,
  onIndexChange,
  actionLabel,
  onAction,
}: LightboxProps) {
  const current = slides[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && slides.length > 1) {
        onIndexChange((index + 1) % slides.length);
      }
      if (e.key === "ArrowLeft" && slides.length > 1) {
        onIndexChange((index - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onIndexChange, slides.length]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Visor de imágenes"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar visor"
          className="absolute -top-12 right-0 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-sm text-white hover:bg-white/20 transition cursor-pointer"
        >
          <X className="h-4 w-4" />
          Cerrar
        </button>

        <div className="relative w-full overflow-hidden rounded-2xl bg-zinc-950 border border-white/10 shadow-2xl">
          <img
            src={current.src}
            alt={current.title || "Imagen de referencia"}
            className="w-full max-h-[72vh] object-contain mx-auto bg-zinc-950"
          />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Imagen anterior"
                onClick={() => onIndexChange((index - 1 + slides.length) % slides.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white hover:bg-black/80 transition cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Imagen siguiente"
                onClick={() => onIndexChange((index + 1) % slides.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white hover:bg-black/80 transition cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 w-full px-1 text-white">
          <div>
            {current.title && (
              <p className="font-display text-lg font-medium">{current.title}</p>
            )}
            {current.subtitle && (
              <p className="text-sm text-zinc-300 mt-0.5">{current.subtitle}</p>
            )}
            {slides.length > 1 && (
              <p className="text-xs text-zinc-400 mt-1">
                {index + 1} de {slides.length}
              </p>
            )}
          </div>
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="rounded-full bg-[#A67C52] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#8C6239] transition cursor-pointer"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
