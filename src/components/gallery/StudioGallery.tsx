"use client";

import { useState } from "react";
import { GalleryThumb } from "./Gallery";
import { GalleryLightbox, type LightboxImage } from "./GalleryLightbox";

/** Mosaico simples (sem filtros) com lightbox, usado na pagina de cada studio. */
export function StudioGallery({ images }: { images: LightboxImage[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="sm:columns-2 lg:columns-3 [column-gap:1rem]">
        {images.map((image, index) => (
          <GalleryThumb
            key={image.src}
            src={image.src}
            alt={image.alt}
            index={index}
            onOpen={() => setLightboxIndex(index)}
          />
        ))}
      </div>

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
