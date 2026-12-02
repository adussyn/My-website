import Image from "next/image";
import Header from "@/components/Header";

const galleryPhotos: { file: string; width: number; height: number }[] = [
  { file: "street-01", width: 1500, height: 2250 },
  { file: "street-02", width: 1500, height: 2250 },
  { file: "street-03", width: 1500, height: 2250 },
  { file: "street-04", width: 1500, height: 2250 },
  { file: "street-05", width: 1500, height: 2250 },
  { file: "street-06", width: 1500, height: 2250 },
  { file: "street-07", width: 1500, height: 2250 },
  { file: "street-08", width: 1500, height: 2250 },
  { file: "street-09", width: 1500, height: 2250 },
  { file: "street-10", width: 1500, height: 2250 },
  { file: "street-11", width: 1500, height: 2250 },
  { file: "street-12", width: 1500, height: 2250 },
  { file: "street-13", width: 1500, height: 2250 },
  { file: "street-14", width: 1500, height: 2250 },
  { file: "street-15", width: 1500, height: 2250 },
  { file: "street-16", width: 1500, height: 2250 },
  { file: "street-17", width: 1500, height: 2250 },
  { file: "street-18", width: 1500, height: 2250 },
  { file: "street-19", width: 1500, height: 2250 },
  { file: "street-20", width: 1500, height: 2250 },
  { file: "street-21", width: 1500, height: 2250 },
  { file: "street-22", width: 1500, height: 2250 },
  { file: "street-23", width: 1500, height: 2250 },
  { file: "street-24", width: 1500, height: 2250 },
  { file: "street-25", width: 1500, height: 2250 },
  { file: "street-26", width: 1500, height: 2250 },
  { file: "street-27", width: 1500, height: 2250 },
  { file: "street-28", width: 1500, height: 2250 },
  { file: "street-29", width: 1500, height: 2250 },
  { file: "street-30", width: 1500, height: 2250 },
  { file: "street-31", width: 1500, height: 2250 },
  { file: "street-32", width: 1500, height: 1000 },
  { file: "street-33", width: 1500, height: 2250 },
  { file: "street-34", width: 1500, height: 2250 },
  { file: "street-35", width: 1500, height: 2250 },
  { file: "street-36", width: 1500, height: 2250 },
  { file: "street-37", width: 1500, height: 2250 },
  { file: "street-38", width: 1500, height: 2250 },
  { file: "street-39", width: 1500, height: 2250 },
  { file: "street-40", width: 1500, height: 2250 },
  { file: "street-41", width: 1500, height: 2250 },
  { file: "street-42", width: 1500, height: 2250 },
  { file: "street-43", width: 1500, height: 2250 },
  { file: "street-44", width: 1500, height: 2250 },
  { file: "street-45", width: 1500, height: 2250 },
  { file: "street-46", width: 1500, height: 2250 },
  { file: "street-47", width: 1500, height: 2250 },
  { file: "street-48", width: 1500, height: 2250 },
  { file: "street-49", width: 1500, height: 2250 },
  { file: "street-50", width: 1500, height: 2250 },
  { file: "street-51", width: 1500, height: 2250 },
  { file: "street-52", width: 1500, height: 2250 },
  { file: "street-53", width: 1500, height: 2250 },
  { file: "street-54", width: 1500, height: 2250 },
  { file: "street-55", width: 1500, height: 2250 },
  { file: "street-56", width: 1500, height: 2250 },
  { file: "street-57", width: 1500, height: 1875 },
  { file: "street-58", width: 1500, height: 2250 },
  { file: "street-59", width: 1500, height: 1875 },
  { file: "street-60", width: 1500, height: 1875 },
  { file: "street-61", width: 1500, height: 2250 },
  { file: "street-62", width: 1500, height: 2250 },
  { file: "street-63", width: 1500, height: 2250 },
  { file: "street-64", width: 1500, height: 2250 },
  { file: "street-65", width: 1500, height: 2250 },
];

export default function StreetStyle() {
  return (
    <div className="min-h-dvh bg-black">
      <Header active="Portfolios" />

      {/* Hero */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <Image
          src="/streetstyle-photos/street-01.webp"
          alt="Street style fashion photography by Yassyn Nizeyimana"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start px-6 pb-8 text-left sm:px-16 sm:pb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/80 sm:text-xs">
            Fashion
          </p>
          <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-2xl uppercase leading-tight tracking-[0.04em] text-white sm:text-4xl">
            Street Style
          </h1>
        </div>
      </div>

      {/* Masonry gallery */}
      <div className="columns-1 gap-3 px-3 py-12 sm:columns-2 sm:gap-4 sm:px-4 sm:py-16 lg:columns-3 xl:columns-4">
        {galleryPhotos.map((photo, i) => (
          <div
            key={photo.file}
            className="mb-3 break-inside-avoid overflow-hidden sm:mb-4"
          >
            <Image
              src={`/streetstyle-photos/${photo.file}.webp`}
              alt={`Street style photo ${i + 1}`}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="h-auto w-full object-cover"
            />
          </div>
        ))}
      </div>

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
