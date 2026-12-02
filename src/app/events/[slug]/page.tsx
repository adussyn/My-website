import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhotoGallery from "@/components/PhotoGallery";
import { eventShows } from "../shows";

export const dynamicParams = false;

export function generateStaticParams() {
  return eventShows.map((show) => ({ slug: show.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const show = eventShows.find((s) => s.slug === slug);
  return show
    ? {
        title: `${show.title} | Events | Yassyn Nizeyimana`,
        description: `${show.title}: fashion event photography by Yassyn Nizeyimana.`,
      }
    : {};
}

export default async function EventShow({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const show = eventShows.find((s) => s.slug === slug);
  if (!show) notFound();

  return (
    <PhotoGallery
      title={show.title}
      eyebrow="Events"
      folder={`events-photos/${show.slug}`}
      photos={show.photos}
      heroPosition="object-center"
    />
  );
}
