/**
 * pnpm seed:clean
 *
 * Removes all sample content created by `pnpm seed`: every document whose id
 * starts with "seed-" (or the older "seed." prefix), any Studio drafts of them, the sample PDF files,
 * and the preview banner. Real content is never touched.
 */
import { writeClient } from "./lib/env";

const SAMPLE_ANNOUNCEMENT = "Preview: this site is showing sample content while the first journals are prepared.";

const client = writeClient();

async function main() {
  const docs = await client.fetch<{ _id: string; _type: string; pdfAsset?: string }[]>(
    `*[
      string::startsWith(_id, "seed-") || string::startsWith(_id, "drafts.seed-") ||
      _id in path("seed.**") || _id in path("drafts.seed.**")
    ]{ _id, _type, "pdfAsset": pdf.asset._ref }`,
  );
  if (!docs.length) {
    console.log("No sample content found.");
  } else {
    // Delete in dependency order: articles → issues → journals/pages.
    const order = ["article", "issue", "journal", "page"];
    const sorted = [...docs].sort((a, b) => order.indexOf(a._type) - order.indexOf(b._type));
    for (const type of order) {
      const batch = sorted.filter((d) => d._type === type);
      if (!batch.length) continue;
      const tx = client.transaction();
      batch.forEach((d) => tx.delete(d._id));
      await tx.commit();
      console.log(`✓ Deleted ${batch.length} ${type}${batch.length === 1 ? "" : "s"}`);
    }

    const assets = [...new Set(docs.map((d) => d.pdfAsset).filter(Boolean))] as string[];
    let removed = 0;
    for (const id of assets) {
      const stillUsed = await client.fetch<number>(`count(*[references($id)])`, { id });
      if (stillUsed === 0) {
        await client.delete(id);
        removed++;
      }
    }
    console.log(`✓ Deleted ${removed} sample PDF file(s)`);
  }

  const settings = await client.fetch<{ announcement?: { text?: string } } | null>(
    `*[_id == "siteSettings"][0]{ announcement }`,
  );
  if (settings?.announcement?.text === SAMPLE_ANNOUNCEMENT) {
    await client.patch("siteSettings").unset(["announcement"]).commit();
    console.log("✓ Removed the preview banner");
  }
  console.log("\nSample content removed.");
}

main().catch((err) => {
  console.error("\n✖ Cleanup failed:", err?.message ?? err);
  process.exit(1);
});
