import { client } from "./client";

export type SanityPhoto = {
  src: string;
  width: number;
  height: number;
  alt?: string;
  // Focus point of the photo (0 to 1), used to crop the big header picture.
  focusX?: number;
  focusY?: number;
};

export type Gallery = {
  title: string;
  slug: string;
  kind: "portfolio" | "event";
  category?: string;
  order?: number;
  photos: SanityPhoto[];
};

// Every photo becomes { src, width, height, alt, focusX, focusY }.
const photoFields = `{
  "src": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  alt,
  "focusX": hotspot.x,
  "focusY": hotspot.y
}`;

const galleryFields = `{
  title,
  "slug": slug.current,
  kind,
  category,
  order,
  "photos": photos[defined(asset)]${photoFields}
}`;

export function getPortfolioGalleries(): Promise<Gallery[]> {
  return client.fetch(
    `*[_type == "gallery" && kind == "portfolio" && defined(slug.current)]
      | order(order asc, title asc) ${galleryFields}`
  );
}

export function getEventGalleries(): Promise<Gallery[]> {
  return client.fetch(
    `*[_type == "gallery" && kind == "event" && defined(slug.current)]
      | order(order asc, title asc) ${galleryFields}`
  );
}

export function getGallery(
  kind: "portfolio" | "event",
  slug: string
): Promise<Gallery | null> {
  return client.fetch(
    `*[_type == "gallery" && kind == $kind && slug.current == $slug][0] ${galleryFields}`,
    { kind, slug }
  );
}

export type WeddingPageData = {
  hero: SanityPhoto | null;
  standsFor: SanityPhoto | null;
  contact: SanityPhoto | null;
  photos: SanityPhoto[];
  couples: { names: string; photo: SanityPhoto }[];
};

export function getWeddingPage(): Promise<WeddingPageData | null> {
  return client.fetch(
    `*[_id == "weddingPage"][0] {
      "hero": heroImage${photoFields},
      "standsFor": standsForImage${photoFields},
      "contact": contactImage${photoFields},
      "photos": photos[defined(asset)]${photoFields},
      "couples": couples[defined(photo.asset)]{
        names,
        "photo": photo${photoFields}
      }
    }`
  );
}
