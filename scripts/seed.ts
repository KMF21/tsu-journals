/**
 * pnpm seed
 *
 * Creates sample content so TSU Journals can be previewed end to end:
 * site settings (only fields that are empty), an About page, a full sample
 * Accounting journal (2 issues, 8 articles with generated PDFs) and a second
 * sample journal. Every document id starts with "seed-" and is removed by
 * `pnpm seed:clean`. Safe to re-run: documents are replaced, not duplicated.
 */
import { ABOUT_PAGE, JOURNALS, SAMPLE_EMAIL, type SampleArticle, type SampleJournal } from "./seed-data";
import { ref, withKeys } from "./lib/blocks";
import { writeClient } from "./lib/env";
import { buildSamplePdf } from "./lib/pdf";

export const SAMPLE_ANNOUNCEMENT = "Preview: this site is showing sample content while the first journals are prepared.";

const DRY_RUN = process.argv.includes("--dry-run");

/** --dry-run: build every document and PDF, validate them, but send nothing to Sanity. */
function dryRunClient() {
  const docs: { _id: string; _type: string }[] = [];
  let uploads = 0;
  const tx = () => {
    const api = {
      createOrReplace: (d: { _id: string; _type: string }) => (docs.push(d), api),
      commit: async () => ({}),
    };
    return api;
  };
  const patchApi = { setIfMissing: () => patchApi, set: () => patchApi, commit: async () => ({}) };
  return {
    docs,
    uploads: () => uploads,
    createIfNotExists: async () => ({}),
    createOrReplace: async (d: { _id: string; _type: string }) => (docs.push(d), d),
    patch: () => patchApi,
    transaction: tx,
    assets: { upload: async (_t: string, buf: Buffer) => ((uploads += buf.length > 0 ? 1 : 0), { _id: `file-dryrun-${uploads}-pdf` }) },
  };
}

const client = (DRY_RUN ? dryRunClient() : writeClient()) as unknown as ReturnType<typeof writeClient>;

async function uploadPdf(journal: SampleJournal, article: SampleArticle, citation: string) {
  const affiliations = [...new Set(article.authors.map((a) => a.affiliation))];
  const buffer = buildSamplePdf({
    journal: journal.title,
    citation,
    title: article.title,
    authors: article.authors.map((a) => a.name).join(", "),
    affiliations: affiliations.map((a, i) => `${i + 1} ${a}`),
    abstract: article.abstract,
    keywords: article.keywords,
    sections: [
      {
        heading: "1. Introduction",
        body: `${article.abstract}\n\nThis sample document stands in for the full text of the article. In the live journal, the editorial office uploads the final typeset PDF in Studio.`,
      },
      {
        heading: "2. Methodology",
        body: "The full article would describe the research design, population and sample, data sources, variables and analytical techniques used in the study.",
      },
      {
        heading: "3. Results and Discussion",
        body: "The full article would present the findings with supporting tables and figures, and discuss them in relation to prior studies and theory.",
      },
      {
        heading: "4. Conclusion",
        body: "The full article would summarise the contribution of the study, its limitations, and recommendations for policy, practice and future research.",
      },
      { heading: "References", body: article.references.join("\n\n") || "References would be listed here in APA 7th edition style." },
    ],
  });
  const asset = await client.assets.upload("file", buffer, {
    filename: `${journal.slug}-${article.slug}.pdf`,
    contentType: "application/pdf",
  });
  return asset._id;
}

async function seedSiteSettings() {
  await client.createIfNotExists({ _id: "siteSettings", _type: "siteSettings" });
  await client
    .patch("siteSettings")
    .setIfMissing({
      platformName: "TSU Journals",
      tagline: "Open-access journals of Taraba State University",
      universityName: "Taraba State University, Jalingo",
      universityUrl: "https://www.tsuniversity.edu.ng",
      footerText:
        "TSU Journals is the open-access publishing platform for the departmental journals of Taraba State University, Jalingo.",
      contact: { address: "Taraba State University, Jalingo, Taraba State, Nigeria" },
    })
    .set({ announcement: { text: SAMPLE_ANNOUNCEMENT, href: "/journals" } })
    .commit();
  console.log("✓ Site settings (empty fields filled, preview banner on)");
}

async function seedAboutPage() {
  await client.createOrReplace({
    _id: "seed-page-about",
    _type: "page",
    title: "About TSU Journals",
    slug: { _type: "slug", current: "about" },
    intro: ABOUT_PAGE.intro,
    body: ABOUT_PAGE.body,
  });
  console.log("✓ About page");
}

