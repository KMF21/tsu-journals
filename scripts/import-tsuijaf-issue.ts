/**
 * pnpm import:tsuijaf            (uses SANITY_API_WRITE_TOKEN from .env.local)
 * pnpm import:tsuijaf --dry-run  (downloads and checks every PDF, writes nothing)
 *
 * Imports TSUIJAF Volume 5, Issue 1 (June 2026) from scripts/data/tsuijaf-v5i1.ts:
 * downloads each paper's PDF from the journal's public Google Drive folder,
 * uploads it to Sanity, then creates the issue and its 8 articles under /tsuijaf.
 * Safe to re-run: documents are replaced, and identical PDFs reuse the same asset.
 * Needs the TSUIJAF journal to exist first (pnpm onboard:tsuijaf).
 */
import { ref, withKeys } from "./lib/blocks";
import { writeClient } from "./lib/env";
import { ISSUE, type ImportArticle } from "./data/tsuijaf-v5i1";

const DRY_RUN = process.argv.includes("--dry-run");

async function downloadPdf(a: ImportArticle): Promise<Buffer> {
  const url = `https://drive.usercontent.google.com/download?id=${a.driveId}&export=download&confirm=t`;
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`Drive returned ${res.status} for "${a.title}"`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.subarray(0, 5).toString() !== "%PDF-") {
    throw new Error(
      `"${a.title}" did not download as a PDF. Check that the Drive file is shared as "Anyone with the link can view".`,
    );
  }
  return buf;
}

const articleId = (n: number) => `article-tsuijaf-v${ISSUE.volume}-i${ISSUE.issueNumber}-${String(n).padStart(2, "0")}`;

async function main() {
  const label = `Vol. ${ISSUE.volume}, No. ${ISSUE.issueNumber} (${ISSUE.period} ${ISSUE.year})`;
  console.log(`${DRY_RUN ? "Checking" : "Importing"} TSUIJAF ${label}: ${ISSUE.articles.length} papers`);

  const pdfs: Buffer[] = [];
  for (const a of ISSUE.articles) {
    const buf = await downloadPdf(a);
    pdfs.push(buf);
    console.log(`  ✓ pp. ${a.firstPage}–${a.lastPage}  ${(buf.length / 1024).toFixed(0)} KB  ${a.title.slice(0, 70)}…`);
  }
  if (DRY_RUN) {
    console.log("\nDry run: all PDFs downloaded and checked. Nothing was sent to Sanity.");
    return;
  }

  const client = writeClient();
  const journal = await client.fetch<string | null>(`*[_id == $id][0]._id`, { id: ISSUE.journalId });
  if (!journal) throw new Error("TSUIJAF journal not found. Run `pnpm onboard:tsuijaf` first.");

  const tx = client.transaction();
  tx.createOrReplace({
    _id: ISSUE.issueId,
    _type: "issue",
    journal: ref(ISSUE.journalId),
    volume: ISSUE.volume,
    issueNumber: ISSUE.issueNumber,
    year: ISSUE.year,
    period: ISSUE.period,
    isSpecialIssue: false,
    slug: { _type: "slug", current: `vol-${ISSUE.volume}-issue-${ISSUE.issueNumber}` },
    publishedAt: ISSUE.publishedAt,
  });

  for (const [i, a] of ISSUE.articles.entries()) {
    const asset = await client.assets.upload("file", pdfs[i], {
      filename: `TSUIJAF-V${ISSUE.volume}I${ISSUE.issueNumber}-pp${a.firstPage}-${a.lastPage}.pdf`,
      contentType: "application/pdf",
    });
    tx.createOrReplace({
      _id: articleId(i + 1),
      _type: "article",
      journal: ref(ISSUE.journalId),
      issue: ref(ISSUE.issueId),
      title: a.title,
      slug: { _type: "slug", current: a.slug },
      articleType: "Research Article",
      authors: withKeys(
        a.authors.map((au) => ({ _type: "authorEntry", ...au, isCorresponding: Boolean(au.isCorresponding) })),
      ),
      abstract: a.abstract,
      keywords: a.keywords,
      pdf: { _type: "file", asset: ref(asset._id) },
      firstPage: a.firstPage,
      lastPage: a.lastPage,
      publishedDate: ISSUE.publishedAt,
      featured: false,
    });
    console.log(`  ↑ uploaded PDF ${i + 1}/${ISSUE.articles.length}`);
  }

  await tx.commit();
  console.log(`\nDone. ${label} is live at /tsuijaf/issues/vol-${ISSUE.volume}-issue-${ISSUE.issueNumber}`);
}

main().catch((err) => {
  console.error("\n✖ Import failed:", err?.message ?? err);
  process.exit(1);
});
