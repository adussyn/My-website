import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";

const photos: GalleryPhoto[] = [
  { file: "campaign-01", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-02", width: 1500, height: 1000, alt: "Only Winter Look" },
  { file: "campaign-03", width: 1500, height: 2250, alt: "MI-IE Look Book" },
  { file: "campaign-04", width: 1500, height: 2250 },
  { file: "campaign-05", width: 1500, height: 2250 },
  { file: "campaign-06", width: 1500, height: 1875 },
  { file: "campaign-07", width: 1500, height: 2250 },
  { file: "campaign-08", width: 1500, height: 2250 },
  { file: "campaign-09", width: 1500, height: 2250 },
  { file: "campaign-10", width: 1500, height: 2250 },
  { file: "campaign-11", width: 1500, height: 2250 },
  { file: "campaign-12", width: 1500, height: 2250 },
  { file: "campaign-13", width: 1500, height: 2250 },
  { file: "campaign-14", width: 1500, height: 2250 },
  { file: "campaign-15", width: 1500, height: 2250 },
  { file: "campaign-16", width: 1500, height: 2250 },
  { file: "campaign-17", width: 1500, height: 2250 },
  { file: "campaign-18", width: 1500, height: 2250 },
  { file: "campaign-19", width: 1500, height: 2250 },
  { file: "campaign-20", width: 1500, height: 2250 },
  { file: "campaign-21", width: 1500, height: 2250 },
  { file: "campaign-22", width: 1500, height: 2250 },
  { file: "campaign-23", width: 1500, height: 2250 },
  { file: "campaign-24", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-25", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-26", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-27", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-28", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-29", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-30", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-31", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-32", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-33", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-34", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-35", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-36", width: 1500, height: 2250, alt: "Nova Men" },
  { file: "campaign-37", width: 1500, height: 2250 },
  { file: "campaign-38", width: 1500, height: 2250 },
  { file: "campaign-39", width: 1500, height: 1000 },
  { file: "campaign-40", width: 1500, height: 1000 },
  { file: "campaign-41", width: 1500, height: 2250 },
  { file: "campaign-42", width: 1500, height: 2250 },
  { file: "campaign-43", width: 1500, height: 2250 },
  { file: "campaign-44", width: 1500, height: 2250 },
  { file: "campaign-45", width: 1500, height: 2250 },
  { file: "campaign-46", width: 1500, height: 2250 },
  { file: "campaign-47", width: 1500, height: 2250 },
  { file: "campaign-48", width: 1500, height: 1000 },
  { file: "campaign-49", width: 1500, height: 1875 },
  { file: "campaign-50", width: 1500, height: 2250 },
  { file: "campaign-51", width: 1500, height: 2250 },
  { file: "campaign-52", width: 1500, height: 2250 },
];

export default function Page() {
  return (
    <PhotoGallery
      title="Campaign"
      eyebrow="Fashion"
      folder="campaign-photos"
      photos={photos}
      heroPosition="object-[50%_48%]"
    />
  );
}
