/** Shared option lists for the content model. */

export const RESERVED_SLUGS = [
  "journals",
  "search",
  "about",
  "contact",
  "studio",
  "api",
  "og",
  "p",
  "sitemap.xml",
  "robots.txt",
  "icon.png",
  "apple-icon.png",
  "_next",
  "journal-not-found",
];

export const LICENSES = [
  { title: "CC BY 4.0 (Attribution)", value: "CC-BY-4.0" },
  { title: "CC BY-NC 4.0 (Attribution-NonCommercial)", value: "CC-BY-NC-4.0" },
  { title: "CC BY-NC-ND 4.0 (Attribution-NonCommercial-NoDerivatives)", value: "CC-BY-NC-ND-4.0" },
  { title: "CC BY-SA 4.0 (Attribution-ShareAlike)", value: "CC-BY-SA-4.0" },
];

export const FREQUENCIES = ["Annual", "Biannual", "Quarterly", "Bimonthly", "Monthly", "Continuous"];

export const BOARD_ROLES = [
  "Editor-in-Chief",
  "Managing Editor",
  "Secretary",
  "Associate Editor",
  "Section Editor",
  "Editorial Board Member",
  "Advisory Board Member",
  "Editorial Assistant",
];

export const HONORIFICS = ["Prof.", "Dr.", "Mr.", "Mrs.", "Ms.", "Engr.", "Barr."];

export const ARTICLE_TYPES = [
  "Research Article",
  "Review Article",
  "Case Study",
  "Short Communication",
  "Editorial",
  "Book Review",
];

/** Accessible accent presets (all pass 4.5:1 contrast with white text). */
export const ACCENT_PRESETS = [
  { title: "Teal", value: "#0F766E" },
  { title: "Deep green", value: "#166534" },
  { title: "Indigo", value: "#3730A3" },
  { title: "Royal blue", value: "#1D4ED8" },
  { title: "Burgundy", value: "#9F1239" },
  { title: "Plum", value: "#6B21A8" },
  { title: "Burnt orange", value: "#C2410C" },
  { title: "Slate", value: "#334155" },
];

export const ORCID_REGEX = /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/;
export const ISSN_REGEX = /^\d{4}-\d{3}[\dX]$/;
export const DOI_REGEX = /^10\.\d{4,9}\/\S+$/;
