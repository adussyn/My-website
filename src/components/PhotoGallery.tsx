import Header from "@/components/Header";
import ClickableGallery from "@/components/ClickableGallery";
import BackLink from "@/components/BackLink";
import BackToTop from "@/components/BackToTop";
import type { SanityPhoto } from "@/sanity/queries";

export default function PhotoGallery({
  title,
  eyebrow = "Fashion",
  photos,
  backHref = "/portfolios",
  backLabel = "Back to Portfolios",
}: {
  title: string;
  eyebrow?: string;
  photos: SanityPhoto[];
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="min-h-dvh bg-black">
      <Header active="Portfolios" />
      <BackLink href={backHref} label={backLabel} />

      {/* Title */}
      <div className="px-6 pb-2 pt-8 text-center sm:pt-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl uppercase tracking-[0.06em] text-white sm:text-4xl">
          {title}
        </h1>
      </div>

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
