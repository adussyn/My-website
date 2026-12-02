import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";

const photos: GalleryPhoto[] = [
  { file: "realestate-01", width: 1500, height: 1022 },
  { file: "realestate-02", width: 1500, height: 1000 },
  { file: "realestate-03", width: 1500, height: 2251 },
  { file: "realestate-04", width: 1500, height: 1001 },
  { file: "realestate-05", width: 1500, height: 1000 },
  { file: "realestate-06", width: 1500, height: 1022 },
  { file: "realestate-07", width: 1500, height: 1000 },
  { file: "realestate-08", width: 1500, height: 1010 },
];

export default function Page() {
  return (
    <PhotoGallery
      title="Real Estate"
      eyebrow="Real Estate"
      folder="realestate-photos"
      photos={photos}
      heroPosition="object-center"
    />
  );
}
