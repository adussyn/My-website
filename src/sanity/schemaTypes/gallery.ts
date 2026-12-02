import { defineArrayMember, defineField, defineType } from "sanity";

// Top-level URLs that already belong to other pages. A portfolio gallery
// cannot use one of these as its address.
const RESERVED_SLUGS = [
  "about",
  "api",
  "contact",
  "events",
  "portfolios",
  "studio",
  "wedding",
];

export const gallery = defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Shown as the big heading on the gallery page.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description:
        "The end of the page address, made from the title. Click Generate.",
      options: { source: "title", maxLength: 80 },
      validation: (rule) =>
        rule.required().custom((value, context) => {
          const slug = value?.current;
          const kind = (context.document as { kind?: string } | undefined)?.kind;
          if (slug && kind !== "event" && RESERVED_SLUGS.includes(slug)) {
            return `"${slug}" is already used by another page. Pick a different address.`;
          }
          return true;
        }),
    }),
    defineField({
      name: "kind",
      title: "Where does it appear?",
      type: "string",
      initialValue: "portfolio",
      options: {
        list: [
          { title: "Portfolios page (a main gallery)", value: "portfolio" },
          { title: "Events page (one fashion show or event)", value: "event" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category (for the filter buttons)",
      type: "string",
      initialValue: "Fashion",
      options: { list: ["Fashion", "Weddings", "Real Estate"], layout: "radio" },
      hidden: ({ document }) => document?.kind === "event",
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Smaller numbers appear first. Leave 100 to put it last.",
      initialValue: 100,
    }),
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      description:
        "Drag many photos in at once. Drag them to reorder. The first photo is the big header picture and the card cover.",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Description (for accessibility and search)",
              type: "string",
            }),
          ],
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
  ],
  orderings: [
    {
      title: "Order, then title",
      name: "orderTitle",
      by: [
        { field: "order", direction: "asc" },
        { field: "title", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "title", kind: "kind", media: "photos.0", photos: "photos" },
    prepare({ title, kind, media, photos }) {
      const count = Array.isArray(photos) ? photos.length : 0;
      return {
        title,
        subtitle: `${kind === "event" ? "Event" : "Portfolio"} · ${count} photos`,
        media,
      };
    },
  },
});
