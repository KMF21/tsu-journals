import type { StructureResolver } from "sanity/structure";

/**
 * Studio desk structure. Milestone 2 replaces this with:
 * Site settings · Pages · Journals → (details, issues, articles) · All issues · All articles
 */
export const structure: StructureResolver = (S) =>
  S.list().title("TSU Journals").items(S.documentTypeListItems());
