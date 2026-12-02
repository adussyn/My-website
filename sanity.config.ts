"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "default",
  title: "Yassyn Photo",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // The Wedding page is a single entry, so hide "create new" for it.
    templates: (templates) =>
      templates.filter(({ schemaType }) => schemaType !== "weddingPage"),
  },
  document: {
    newDocumentOptions: (prev) =>
      prev.filter((item) => item.templateId !== "weddingPage"),
  },
  plugins: [structureTool({ structure })],
});
