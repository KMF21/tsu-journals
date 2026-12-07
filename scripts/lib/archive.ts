/** Shared helpers for importing TSUIJAF back issues from Google Drive. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const CACHE_DIR = join(process.cwd(), "scripts", ".archive-cache");

/** Downloads a public Drive file (cached on disk) and checks it is a PDF. */
export async function fetchDrivePdf(driveId: string): Promise<Buffer> {
  mkdirSync(CACHE_DIR, { recursive: true });
  const path = join(CACHE_DIR, `${driveId}.pdf`);
  if (existsSync(path)) return readFileSync(path);
  const url = `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`;
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`Drive returned ${res.status} for file ${driveId}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.subarray(0, 5).toString() !== "%PDF-") {
    throw new Error(`File ${driveId} did not download as a PDF (is it shared as "Anyone with the link"?)`);
  }
  writeFileSync(path, buf);
  return buf;
}

const SMALL = new Set(["a", "an", "and", "as", "at", "by", "for", "from", "in", "into", "of", "on", "or", "the", "to", "with", "among", "between", "towards"]);
const ACRONYMS = new Set([
  "IFRS", "IPSAS", "DMB", "DMBS", "SME", "SMES", "NGO", "NGOS", "USAID", "ICT", "VAT", "CSR", "ERM", "CBN", "NGX", "ROE", "ROA",
  "ESG", "GDP", "FDI", "AMAC", "II", "III", "IV",
]);

/** "EFFECT OF IFRS ON ... NIGERIA. EVIDENCE FROM ..." -> "Effect of IFRS on ... Nigeria: Evidence from ..." */
export function titleCase(raw: string): string {
  const s = raw.replace(/_/g, " ").replace(/\s+/g, " ").trim().replace(/\.\s+(?=[A-Z])/g, ": ");
  let startOfPart = true;
  return s
    .split(" ")
    .map((word) => {
      const bare = word.replace(/[^A-Za-z]/g, "");
      const upper = bare.toUpperCase();
      let out: string;
      if (/[a-z]/.test(word) && /[A-Z]{2,}/.test(word)) out = word; // e.g. SMEs, NGOs
      else if (ACRONYMS.has(upper)) out = word.replace(bare, upper === "SMES" ? "SMEs" : upper === "NGOS" ? "NGOs" : upper === "DMBS" ? "DMBs" : upper);
      else {
        const lower = word.toLowerCase();
        out = !startOfPart && SMALL.has(lower) ? lower : lower.replace(/(^|[-(’'"])([a-z])/g, (_, p, c) => p + c.toUpperCase());
      }
      startOfPart = /[:—]$/.test(word);
      return out;
    })
    .join(" ")
    .replace(/’S\b/g, "’s");
}

export function slugify(title: string, max = 90): string {
  const words = title
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter((w) => w && !SMALL.has(w) && w !== "effect" && w !== "impact" && w !== "nigeria" && w !== "listed");
  let slug = "";
  for (const w of words) {
    if ((slug + "-" + w).length > max) break;
    slug = slug ? `${slug}-${w}` : w;
  }
  return slug;
}

/** Rebuilds visual lines from a PDF page's text items (grouped by baseline). */
export async function pdfFirstPageLines(buf: Buffer): Promise<{ pages: number; lines: string[] }> {
  const { getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(new Uint8Array(buf));
  const page = await pdf.getPage(1);
  const content = await page.getTextContent();
  type Item = { str: string; transform: number[] };
  const rows = new Map<number, { x: number; str: string }[]>();
  for (const it of content.items as Item[]) {
    if (!it.str?.trim() && it.str !== " ") continue;
    const y = Math.round(it.transform[5] / 3) * 3;
    const row = rows.get(y) ?? [];
    row.push({ x: it.transform[4], str: it.str });
    rows.set(y, row);
  }
  const lines = [...rows.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([, row]) =>
      row
        .sort((a, b) => a.x - b.x)
        .map((r) => r.str)
        .join("")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);
  return { pages: pdf.numPages, lines };
}

export type ParsedAuthor = { name: string; affiliation?: string; email?: string; isCorresponding?: boolean };
export type ParsedPage = {
  firstPage?: number;
  authors: ParsedAuthor[];
  affiliations: string[];
  emails: string[];
  abstract?: string;
  keywords: string[];
  warnings: string[];
};

const HEADER = /(international journal|issn|www\.|volume\s*\d|^[-_=\s]{5,}$|tsuijaf)/i;
const AFFIL = /(department|university|polytechnic|college|faculty|school|institute|programme|program|board|ministry|commission|bank of|centre|center|agency|council|unit,)/i;
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;
const HONORIFIC = /\b(prof(essor)?|dr|mr|mrs|ms|engr|rev|alh(aji)?)\.?\s+/gi;
const DEGREE = /,?\s*\b(ph\.?\s?d|fca|aca|cna|ana|fcna|cfa|mba|m\.?sc|b\.?sc)\b\.?/gi;

function properCase(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => (w === w.toUpperCase() && w.length > 2 ? w.charAt(0) + w.slice(1).toLowerCase() : w))
    .join(" ")
    .replace(/(^|[-'’])([a-z])/g, (_, p, c) => p + c.toUpperCase());
}

/** "BALA, Ibro Sule" -> "Ibro Sule Bala"; strips honorifics and degrees. */
export function normaliseName(raw: string): string {
  let s = raw.replace(/[*†‡]/g, "").replace(HONORIFIC, "").replace(DEGREE, "").replace(/\s+/g, " ").trim();
  s = s.replace(/^[,&\s]+|[,&\s]+$/g, "");
  const m = s.match(/^([A-Z][A-Za-z'’-]+),\s*(.+)$/);
  if (m) s = `${m[2]} ${m[1]}`;
  return properCase(s);
}

export function splitAuthors(line: string): string[] {
  // Superscript markers become separators: "Kolawole1, Odewade2 & Wright5"
  const marked = line.replace(/([A-Za-z.)])\s*\d+(\s*[,&]?\s*\d+)*\*?/g, "$1|");
  const parts = marked.includes("|") ? marked.split("|") : marked.split(/\s*(?:,|\s&\s|\sand\s)\s*(?=[A-Z])/);
  return parts
    .flatMap((p) => p.split(/\s+&\s+|\s+and\s+/))
    .map((p) => p.replace(/^[,&\s]+|[,&\s]+$/g, ""))
    .filter((p) => p.length > 3 && /[A-Za-z]/.test(p))
    .map(normaliseName)
    .filter((n) => n.split(" ").length >= 2);
}

/** Pulls page number, authors, affiliations, emails, abstract and keywords from page-1 lines. */
export function parseFirstPage(lines: string[], pages: number): ParsedPage & { lastPage?: number } {
  const warnings: string[] = [];
  const firstPage = Number(lines.slice(0, 10).find((l) => /^\d{1,3}$/.test(l)));
  const absIdx = lines.findIndex((l) => /^abstract\b/i.test(l));
  const kwIdx = lines.findIndex((l) => /^key\s*-?words?\b/i.test(l));

  const body = lines.slice(0, absIdx > 0 ? absIdx : 20).filter((l) => !HEADER.test(l) && !/^\d{1,3}$/.test(l));
  // Title lines are (mostly) upper case; the author block starts at the first mixed-case line.
  const firstMixed = body.findIndex((l) => /[a-z]/.test(l.replace(EMAIL, "")) && !/^[A-Z\s\d:,()&.’'-]+$/.test(l));
  const block = firstMixed >= 0 ? body.slice(firstMixed) : [];
  const emails = [...new Set(lines.slice(0, absIdx > 0 ? absIdx : 25).join(" ").match(EMAIL) ?? [])];

  const authorLines: string[] = [];
  const affiliations: string[] = [];
  const affilFor = new Map<number, string>(); // author number -> affiliation, from "1,4Department ..."
  for (const l of block) {
    const clean = l.replace(EMAIL, "").replace(/\(corresponding author\)|corresponding author:?|correspondence:?|email:?/gi, "").trim();
    if (!clean || /orcid/i.test(clean)) continue;
    if (AFFIL.test(clean)) {
      const nums = (clean.match(/^[\d,&\s]+/)?.[0] ?? "").match(/\d+/g)?.map(Number) ?? [];
      const text = clean.replace(/^[\d,&\s*]+/, "").replace(/[.,;]+$/, "");
      affiliations.push(text);
      nums.forEach((n) => affilFor.set(n, text));
    } else if (!affiliations.length) authorLines.push(clean);
  }
  const names = splitAuthors(authorLines.join(" "));
  if (!names.length) warnings.push("authors not found");

  const authors: ParsedAuthor[] = names.map((name) => ({ name }));
  if (affilFor.size && authors.every((_, i) => affilFor.has(i + 1))) authors.forEach((a, i) => (a.affiliation = affilFor.get(i + 1)));
  else if (affiliations.length === 1) authors.forEach((a) => (a.affiliation = affiliations[0]));
  else if (affiliations.length === authors.length) authors.forEach((a, i) => (a.affiliation = affiliations[i]));
  else if (affiliations.length) warnings.push(`${affiliations.length} affiliations for ${authors.length} authors; check mapping`);
  if (emails.length === authors.length) authors.forEach((a, i) => (a.email = emails[i]));
  else if (emails.length && authors[0]) {
    authors[0].email = emails[0];
    authors[0].isCorresponding = true;
  }

  let abstract: string | undefined;
  if (absIdx >= 0) {
    const end = kwIdx > absIdx ? kwIdx : absIdx + 25;
    abstract = lines
      .slice(absIdx, end)
      .join(" ")
      .replace(/^abstract[:.\s-]*/i, "")
      .replace(/_{3,}|-{5,}/g, " ")
      .replace(/(\w)- (\w)/g, "$1-$2")
      .replace(/\s+/g, " ")
      .trim();
    if (abstract.length < 200) warnings.push("abstract looks short; may continue on page 2");
  } else warnings.push("abstract not found");

  let keywords: string[] = [];
  if (kwIdx >= 0) {
    const kwLines = [lines[kwIdx]];
    for (const l of lines.slice(kwIdx + 1, kwIdx + 3)) {
      if (/^(\d+(\.\d+)?\.?\s|[IVX]+\.\s|introduc)/i.test(l) || l.length > 120) break;
      kwLines.push(l);
    }
    keywords = kwLines
      .join(" ")
      .replace(/^key\s*-?words?\s*[:.-]?\s*/i, "")
      .split(/[;,]/)
      .map((k) => k.replace(/[.\s]+$/, "").trim())
      .filter((k) => k && k.length < 80);
  } else warnings.push("keywords not found");

  if (!firstPage) warnings.push("start page not found");
  return {
    firstPage: firstPage || undefined,
    lastPage: firstPage ? firstPage + pages - 1 : undefined,
    authors,
    affiliations,
    emails,
    abstract,
    keywords,
    warnings,
  };
}
