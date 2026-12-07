/**
 * pnpm archive:import               (all back issues)
 * pnpm archive:import --issue V3I1  (one issue)
 * pnpm archive:import --dry-run     (shows what would be imported; writes nothing)
 *
 * Step 2 of importing TSUIJAF back issues: reads scripts/data/tsuijaf-archive.json
 * (from `pnpm archive:extract`, after review), uploads each paper's PDF and creates
 * the issues and articles under /tsuijaf. Papers on hold, or missing authors or an
 * abstract, are skipped and listed. Safe to re-run.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { fetchDrivePdf } from "./lib/archive";
import { ref, withKeys } from "./lib/blocks";
import { writeClient } from "./lib/env";
import type { ExtractedIssue } from "./archive-extract";

const DRY_RUN = process.argv.includes("--dry-run");
const only = process.argv.includes("--issue") ? process.argv[process.argv.indexOf("--issue") + 1] : undefined;
const JOURNAL_ID = "journal-tsuijaf";

async function main() {
  const data: ExtractedIssue[] = JSON.parse(readFileSync(join(process.cwd(), "scripts", "data", "tsuijaf-archive.json"), "utf8"));
  const client = DRY_RUN ? null : writeClient();
  if (client && !(await client.fetch(`*[_id == $id][0]._id`, { id: JOURNAL_ID }))) {
    throw new Error("TSUIJAF journal not found. Run `pnpm onboard:tsuijaf` first.");
  }

  let imported = 0;
  const skipped: string[] = [];

  for (const issue of data) {
    if (only && issue.key !== only) continue;
    const ready = issue.articles.filter((a) => {
      const why = a.hold ? `on hold: ${a.hold}` : !a.authors.length ? "no authors" : !a.abstract ? "no abstract" : !a.firstPage ? "no page range" : "";
      if (why) skipped.push(`${issue.key}  ${a.title.slice(0, 70)}  (${why})`);
      return !why;
    });
    console.log(`\n${issue.key} (${issue.period} ${issue.year}): ${ready.length} of ${issue.articles.length} paper(s) ready`);
    if (!ready.length || DRY_RUN) {
      ready.forEach((a) => console.log(`  · pp. ${a.firstPage}–${a.lastPage}  ${a.title.slice(0, 80)}`));
      continue;
    }

    const issueId = `issue-tsuijaf-v${issue.volume}-i${issue.issueNumber}`;
    const tx = client!.transaction();
    tx.createOrReplace({
      _id: issueId,
      _type: "issue",
      journal: ref(JOURNAL_ID),
      volume: issue.volume,
      issueNumber: issue.issueNumber,
      year: issue.year,
      period: issue.period,
      isSpecialIssue: false,
      slug: { _type: "slug", current: `vol-${issue.volume}-issue-${issue.issueNumber}` },
      publishedAt: issue.publishedAt,
    });

    for (const [i, a] of ready.entries()) {
      const buf = await fetchDrivePdf(a.driveId);
      const asset = await client!.assets.upload("file", buf, {
        filename: `TSUIJAF-V${issue.volume}I${issue.issueNumber}-pp${a.firstPage}-${a.lastPage}.pdf`,
        contentType: "application/pdf",
      });
      tx.createOrReplace({
        _id: `article-tsuijaf-v${issue.volume}-i${issue.issueNumber}-${String(i + 1).padStart(2, "0")}`,
        _type: "article",
        journal: ref(JOURNAL_ID),
        issue: ref(issueId),
        title: a.title,
        slug: { _type: "slug", current: a.slug },
        articleType: "Research Article",
        authors: withKeys(a.authors.map((au) => ({ _type: "authorEntry", ...au, isCorresponding: Boolean(au.isCorresponding) }))),
        abstract: a.abstract,
        keywords: a.keywords,
        pdf: { _type: "file", asset: ref(asset._id) },
        firstPage: a.firstPage,
        lastPage: a.lastPage,
        publishedDate: issue.publishedAt,
        featured: false,
      });
      process.stdout.write(`  ↑ ${i + 1}/${ready.length}\r`);
    }
    await tx.commit();
    imported += ready.length;
    console.log(`  ✓ ${issue.key} live at /tsuijaf/issues/vol-${issue.volume}-issue-${issue.issueNumber}`);
  }

  if (skipped.length) {
    console.log(`\nSkipped ${skipped.length} paper(s):`);
    skipped.forEach((s) => console.log(`  - ${s}`));
  }
  console.log(DRY_RUN ? "\nDry run: nothing was sent to Sanity." : `\nDone. ${imported} paper(s) imported. Redeploy once in Vercel to refresh the home page.`);
}

main().catch((err) => {
  console.error("\n✖ Import failed:", err?.message ?? err);
  process.exit(1);
});
