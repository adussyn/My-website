"use client";

import Image, { type ImageProps } from "next/image";
import sanityImageLoader from "@/sanity/image";

// next/image wired to Sanity's image service (resizes and converts on the fly).
export default function SanityImage(props: Omit<ImageProps, "loader">) {
  // eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through props
  return <Image {...props} loader={sanityImageLoader} />;
}