async function seedJournal(j: SampleJournal) {
  const tx = client.transaction();

  tx.createOrReplace({
    _id: j.id,
    _type: "journal",
    title: j.title,
    shortTitle: j.shortTitle,
    slug: { _type: "slug", current: j.slug },
    tagline: j.tagline,
    description: j.description,
    department: j.department,
    faculty: j.faculty,
    publisher: "Taraba State University, Jalingo",
    issnOnline: j.issnOnline,
    publicationFrequency: j.frequency,
    language: "English",
    startYear: j.startYear,
    accentColor: { _type: "color", hex: j.accent, alpha: 1 },
    status: "active",
    aimsAndScope: j.aimsAndScope,
    authorGuidelines: j.authorGuidelines,
    peerReviewPolicy: j.peerReviewPolicy,
    ethicsPolicy: j.ethicsPolicy,
    plagiarismPolicy: j.plagiarismPolicy,
    openAccessStatement: j.openAccessStatement,
    copyrightPolicy: j.copyrightPolicy,
    archivingPolicy: j.archivingPolicy,
    publicationFees: j.publicationFees,
    license: "CC-BY-4.0",
    callForPapers: j.callForPapers
      ? { isActive: true, title: j.callForPapers.title, deadline: j.callForPapers.deadline, body: j.callForPapers.body }
      : { isActive: false },
    editorialBoard: withKeys(j.board.map((m) => ({ _type: "boardMember", ...m, showEmail: false }))),
    submissionEmail: SAMPLE_EMAIL,
    contactEmail: SAMPLE_EMAIL,
    address: `${j.department}, Taraba State University, Jalingo, Taraba State, Nigeria`,
  });

  let articleCount = 0;
  for (const issue of j.issues) {
    tx.createOrReplace({
      _id: issue.id,
      _type: "issue",
      journal: ref(j.id),
      volume: issue.volume,
      issueNumber: issue.issueNumber,
      year: issue.year,
      period: issue.period || undefined,
      isSpecialIssue: false,
      slug: { _type: "slug", current: `vol-${issue.volume}-issue-${issue.issueNumber}` },
      publishedAt: issue.publishedAt,
      editorialNote: issue.editorialNote ?? undefined,
    });

    for (const a of issue.articles) {
      const citation = `${j.shortTitle}, Vol. ${issue.volume}, No. ${issue.issueNumber} (${issue.year}), pp. ${a.firstPage}-${a.lastPage}`;
      const assetId = await uploadPdf(j, a, citation);
      tx.createOrReplace({
        _id: a.id,
        _type: "article",
        journal: ref(j.id),
        issue: ref(issue.id),
        title: a.title,
        slug: { _type: "slug", current: a.slug },
        articleType: a.articleType,
        authors: withKeys(a.authors.map((au) => ({ _type: "authorEntry", ...au, isCorresponding: Boolean(au.isCorresponding) }))),
        abstract: a.abstract,
        keywords: a.keywords,
        pdf: { _type: "file", asset: ref(assetId) },
        firstPage: a.firstPage,
        lastPage: a.lastPage,
        receivedDate: a.received,
        acceptedDate: a.accepted,
        publishedDate: a.published,
        references: a.references.length ? a.references : undefined,
        conflictOfInterest: "The authors declare no conflict of interest.",
        funding: "This research received no specific grant from any funding agency.",
        featured: false,
      });
      articleCount++;
    }
  }

  await tx.commit();
  console.log(`✓ ${j.shortTitle}: journal, ${j.issues.length} issue(s), ${articleCount} article(s) with PDFs`);
}

/** Sanity hides documents whose id contains a dot from public (token-less) reads. */
function assertPublicIds() {
  const ids = [
    "seed-page-about",
    ...JOURNALS.flatMap((j) => [j.id, ...j.issues.flatMap((i) => [i.id, ...i.articles.map((a) => a.id)])]),
  ];
  const bad = ids.filter((id) => id.includes(".") || !id.startsWith("seed-"));
  if (bad.length) throw new Error(`Invalid sample ids (must start with "seed-" and contain no dots): ${bad.join(", ")}`);
}

async function main() {
  assertPublicIds();
  console.log("Seeding sample content…");
  await seedSiteSettings();
  await seedAboutPage();
  for (const j of JOURNALS) await seedJournal(j);
  if (DRY_RUN) {
    const d = client as unknown as ReturnType<typeof dryRunClient>;
    const counts = d.docs.reduce<Record<string, number>>((acc, x) => ((acc[x._type] = (acc[x._type] ?? 0) + 1), acc), {});
    const nonSeed = d.docs.filter((x) => !x._id.startsWith("seed-"));
    console.log("\nDry run (nothing written):", counts, `· ${d.uploads()} PDFs generated`);
    if (nonSeed.length) throw new Error(`Non-seed ids found: ${nonSeed.map((x) => x._id).join(", ")}`);
    return;
  }
  console.log("\nDone. Visit /journals to browse the sample journals. Remove them later with: pnpm seed:clean");
}

main().catch((err) => {
  console.error("\n✖ Seeding failed:", err?.message ?? err);
  process.exit(1);
});
