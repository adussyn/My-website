import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";

const photos: GalleryPhoto[] = [
  { file: "sport-01", width: 1500, height: 1000 },
  { file: "sport-02", width: 1500, height: 2250 },
  { file: "sport-03", width: 1500, height: 1875 },
  { file: "sport-04", width: 1500, height: 1875 },
  { file: "sport-05", width: 1500, height: 1875 },
  { file: "sport-06", width: 1500, height: 1875 },
  { file: "sport-07", width: 1500, height: 1875 },
  { file: "sport-08", width: 1500, height: 1875 },
  { file: "sport-09", width: 1500, height: 2250 },
  { file: "sport-10", width: 1500, height: 2250 },
  { file: "sport-11", width: 1500, height: 2250 },
  { file: "sport-12", width: 1500, height: 2250 },
  { file: "sport-13", width: 1500, height: 2250 },
  { file: "sport-14", width: 1500, height: 2250 },
  { file: "sport-15", width: 1500, height: 1000 },
  { file: "sport-16", width: 1500, height: 2250 },
  { file: "sport-17", width: 1500, height: 2250 },
  { file: "sport-18", width: 1500, height: 1000 },
  { file: "sport-19", width: 1500, height: 1000 },
  { file: "sport-20", width: 1500, height: 1875 },
  { file: "sport-21", width: 1500, height: 1000 },
  { file: "sport-22", width: 1500, height: 1875 },
  { file: "sport-23", width: 1500, height: 1000 },
  { file: "sport-24", width: 1500, height: 2250 },
  { file: "sport-25", width: 1500, height: 1000 },
  { file: "sport-26", width: 1500, height: 1000 },
  { file: "sport-27", width: 1500, height: 1000 },
  { file: "sport-28", width: 1500, height: 2250 },
  { file: "sport-29", width: 1500, height: 1000 },
  { file: "sport-30", width: 1500, height: 1000 },
  { file: "sport-31", width: 1500, height: 1875 },
];

export default function Page() {
  return (
    <PhotoGallery
      title="Sport"
      eyebrow="Fashion"
      folder="sport-photos"
      photos={photos}
      heroPosition="object-center"
    />
  );
}
