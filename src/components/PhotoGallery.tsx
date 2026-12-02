import Header from "@/components/Header";
import ClickableGallery from "@/components/ClickableGallery";
import BackLink from "@/components/BackLink";
import BackToTop from "@/components/BackToTop";
import SanityImage from "@/components/SanityImage";
import type { SanityPhoto } from "@/sanity/queries";

export default function PhotoGallery({
  title,
  eyebrow = "Fashion",
  photos,
  backHref = "/portfolios",
  backLabel = "Back to Portfolios",
  headerImage = false,
}: {
  title: string;
  eyebrow?: string;
  photos: SanityPhoto[];
  backHref?: string;
  backLabel?: string;
  // Show the first photo as a big title image (used by the Editorial page).
  headerImage?: boolean;
}) {
  const hero = photos[0];
  // Crop the title image around the focus point set in the studio.
  const heroPosition = `${(hero?.focusX ?? 0.5) * 100}% ${(hero?.focusY ?? 0.5) * 100}%`;

  return (
    <div className="min-h-dvh bg-black">
      <Header active="Portfolios" />
      <BackLink href={backHref} label={backLabel} />

      {/* Title */}
      {headerImage && hero ? (
        <div className="relative h-[70vh] w-full overflow-hidden">
          <SanityImage
            src={hero.src}
            alt={hero.alt || `${title} photography by Yassyn Nizeyimana`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: heroPosition }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-start px-6 pb-8 text-left sm:px-16 sm:pb-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/80 sm:text-xs">
              {eyebrow}
            </p>
            <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-2xl uppercase leading-tight tracking-[0.04em] text-white sm:text-4xl">
              {title}
            </h1>
          </div>
        </div>
      ) : (
      <div className="px-6 pb-2 pt-8 text-center sm:pt-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl uppercase tracking-[0.06em] text-white sm:text-4xl">
          {title}
        </h1>
      </div>
      )}

      {/* Masonry gallery: click a photo to view it large */}
      <ClickableGallery
        photos={photos}
        label={title}
        className="columns-2 gap-2 px-2 py-8 sm:gap-4 sm:px-4 sm:py-16 md:columns-3 xl:columns-4"
      />

      <BackToTop />

      {/* Contact CTA */}
      <div className="border-t border-white/10 bg-neutral-900 py-16 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
          Interested in working together?
        </p>
        <a
          href="mailto:Adussyn@gmail.com"
          className="mt-6 inline-block border border-white/50 px-10 py-4 text-xs font-medium uppercase tracking-[0.25em] text-white/80 transition-colors hover:border-white hover:text-white"
        >
          Get In Touch
        </a>
      </div>
    </div>
  );
}
