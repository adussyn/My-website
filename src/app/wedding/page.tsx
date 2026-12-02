import Image from "next/image";
import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";

const galleryPhotos = [
  "wedding-rings-box",
  "wedding-couple-field-walk",
  "wedding-dress-back-detail",
  "wedding-couple-window-portrait",
  "wedding-aisle-path",
  "wedding-rings-abstract",
  "wedding-couple-portrait-outdoor",
  "wedding-bride-robe-laugh",
  "wedding-champagne-reception",
  "wedding-bride-blue-dress",
  "wedding-couple-kiss-forest",
  "wedding-couple-balloon-silhouette",
  "wedding-party-group",
  "wedding-bride-hallway",
  "wedding-groom-lifting-bride",
  "wedding-bouquet-detail",
  "wedding-rings-golden-light",
  "wedding-groom-carry-bride-field",
  "wedding-makeup-artist-candid",
  "wedding-couple-holding-hands",
  "wedding-dress-beaded-detail",
  "wedding-couple-night-portrait",
  "wedding-aisle-bride-walking",
];

const couples = [
  { names: "Kyra + Fabian", photo: "wedding-couple-window-portrait" },
  { names: "Ayman + Umaima", photo: "wedding-ayman-umaima" },
  { names: "Nasra + Egide", photo: "wedding-couple-field-walk" },
  { names: "Jolie + Simon", photo: "wedding-jolie-simon" },
  { names: "Laura + Romano", photo: "wedding-laura-romano" },
];

export default function Wedding() {
  return (
    <div className="min-h-dvh bg-black">
      <Header />

      {/* Hero */}
      <div className="relative h-[92vh] w-full overflow-hidden">
        <Image
          src="/wedding-photos/wedding-hero-aerial.jpg"
          alt="Aerial view of bride and groom lying together on a pier"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/40" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start px-6 pb-8 text-left sm:px-16 sm:pb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/80 sm:text-xs">
            Weddings
          </p>
          <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-2xl uppercase leading-tight tracking-[0.04em] text-white sm:text-4xl">
            Your Wedding, Told As It Truly Felt
          </h1>
          <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-white/70 sm:text-xs">
            Germany &middot; Worldwide
          </p>
        </div>
      </div>

      {/* We stand for */}
      <div className="relative h-[80vh] w-full overflow-hidden">
        <Image
          src="/wedding-photos/wedding-stands-for.jpg"
          alt="Bride and groom laughing, running together across a park"
          fill
          sizes="100vw"
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex items-center justify-center px-6 sm:justify-end sm:px-16">
          <div className="max-w-md text-center sm:text-left">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/80 sm:text-xs">
              We Stand For
            </p>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-3xl uppercase leading-tight tracking-[0.04em] text-white sm:text-4xl">
              Every Moment, Beautifully Remembered
            </h2>
            <a
              href="#contact"
              className="mt-8 inline-block border border-white/70 px-8 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white hover:text-black sm:text-xs"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Philosophy */}
      <div className="mx-auto max-w-2xl px-6 py-20 text-center sm:py-28">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
          Philosophy
        </p>
        <p className="mt-6 font-[family-name:var(--font-display)] text-xl leading-relaxed text-white/90 sm:text-2xl">
          My approach is rooted in authenticity. I believe that when you are
          asked to pose, you lose the magic of the moment and the essence of
          who you truly are.
        </p>
      </div>

      {/* Masonry gallery */}
      <div className="columns-1 gap-3 px-3 pb-20 sm:columns-2 sm:gap-4 sm:px-4 lg:columns-3 xl:columns-4">
        {galleryPhotos.map((photo) => (
          <div
            key={photo}
            className="mb-3 break-inside-avoid overflow-hidden sm:mb-4"
          >
            <Image
              src={`/wedding-photos/${photo}.jpg`}
              alt=""
              width={800}
              height={1200}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="h-auto w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Secure your date CTA */}
      <div className="border-t border-white/10 bg-neutral-900 py-16 text-center">
        <a
          href="#contact"
          className="inline-block border border-white/50 px-10 py-4 text-xs font-medium uppercase tracking-[0.25em] text-white/80 transition-colors hover:border-white hover:text-white"
        >
          Secure Your Date
        </a>
      </div>

      {/* Real couples */}
      <div className="border-t border-white/10 px-4 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
          {couples.map((couple) => (
            <div key={couple.names} className="text-center">
              <div className="relative aspect-3/4 overflow-hidden">
                <Image
                  src={`/wedding-photos/${couple.photo}.jpg`}
                  alt={couple.names}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover grayscale"
                />
              </div>
              <p className="mt-4 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.1em] text-white">
                {couple.names}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <ContactSection
        variant="wedding"
        image="/wedding-photos/wedding-bouquet-detail.jpg"
      />
    </div>
  );
}
