/**
 * pnpm tsx scripts/dump-page1.ts --issue V1I3 [--from 1 --to 10]
 *
 * Read-only helper for reviewing scripts/data/tsuijaf-archive.json. Writes nothing to Sanity
 * and does not touch the JSON. For each paper in one issue it saves page 1's text (plus the
 * footer lines of page 1 and of the last page, which carry the printed page numbers) to
 * scripts/.archive-cache/page1-<ISSUE>.txt. Upload that file to the chat for review.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { CACHE_DIR, fetchDrivePdf, pdfFirstPageLines } from "./lib/archive";
import type { ExtractedIssue } from "./archive-extract";

const arg = (name: string) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : undefined);
const key = arg("--issue");
const from = Number(arg("--from") ?? 1);
const to = Number(arg("--to") ?? 999);
const MAX_CHARS = 4500;

async function lastPageFooter(buf: Buffer, pages: number): Promise<string[]> {
  const { getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(new Uint8Array(buf));
  const page = await pdf.getPage(pages);
  const content = await page.getTextContent();
  const items = (content.items as { str: string; transform: number[] }[]).filter((i) => i.str?.trim());
  const rows = new Map<number, { x: number; str: string }[]>();
  for (const it of items) {
    const y = Math.round(it.transform[5] / 3) * 3;
    rows.set(y, [...(rows.get(y) ?? []), { x: it.transform[4], str: it.str }]);
  }
  return [...rows.entries()]
    .sort((a, b) => a[0] - b[0]) // bottom of the page first
    .slice(0, 3)
    .map(([, r]) => r.sort((a, b) => a.x - b.x).map((c) => c.str).join("").replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

async function main() {
  if (!key) throw new Error("Usage: pnpm tsx scripts/dump-page1.ts --issue V1I3 [--from 1 --to 10]");
  const data: ExtractedIssue[] = JSON.parse(readFileSync(join(process.cwd(), "scripts", "data", "tsuijaf-archive.json"), "utf8"));
  const issue = data.find((i) => i.key === key);
  if (!issue) throw new Error(`Issue ${key} not found. Keys: ${data.map((d) => d.key).join(", ")}`);

  const out: string[] = [`ISSUE ${key} (${issue.period} ${issue.year}) - ${issue.articles.length} papers in JSON order`];
  for (const [idx, a] of issue.articles.entries()) {
    const n = idx + 1;
    if (n < from || n > to) continue;
    out.push(`\n===== PAPER ${n} | driveId ${a.driveId} | pdf pages ${a.pages} | hold: ${a.hold ?? "no"} =====`);
    out.push(`JSON title: ${a.title}`);
    try {
      const buf = await fetchDrivePdf(a.driveId);
      const { pages, lines } = await pdfFirstPageLines(buf);
      const footer = await lastPageFooter(buf, pages);
      out.push(`LAST PAGE FOOTER (bottom lines): ${footer.join(" || ")}`);
      out.push("--- PAGE 1 TEXT ---");
      out.push(lines.join("\n").slice(0, MAX_CHARS));
    } catch (err) {
      out.push(`!! could not read PDF: ${(err as Error).message}`);
    }
    console.log(`  ${n}/${issue.articles.length} ${a.title.slice(0, 60)}`);
  }
  const file = join(CACHE_DIR, `page1-${key}${from > 1 || to < 999 ? `-${from}-${to}` : ""}.txt`);
  writeFileSync(file, out.join("\n") + "\n");
  console.log(`\nSaved ${file}\nUpload that file to the chat.`);
}

main().catch((e) => {
  console.error("Failed:", e?.message ?? e);
  process.exit(1);
});
