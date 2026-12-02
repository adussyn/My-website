import type { Metadata } from "next";
import Header from "@/components/Header";
import PortfolioGrid, { type PortfolioTile } from "@/components/PortfolioGrid";
import { getPortfolioGalleries } from "@/sanity/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Portfolios | Yassyn Nizeyimana",
  description:
    "Fashion, editorial, campaign, sport, events, wedding and real estate photography by Yassyn Nizeyimana.",
};

// These two tiles open pages that are not simple galleries.
// `order` places them among the galleries added in the studio.
const fixedTiles: Array<PortfolioTile & { order: number }> = [
  {
    title: "Events",
    category: "Fashion",
    href: "/events",
    image: { type: "local", src: "/photos/photo-08.webp" },
    order: 50,
  },
  {
    title: "Wedding",
    category: "Weddings",
    href: "/wedding",
    image: { type: "local", src: "/photos/photo-02.webp" },
    order: 60,
  },
];

export default async function Portfolios() {
  const galleries = await getPortfolioGalleries();

  const cms = galleries
    .filter((g) => g.photos.length > 0)
    .map((g) => ({
      title: g.title,
      category: g.category ?? "Fashion",
      href: `/${g.slug}`,
      image: { type: "sanity" as const, src: g.photos[0].src },
      order: g.order ?? 100,
    }));

  const tiles = [...cms, ...fixedTiles]
    .sort((a, b) => a.order - b.order)
    .map(({ order, ...tile }) => {
      void order;
      return tile;
    });

  return (
    <div className="min-h-dvh bg-black">
      <Header active="Portfolios" />
      <PortfolioGrid tiles={tiles} />
    </div>
  );
}
