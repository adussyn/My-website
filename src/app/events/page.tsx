import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import BackLink from "@/components/BackLink";
import SanityImage from "@/components/SanityImage";
import { getEventGalleries } from "@/sanity/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Events | Yassyn Nizeyimana",
  description:
    "Fashion shows and events photographed by Yassyn Nizeyimana: runway, red carpet and backstage.",
};

export default async function Events() {
  const shows = (await getEventGalleries()).filter((s) => s.photos.length > 0);

  return (
    <div className="min-h-dvh bg-black">
      <Header active="Portfolios" />
      <BackLink />

      <div className="px-6 pb-10 pt-14 text-center sm:pt-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
          Fashion
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl uppercase tracking-[0.06em] text-white sm:text-4xl">
          Events
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {shows.map((show, i) => (
          <Link
            key={show.slug}
            href={`/events/${show.slug}`}
            className="group relative aspect-4/5 overflow-hidden"
          >
            <SanityImage
              src={show.photos[0].src}
              alt={show.title}
              fill
              priority={i < 4}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <h2 className="font-[family-name:var(--font-display)] text-xl uppercase tracking-[0.08em] text-white sm:text-2xl">
                {show.title}
              </h2>
              <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-white/70">
                {show.photos.length} photos
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
