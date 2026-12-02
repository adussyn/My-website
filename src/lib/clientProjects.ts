// Client project portal data.
//
// Each project is opened through a personal link: /p/<token>
// The token is the only "password", so make it long and random.
// Generate one with:  node -e "console.log(require('crypto').randomBytes(12).toString('hex'))"
//
// To move a project forward, change `stage` and fill in the matching fields:
//   offer     → client sees the offer and can accept it
//   booked    → client sees the shoot plan (date, place, briefing)
//   delivered → client sees the gallery link and invoice
//   cancelled → client sees a short cancellation notice

export type ProjectStage = "offer" | "booked" | "delivered" | "cancelled";

export type LineItem = {
  label: string;
  detail?: string;
  amount: number; // EUR, net
};

export type ClientProject = {
  token: string;
  reference: string; // shown in the footer, e.g. YN-2026-001
  stage: ProjectStage;

  clientName: string; // company / brand
  contactName: string; // person you talk to
  category: string; // e.g. "Food & Drinks", "Fashion", "Event"
  title: string;
  summary: string;

  date?: string; // human readable, e.g. "Donnerstag, 18. Dezember 2026"
  time?: string; // e.g. "10:00 Uhr"
  location?: string;
  duration?: string;
  deliverables: string[];
  usage?: string; // usage rights / licence in plain words
  deliveryTime?: string;

  briefing?: string[]; // bullet points for the shoot day
  moodboardUrl?: string;

  lineItems: LineItem[];
  vatRate?: number; // e.g. 0.19 — leave undefined if no VAT is charged
  vatNote?: string; // shown when no VAT is charged (e.g. Kleinunternehmerregelung)
  validUntil?: string; // offer deadline

  galleryUrl?: string; // stage "delivered"
  invoiceUrl?: string; // stage "delivered"
  cancellationNote?: string; // stage "cancelled"

  heroImage?: string; // path in /public, optional
};

export const clientProjects: ClientProject[] = [
  {
    // Example project — adjust prices and details before sending the link.
    token: "7f3c9a1e5b2d48c6a0e4f9b1",
    reference: "YN-2026-001",
    stage: "offer",

    clientName: "Yuzu Coffee Culture",
    contactName: "Team Yuzu",
    category: "Food & Drinks",
    title: "Neue Getränke für die Menükarte",
    summary:
      "Wir fotografieren eure neuen Drinks so, dass man sie sofort bestellen möchte — sauber, hell und im Look von Yuzu. Die Bilder sind für die neue Menükarte, Instagram und eure Website gedacht.",

    date: "Termin nach Absprache",
    location: "Yuzu Coffee Culture, Hannover",
    duration: "ca. 3 Stunden vor Ort",
    deliverables: [
      "Bis zu 10 Getränke, je 1 Hauptbild + 1 Detail",
      "Bearbeitete Bilder in hoher Auflösung (Druck & Web)",
      "Zusätzlich 4:5-Formate für Instagram",
    ],
    usage: "Unbegrenzte Nutzung für Menükarte, Website und Social Media von Yuzu",
    deliveryTime: "Online-Galerie innerhalb von 7 Tagen",

    briefing: [
      "Getränke frisch zubereitet, ca. 15 Minuten vor Start",
      "Ruhiger Bereich am Fenster (Tageslicht), kurz vor oder nach Öffnungszeiten",
      "Gläser, Tassen und Deko, die zum Menü passen",
    ],

    lineItems: [
      { label: "Fotoshooting vor Ort", detail: "ca. 3 Stunden inkl. Aufbau", amount: 350 },
      { label: "Bildbearbeitung", detail: "bis zu 20 Bilder", amount: 150 },
      { label: "Nutzungsrechte", detail: "Menükarte, Web & Social Media", amount: 100 },
    ],
    vatRate: 0.19,
    validUntil: "31. Dezember 2026",
  },
  {
    // Demo for the "delivered" stage — not a real client.
    token: "demo-abschluss-2c8e41",
    reference: "YN-DEMO-002",
    stage: "delivered",
    clientName: "Anna & Jonas",
    contactName: "Anna & Jonas",
    category: "Hochzeit",
    title: "Eure Hochzeitsreportage",
    summary: "Ganztägige Hochzeitsreportage — von den Vorbereitungen bis zur Party.",
    date: "Samstag, 12. September 2026",
    time: "11:00 Uhr",
    location: "Hannover",
    duration: "ca. 10 Stunden",
    deliverables: ["Ca. 400 bearbeitete Bilder", "Online-Galerie zum Teilen mit Familie & Gästen"],
    usage: "Private Nutzung ohne Einschränkung",
    lineItems: [{ label: "Hochzeitsreportage ganztags", amount: 1800 }],
    vatRate: 0.19,
    galleryUrl: "https://yassyn-photo.com",
    heroImage: "/wedding-photos/wedding-couple-field-walk.jpg",
  },
];

export function getClientProject(token: string): ClientProject | undefined {
  return clientProjects.find((p) => p.token === token);
}
