/**
 * pnpm archive:extract               (all back issues)
 * pnpm archive:extract --issue V3I1  (one issue)
 *
 * Step 1 of importing TSUIJAF back issues. Writes nothing to Sanity.
 * Downloads every paper in scripts/data/tsuijaf-archive-manifest.ts from the journal's
 * public Google Drive folder (cached in scripts/.archive-cache), reads page 1 of each PDF,
 * and writes scripts/data/tsuijaf-archive.json with the title, authors, affiliations,
 * emails, abstract, keywords and page range of every paper, plus a warning list.
 * Review (or send back for review) that JSON, then run `pnpm archive:import`.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { fetchDrivePdf, parseFirstPage, pdfFirstPageLines, slugify, titleCase, type ParsedAuthor } from "./lib/archive";
import { ARCHIVE } from "./data/tsuijaf-archive-manifest";

export type ExtractedArticle = {
  driveId: string;
  slug: string;
  title: string;
  authors: ParsedAuthor[];
  abstract: string;
  keywords: string[];
  firstPage?: number;
  lastPage?: number;
  pages: number;
  hold?: string;
  warnings: string[];
  reviewed?: boolean;
};
export type ExtractedIssue = {
  key: string;
  volume: number;
  issueNumber: number;
  year: number;
  period: string;
  publishedAt: string;
  articles: ExtractedArticle[];
};

const OUT = join(process.cwd(), "scripts", "data", "tsuijaf-archive.json");
const only = process.argv.includes("--issue") ? process.argv[process.argv.indexOf("--issue") + 1] : undefined;

async function main() {
  const existing: ExtractedIssue[] = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : [];
  const result: ExtractedIssue[] = [];
  let papers = 0;
  let flagged = 0;

  for (const issue of ARCHIVE) {
    if (only && issue.key !== only) {
      const keep = existing.find((e) => e.key === issue.key);
      if (keep) result.push(keep);
      continue;
    }
    console.log(`\n${issue.key} (${issue.period} ${issue.year}): ${issue.files.length} file(s)`);
    const prev = existing.find((e) => e.key === issue.key);
    const articles: ExtractedArticle[] = [];

    for (const f of issue.files) {
      const reviewed = prev?.articles.find((a) => a.driveId === f.driveId && a.reviewed);
      if (reviewed) {
        articles.push({ ...reviewed, hold: f.hold });
        console.log(`  = kept reviewed entry: ${reviewed.title.slice(0, 70)}`);
        continue;
      }
      try {
        const buf = await fetchDrivePdf(f.driveId);
        const { pages, lines } = await pdfFirstPageLines(buf);
        const parsed = parseFirstPage(lines, pages);
        const title = titleCase(f.fileTitle);
        const a: ExtractedArticle = {
          driveId: f.driveId,
          slug: slugify(title),
          title,
          authors: parsed.authors,
          abstract: parsed.abstract ?? "",
          keywords: parsed.keywords,
          firstPage: parsed.firstPage,
          lastPage: parsed.lastPage,
          pages,
          hold: f.hold,
          warnings: parsed.warnings,
        };
        articles.push(a);
        papers++;
        if (a.warnings.length) flagged++;
        const pp = a.firstPage ? `pp. ${a.firstPage}–${a.lastPage}` : `${pages} pp.`;
        console.log(`  ${a.warnings.length ? "!" : "✓"} ${pp.padEnd(12)} ${a.authors.length} author(s)  ${title.slice(0, 60)}${a.hold ? "  [HOLD]" : ""}`);
        if (a.warnings.length) console.log(`      ${a.warnings.join("; ")}`);
      } catch (err) {
        console.log(`  ✖ ${f.fileTitle.slice(0, 70)}: ${(err as Error).message}`);
        articles.push({
          driveId: f.driveId, slug: slugify(titleCase(f.fileTitle)), title: titleCase(f.fileTitle), authors: [], abstract: "",
          keywords: [], pages: 0, hold: f.hold, warnings: [`download/read failed: ${(err as Error).message}`],
        });
        flagged++;
      }
    }

    // Unique slugs within the journal
    const seen = new Set(result.flatMap((r) => r.articles.map((a) => a.slug)));
    for (const a of articles) {
      let s = a.slug;
      for (let n = 2; seen.has(s); n++) s = `${a.slug}-${n}`;
      a.slug = s;
      seen.add(s);
    }
    articles.sort((x, y) => (x.firstPage ?? 9999) - (y.firstPage ?? 9999));
    const { key, volume, issueNumber, year, period, publishedAt } = issue;
    result.push({ key, volume, issueNumber, year, period, publishedAt, articles });
  }

  writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n");
  console.log(`\nDone: ${papers} paper(s) read, ${flagged} with warnings.`);
  console.log(`Wrote scripts/data/tsuijaf-archive.json. Commit and push it for review, then run pnpm archive:import.`);
}

main().catch((err) => {
  console.error("\n✖ Extraction failed:", err?.message ?? err);
  process.exit(1);
});
