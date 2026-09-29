"use client";

import { useEffect, useRef } from "react";

interface AutoplayVideoProps {
  src: string;
  /** Imagem exibida antes do video carregar (e com movimento reduzido). */
  poster: string;
  label: string;
  className?: string;
}

/**
 * Video mudo em loop que so carrega e toca quando esta visivel na tela.
 * Com prefers-reduced-motion, nao toca sozinho: mostra o poster com controles.
 */
export function AutoplayVideo({ src, poster, label, className }: AutoplayVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className={className}
    />
  );
}
