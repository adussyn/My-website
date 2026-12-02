import type { StructureResolver } from "sanity/structure";

// The studio menu: all galleries, plus the single Wedding page entry.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("gallery").title("Galleries"),
      S.listItem()
        .title("Wedding page")
        .id("weddingPage")
        .child(
          S.document()
            .schemaType("weddingPage")
            .documentId("weddingPage")
            .title("Wedding page")
        ),
    ]);
