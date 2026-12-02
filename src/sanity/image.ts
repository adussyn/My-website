import type { ImageLoaderProps } from "next/image";

// Lets next/image ask Sanity's image service for the right size and format
// directly, so Vercel's own image limits are not used up.
export default function sanityImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality || 80));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  return url.toString();
}
