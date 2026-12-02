import { defineArrayMember, defineField, defineType } from "sanity";

const altField = defineField({
  name: "alt",
  title: "Description (for accessibility and search)",
  type: "string",
});

export const weddingPage = defineType({
  name: "weddingPage",
  title: "Wedding page",
  type: "document",
  fields: [
    defineField({
      name: "heroImage",
      title: "Top picture",
      type: "image",
      description:
        "The big picture at the very top. Click the photo to choose which part stays visible.",
      options: { hotspot: true },
      fields: [altField],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "standsForImage",
      title: "\"We Stand For\" picture",
      type: "image",
      description: "The black-and-white picture behind the \"We Stand For\" text.",
      options: { hotspot: true },
      fields: [altField],
    }),
    defineField({
      name: "photos",
      title: "Gallery photos",
      type: "array",
      description: "The photo wall. Drag many in at once and drag to reorder.",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [altField],
        }),
      ],
    }),
    defineField({
      name: "couples",
      title: "Real couples",
      type: "array",
      description: "The row of couples near the bottom, with their names.",
      of: [
        defineArrayMember({
          type: "object",
          name: "couple",
          fields: [
            defineField({
              name: "names",
              title: "Names",
              type: "string",
              description: "For example: Kyra + Fabian",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "photo",
              title: "Photo",
              type: "image",
              options: { hotspot: true },
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "names", media: "photo" } },
        }),
      ],
    }),
    defineField({
      name: "contactImage",
      title: "Contact section background",
      type: "image",
      description: "Faded picture behind the contact form at the bottom.",
      options: { hotspot: true },
    }),
  ],
  preview: { prepare: () => ({ title: "Wedding page" }) },
});
