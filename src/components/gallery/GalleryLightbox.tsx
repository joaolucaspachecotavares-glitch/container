"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { trapFocus } from "@/lib/focus-trap";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  photo: { pt: "Foto", es: "Foto", en: "Photo" },
  of: { pt: "de", es: "de", en: "of" },
  close: { pt: "Fechar galeria", es: "Cerrar galería", en: "Close gallery" },
  previous: { pt: "Foto anterior", es: "Foto anterior", en: "Previous photo" },
  next: { pt: "Próxima foto", es: "Foto siguiente", en: "Next photo" },
} satisfies Record<string, L10n>;

export interface LightboxImage {
  src: string;
  alt: L10n;
  caption?: L10n;
}

interface GalleryLightboxProps {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onNavigate: (_nextIndex: number) => void;
}

export function GalleryLightbox({
  images,
  index,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const current = images[index];
  const count = images.length;

  const goPrev = useCallback(
    () => onNavigate((index - 1 + count) % count),
    [index, count, onNavigate],
  );
  const goNext = useCallback(
    () => onNavigate((index + 1) % count),
    [index, count, onNavigate],
  );

  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = original;
      previouslyFocused.current?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "Tab") {
        trapFocus(event, dialogRef.current);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [goPrev, goNext, onClose]);

  if (!current) return null;

  const altText = t(current.alt);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm animate-fade-in sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${t(COPY.photo)} ${index + 1} ${t(COPY.of)} ${count}: ${altText}`}
        className="relative flex w-full max-w-5xl flex-col"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t(COPY.close)}
          className="absolute -top-2 right-0 z-10 inline-flex h-11 w-11 -translate-y-full items-center justify-center rounded-full bg-cream text-ink shadow-soft transition-colors hover:bg-white sm:-right-2"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative overflow-hidden rounded-card bg-ink">
          <div className="relative aspect-[16/10]">
            <Image
              src={current.src}
              alt={altText}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-contain"
              priority
            />
          </div>

          <button
            type="button"
            onClick={goPrev}
            aria-label={t(COPY.previous)}
            className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-ink shadow-soft transition-colors hover:bg-cream"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={t(COPY.next)}
            className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-ink shadow-soft transition-colors hover:bg-cream"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4 text-cream">
          <p className="text-sm">
            {t(current.caption ?? current.alt)}
          </p>
          <p className="shrink-0 text-xs text-cream/70" aria-hidden="true">
            {index + 1} / {count}
          </p>
        </div>
      </div>
    </div>
  );
}
