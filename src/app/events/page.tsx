import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";

const photos: GalleryPhoto[] = [
  { file: "events-01", width: 1500, height: 1000, alt: "William Fan" },
  { file: "events-02", width: 1500, height: 1000, alt: "Perfect Runway" },
  { file: "events-03", width: 1500, height: 1000, alt: "Fahmoda Fashion Show 2023  (THE NEW PERSPECTIVE)" },
  { file: "events-04", width: 1500, height: 1200, alt: "Perfect Runway Red Carpet" },
  { file: "events-05", width: 1500, height: 1000, alt: "Kati Schön & Patrizia Pepe/ Düsseldorf" },
  { file: "events-06", width: 1500, height: 2250, alt: "Rebekka Ruétz HW23" },
  { file: "events-07", width: 1500, height: 1000, alt: "Max&Co" },
  { file: "events-08", width: 1500, height: 1000, alt: "Kadewe" },
  { file: "events-09", width: 1500, height: 1000, alt: "Danny Reinke spring/summer 23" },
  { file: "events-10", width: 1500, height: 1000, alt: "GOP Fashion Stage" },
];

export default function Page() {
  return (
    <PhotoGallery
      title="Events"
      eyebrow="Fashion"
      folder="events-photos"
      photos={photos}
      heroPosition="object-center"
    />
  );
}
