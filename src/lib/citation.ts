/**
 * Citation formats for article pages: APA 7, BibTeX and RIS.
 */

export interface CitationInput {
  title: string;
  authors: string[];
  journalTitle: string;
  journalShort?: string | null;
  volume?: number | null;
  issue?: number | null;
  year?: number | null;
  firstPage?: number | null;
  lastPage?: number | null;
  publishedDate?: string | null;
  doi?: string | null;
  url: string;
  issn?: string | null;
  publisher?: string | null;
  keywords?: string[] | null;
  abstract?: string | null;
}

/** Strip a "[Sample] " style prefix from journal titles in citations. */
const cleanJournal = (t: string) => t.replace(/^\[[^\]]+\]\s*/, "");

function splitName(full: string) {
  const parts = full.trim().split(/\s+/);
  const family = parts.pop() ?? "";
  return { family, given: parts };
}

function apaName(full: string) {
  const { family, given } = splitName(full);
  const initials = given.map((g) => `${g[0]?.toUpperCase()}.`).join(" ");
  return initials ? `${family}, ${initials}` : family;
}

function apaAuthors(names: string[]) {
  const list = names.map(apaName);
  if (list.length === 0) return "";
  if (list.length === 1) return list[0];
  if (list.length <= 20) return `${list.slice(0, -1).join(", ")}, & ${list[list.length - 1]}`;
  return `${list.slice(0, 19).join(", ")}, . . . ${list[list.length - 1]}`;
}

function pages(c: CitationInput, sep = "–") {
  if (c.firstPage && c.lastPage) return `${c.firstPage}${sep}${c.lastPage}`;
  return c.firstPage ? String(c.firstPage) : "";
}

const year = (c: CitationInput) => c.year ?? (c.publishedDate ? new Date(c.publishedDate).getFullYear() : null);

export function toApa(c: CitationInput) {
  const y = year(c);
  const link = c.doi ? `https://doi.org/${c.doi}` : c.url;
  const volIssue = c.volume ? `${c.volume}${c.issue ? `(${c.issue})` : ""}` : "";
  const p = pages(c);
  const title = c.title.replace(/\.$/, "");
  return {
    /** Plain-text version (for copying). */
    text: `${apaAuthors(c.authors)} (${y ?? "n.d."}). ${title}. ${cleanJournal(c.journalTitle)}${volIssue ? `, ${volIssue}` : ""}${p ? `, ${p}` : ""}. ${link}`,
    /** Parts for rendering with italics. */
    parts: {
      before: `${apaAuthors(c.authors)} (${y ?? "n.d."}). ${title}. `,
      journal: cleanJournal(c.journalTitle),
      volume: c.volume ? String(c.volume) : "",
      after: `${c.issue && c.volume ? `(${c.issue})` : ""}${p ? `, ${p}` : ""}. `,
      link,
    },
  };
}

function bibKey(c: CitationInput) {
  const family = splitName(c.authors[0] ?? "anon").family.toLowerCase().replace(/[^a-z]/g, "");
  const word = c.title.toLowerCase().split(/\s+/).find((w) => w.length > 3)?.replace(/[^a-z]/g, "") ?? "article";
  return `${family || "anon"}${year(c) ?? ""}${word}`;
}

export function toBibtex(c: CitationInput) {
  const esc = (s: string) => s.replace(/[{}]/g, "");
  const fields: [string, string | number | null | undefined][] = [
    ["title", `{${esc(c.title)}}`],
    ["author", c.authors.map((a) => { const { family, given } = splitName(a); return `${family}, ${given.join(" ")}`; }).join(" and ")],
    ["journal", cleanJournal(c.journalTitle)],
    ["year", year(c)],
    ["volume", c.volume],
    ["number", c.issue],
    ["pages", pages(c, "--")],
    ["issn", c.issn],
    ["publisher", c.publisher],
    ["doi", c.doi],
    ["url", c.url],
    ["keywords", c.keywords?.join(", ")],
  ];
  const body = fields
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `  ${k} = {${v}}`)
    .join(",\n");
  return `@article{${bibKey(c)},\n${body}\n}`;
}

export function toRis(c: CitationInput) {
  const lines = [
    "TY  - JOUR",
    `TI  - ${c.title}`,
    ...c.authors.map((a) => { const { family, given } = splitName(a); return `AU  - ${family}, ${given.join(" ")}`; }),
    `JO  - ${cleanJournal(c.journalTitle)}`,
    c.journalShort ? `J2  - ${c.journalShort}` : null,
    year(c) ? `PY  - ${year(c)}` : null,
    c.publishedDate ? `DA  - ${c.publishedDate.replace(/-/g, "/")}` : null,
    c.volume ? `VL  - ${c.volume}` : null,
    c.issue ? `IS  - ${c.issue}` : null,
    c.firstPage ? `SP  - ${c.firstPage}` : null,
    c.lastPage ? `EP  - ${c.lastPage}` : null,
    c.issn ? `SN  - ${c.issn}` : null,
    c.publisher ? `PB  - ${c.publisher}` : null,
    c.doi ? `DO  - ${c.doi}` : null,
    `UR  - ${c.url}`,
    ...(c.keywords ?? []).map((k) => `KW  - ${k}`),
    c.abstract ? `AB  - ${c.abstract}` : null,
    "ER  - ",
  ];
  return lines.filter(Boolean).join("\n");
}
