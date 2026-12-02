"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SanityImage from "@/components/SanityImage";

export type PortfolioTile = {
  title: string;
  category: string;
  href: string;
  // A photo kept in /public, or one stored in Sanity.
  image: { type: "local"; src: string } | { type: "sanity"; src: string };
};

const filters = ["All", "Fashion", "Weddings", "Real Estate"];
const tileSizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw";

export default function PortfolioGrid({ tiles }: { tiles: PortfolioTile[] }) {
  const [active, setActive] = useState("All");

  const visible =
    active === "All" ? tiles : tiles.filter((tile) => tile.category === active);

  return (
    <>
      {/* Category filters */}
      <div className="flex flex-wrap items-center justify-center gap-3 border-b border-white/10 px-4 py-6 sm:gap-5">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActive(filter)}
            className={`rounded-full border px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors sm:text-xs ${
              active === filter
                ? "border-white bg-white text-black"
                : "border-white/30 text-white/80 hover:border-white hover:text-white"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Portfolio grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((tile) => (
          <Link
            key={tile.href}
            href={tile.href}
            className="group relative aspect-4/5 overflow-hidden"
          >
            {tile.image.type === "sanity" ? (
              <SanityImage
                src={tile.image.src}
                alt={tile.title}
                fill
                sizes={tileSizes}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <Image
                src={tile.image.src}
                alt={tile.title}
                fill
                sizes={tileSizes}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/50" />
            <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase tracking-[0.08em] text-white sm:text-3xl">
                {tile.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
