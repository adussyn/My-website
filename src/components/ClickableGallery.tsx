"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SanityImage from "@/components/SanityImage";
import sanityImageLoader from "@/sanity/image";
import type { SanityPhoto } from "@/sanity/queries";

// Width used when a photo is opened full screen. Sanity never upscales past the
// original, so photos uploaded in full size stay sharp.
const LIGHTBOX_WIDTH = 2400;

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d={direction === "left" ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ClickableGallery({
  photos,
  label,
  className = "",
}: {
  photos: SanityPhoto[];
  // Used to describe photos, e.g. "Campaign" gives "Campaign photo 3".
  label: string;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<number | null>(null);
  const lastOpened = useRef<number | null>(null);

  const altFor = (photo: SanityPhoto, i: number) =>
    photo.alt || `${label} photo ${i + 1}`;

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback(
    (step: number) =>
      setOpen((current) =>
        current === null ? current : (current + step + photos.length) % photos.length
      ),
    [photos.length]
  );

  // Keyboard controls, page scroll lock, and focus handling while open.
  useEffect(() => {
    if (open === null) return;
    lastOpened.current = open;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close, go]);

  // Give focus back to the photo that was opened, when the viewer closes.
  useEffect(() => {
    if (open === null && lastOpened.current !== null) {
      triggerRefs.current[lastOpened.current]?.focus({ preventScroll: true });
      lastOpened.current = null;
    }
  }, [open]);

  // Load the next and previous photos in the background so arrows feel instant.
  useEffect(() => {
    if (open === null || photos.length < 2) return;
    for (const step of [1, -1]) {
      const neighbour = photos[(open + step + photos.length) % photos.length];
      const img = new window.Image();
      img.src = sanityImageLoader({ src: neighbour.src, width: LIGHTBOX_WIDTH, quality: 90 });
    }
  }, [open, photos]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <div className={className}>
        {photos.map((photo, i) => (
          <button
            key={`${photo.src}-${i}`}
            ref={(el) => {
              triggerRefs.current[i] = el;
            }}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`View ${altFor(photo, i)} larger`}
            className="mb-3 block w-full cursor-zoom-in break-inside-avoid overflow-hidden sm:mb-4"
          >
            <SanityImage
              src={photo.src}
              alt={altFor(photo, i)}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="h-auto w-full object-cover transition-opacity duration-300 hover:opacity-90"
            />
          </button>
        ))}
      </div>

      {current && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${label} photo viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          onClick={close}
          onTouchStart={(e) => {
            touchStart.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStart.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStart.current;
            touchStart.current = null;
            if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
          }}
        >
          <div className="relative h-full w-full">
            <SanityImage
              key={current.src}
              src={current.src}
              alt={altFor(current, open)}
              fill
              sizes="100vw"
              quality={90}
              priority
              className="object-contain p-3 sm:p-10"
            />
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center text-white/80 transition-colors hover:text-white sm:right-6 sm:top-6"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="m5 5 14 14M19 5 5 19" strokeLinecap="round" />
            </svg>
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous photo"
                className="absolute left-1 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/70 transition-colors hover:text-white sm:left-5"
              >
                <Arrow direction="left" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next photo"
                className="absolute right-1 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/70 transition-colors hover:text-white sm:right-5"
              >
                <Arrow direction="right" />
              </button>
            </>
          )}

          <p
            aria-live="polite"
            className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-[11px] uppercase tracking-[0.25em] text-white/60"
          >
            {open + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
