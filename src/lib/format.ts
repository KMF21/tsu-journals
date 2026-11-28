const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function formatDate(value?: string | null) {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : dateFmt.format(d);
}

/** "A. Bello, C. Danjuma & 2 others" */
export function formatAuthors(input?: (string | null)[] | null, max = 2) {
  const names = (input ?? []).filter((n): n is string => Boolean(n));
  if (!names.length) return "";
  if (names.length <= max) return names.join(" & ");
  const rest = names.length - max;
  return `${names.slice(0, max).join(", ")} & ${rest} other${rest > 1 ? "s" : ""}`;
}

export function initials(text: string) {
  return text
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, 4)
    .toUpperCase();
}

/** Abstract preview lengths (characters) used across lists. Full abstracts show on article pages. */
export const ABSTRACT_LIMITS = {
  card: 160, // home page "Latest articles" cards
  search: 240, // search results
  toc: 400, // "Abstract" expander in issue tables of contents
} as const;

/** Shorten text to `max` characters, ending on a whole word, with an ellipsis. */
export function truncate(text: string | null | undefined, max: number) {
  if (!text) return "";
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max + 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : clean.slice(0, max)).replace(/[\s,;:.–-]+$/, "")}…`;
}
