"use client";

import { useEffect, useState } from "react";
import SanityImage from "@/components/SanityImage";
import type { SanityPhoto } from "@/sanity/queries";

const SLIDE_MS = 1100;
const FADE_MS = 380;
const MAX_SLIDES = 7;

// Big header that fades through a gallery's first photos with a slow zoom.
export default function HeaderSlideshow({
  photos,
  alt,
}: {
  photos: SanityPhoto[];
  alt: string;
}) {
  const slides = photos.slice(0, MAX_SLIDES);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      SLIDE_MS
    );
    return () => window.clearInterval(id);
  }, [slides.length]);

  return (
    <>
      {slides.map((photo, i) => {
        const isActive = i === active;
        // Quick "punch" cut: the next photo zooms in from slightly large and
        // sharpens while the old one fades out.
        const isPrevious = i === (active - 1 + slides.length) % slides.length;
        return (
          <div
            key={`${photo.src}-${i}`}
            aria-hidden={i !== 0}
            className="absolute inset-0 ease-out"
            style={{
              opacity: isActive ? 1 : 0,
              zIndex: isActive ? 2 : isPrevious ? 1 : 0,
              transform: isActive || isPrevious ? "scale(1)" : "scale(1.18)",
              filter: isActive || isPrevious ? "blur(0)" : "blur(6px)",
              transitionProperty: isActive ? "opacity, transform, filter" : "opacity",
              transitionDuration: `${FADE_MS}ms`,
            }}
          >
            <SanityImage
              src={photo.src}
              alt={i === 0 ? alt : ""}
              fill
              priority={i === 0}
              sizes="100vw"
              className="slideshow-zoom object-cover"
              style={{
                objectPosition: `${(photo.focusX ?? 0.5) * 100}% ${(photo.focusY ?? 0.5) * 100}%`,
                animation: isActive
                  ? `slow-zoom ${SLIDE_MS + FADE_MS}ms ease-out forwards`
                  : "none",
              }}
            />
          </div>
        );
      })}
    </>
  );
}
