import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PhotoGallery from "@/components/PhotoGallery";
import { getEventGalleries, getGallery } from "@/sanity/queries";

export const revalidate = 60;

export async function generateStaticParams() {
  const shows = await getEventGalleries();
  return shows.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const show = await getGallery("event", slug);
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
  const show = await getGallery("event", slug);
  if (!show || show.photos.length === 0) notFound();

  return (
    <PhotoGallery
      title={show.title}
      eyebrow="Events"
      photos={show.photos}
      backHref="/events"
      backLabel="Back to Events"
    />
  );
}
