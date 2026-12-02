import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhotoGallery from "@/components/PhotoGallery";
import { getGallery, getPortfolioGalleries } from "@/sanity/queries";

// Pages refresh themselves every minute, so photos added in the studio
// show up without redeploying. New galleries are created on first visit.
export const revalidate = 60;

export async function generateStaticParams() {
  const galleries = await getPortfolioGalleries();
  return galleries.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const gallery = await getGallery("portfolio", slug);
  return gallery
    ? {
        title: `${gallery.title} | Yassyn Nizeyimana`,
        description: `${gallery.title} photography by Yassyn Nizeyimana.`,
      }
    : {};
}

// Galleries that have a header video in public/header-videos/<slug>.mp4.
const headerVideos: Record<string, string> = {
  streetstyle: "/header-videos/streetstyle.mp4",
};

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const gallery = await getGallery("portfolio", slug);
  if (!gallery || gallery.photos.length === 0) notFound();

  return (
    <PhotoGallery
      title={gallery.title}
      eyebrow={gallery.category ?? "Fashion"}
      photos={gallery.photos}
      headerVideo={headerVideos[slug]}
    />
  );
}
