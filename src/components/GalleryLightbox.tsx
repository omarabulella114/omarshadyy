"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryImage {
  image_url: string;
}

interface GalleryLightboxProps {
  images: GalleryImage[];
  projectTitle: string;
}

export default function GalleryLightbox({ images, projectTitle }: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  const prev = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, [images.length]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in-up animation-delay-400">
        {images.map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${projectTitle} image ${idx + 1} fullscreen`}
            className="group relative aspect-[4/3] w-full overflow-hidden bg-black/5 cursor-zoom-in text-left"
          >
            <Image
              src={img.image_url}
              alt={`${projectTitle} — image ${idx + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={80}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-10"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-50 p-2 text-white/70 hover:text-white transition-colors"
          >
            <X size={26} strokeWidth={1.5} />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous image"
                className="absolute left-3 md:left-6 z-50 p-3 text-white/70 hover:text-white transition-colors"
              >
                <ChevronLeft size={32} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next image"
                className="absolute right-3 md:right-6 z-50 p-3 text-white/70 hover:text-white transition-colors"
              >
                <ChevronRight size={32} strokeWidth={1.5} />
              </button>
            </>
          )}

          <div
            className="relative w-full h-full max-w-6xl max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[activeIndex].image_url}
              alt={`${projectTitle} — image ${activeIndex + 1}`}
              fill
              sizes="100vw"
              quality={90}
              className="object-contain"
              priority
            />
          </div>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] text-white/60 uppercase">
            {activeIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
