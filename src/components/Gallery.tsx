"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ArrowUpRight } from "lucide-react";

type GalleryImage = {
  label: string;
  category: string;
  image: string;
  alt: string;
};

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  return (
    <>
      <div className="gallery-grid">
        {images.map((image, i) => (
          <button
            key={image.label}
            className={`gallery-item gallery-item-${i % 3}`}
            onClick={() => setSelected(image)}
            aria-label={`View ${image.label}`}
          >
            <span className="gallery-thumb">
              <Image
                src={image.image}
                alt={image.alt}
                fill
                sizes="(max-width: 620px) 50vw, 33vw"
                className="gallery-thumb-img"
              />
            </span>
            <small>{image.category}</small>
            <strong>
              {image.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </strong>
          </button>
        ))}
      </div>
      {selected && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selected.label}
          onClick={() => setSelected(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelected(null)}
            aria-label="Close image"
          >
            <X />
          </button>
          <div
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.image}
              alt={selected.alt}
              fill
              sizes="90vw"
              className="lightbox-img"
            />
          </div>
          <p>
            {selected.label} <span>· Illustrative image</span>
          </p>
        </div>
      )}
    </>
  );
}
