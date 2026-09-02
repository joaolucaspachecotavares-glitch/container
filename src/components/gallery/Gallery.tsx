"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ImageOff, ZoomIn } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  GALLERY_CATEGORIES,
  galleryImages,
  type GalleryCategory,
} from "@/data/gallery";
import { GalleryLightbox } from "./GalleryLightbox";

type Filter = "todas" | GalleryCategory;

const FILTERS: Array<{ key: Filter; label: string }> = [
  { key: "todas", label: "Todas" },
  ...(
    Object.entries(GALLERY_CATEGORIES) as [GalleryCategory, string][]
  ).map(([key, label]) => ({ key, label })),
];

function GalleryThumb({
  alt,
  src,
  onOpen,
  index,
}: {
  alt: string;
  src: string;
  onOpen: () => void;
  index: number;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ampliar foto: ${alt}`}
      className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-card border border-line bg-line/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
    >
      {failed ? (
        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,rgba(109,124,95,0.10)_0px,rgba(109,124,95,0.10)_10px,transparent_10px,transparent_20px)] p-4 text-center">
          <ImageOff className="h-5 w-5 text-olive/50" aria-hidden="true" />
          <code className="rounded bg-surface/80 px-2 py-0.5 text-[11px] text-ink-soft">
            {src.split("/").pop()}
          </code>
        </div>
      ) : (
        <>
          <Image
            src={src}
            alt={alt}
            width={800}
            height={600}
            loading={index < 4 ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            onError={() => setFailed(true)}
          />
          <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 text-ink opacity-0 transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </span>
        </>
      )}
    </button>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("todas");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleImages = useMemo(
    () =>
      filter === "todas"
        ? galleryImages
        : galleryImages.filter((image) => image.category === filter),
    [filter],
  );

  return (
    <div>
      <div
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        role="group"
        aria-label="Filtrar galeria por ambiente"
      >
        {FILTERS.map(({ key, label }) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(key)}
              className={cn(
                "shrink-0 rounded-pill border px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-olive-dark bg-olive-dark text-white"
                  : "border-line bg-surface text-ink-soft hover:border-olive/40 hover:text-ink",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      {visibleImages.length === 0 ? (
        <p className="mt-10 text-sm text-ink-soft">
          Ainda nao ha fotos nesta categoria. Em breve.
        </p>
      ) : (
        <div className="mt-8 sm:columns-2 lg:columns-3 [column-gap:1rem]">
          {visibleImages.map((image, index) => (
            <GalleryThumb
              key={image.src}
              src={image.src}
              alt={image.alt}
              index={index}
              onOpen={() => setLightboxIndex(index)}
            />
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={visibleImages}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
