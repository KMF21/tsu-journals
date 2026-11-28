import { CogIcon } from "@sanity/icons/Cog";
import type { StructureResolver } from "sanity/structure";

import { singletonTypes } from "./schemaTypes";

/**
 * Studio desk structure.
 * Milestone 2 adds: Pages · Journals → (details, issues, articles) · All issues · All articles
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("TSU Journals")
    .items([
      S.listItem()
        .title("Site settings")
        .id("siteSettings")
        .icon(CogIcon)
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Site settings")),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !singletonTypes.has(item.getId() ?? "")),
    ]);
