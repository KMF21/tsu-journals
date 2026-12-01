/**
 * pnpm onboard:tsuijaf            (uses SANITY_API_WRITE_TOKEN from .env.local)
 * pnpm onboard:tsuijaf --dry-run  (builds and prints the journal, sends nothing)
 *
 * Onboards the TSU International Journal of Accounting and Finance (TSUIJAF),
 * from the department's onboarding checklist (30 Nov 2026) and Author's Guide:
 *  1. uploads the journal logo and the Author's Guide PDF,
 *  2. creates (or replaces) the journal document `journal-tsuijaf`,
 *  3. deletes the sample Accounting journal (JAFR), its issues, articles and PDFs.
 * The sample Economics journal (JEDS) is left in place. Safe to re-run.
 *
 * Corrections applied to the department's documents (confirmed with KMF):
 *  - ISSNs written as "28811-2709" / "28811-2695" are 2811-2709 / 2811-2695
 *    (8 digits; both pass the ISSN check digit).
 *  - The guide's "tsuiiaf@qmail.com" is tsuijaf@gmail.com.
 * About and Aims & Scope are drafts for the Editor-in-Chief to approve.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { bullets, h3, p, ref, withKeys } from "./lib/blocks";
import { writeClient } from "./lib/env";

const DRY_RUN = process.argv.includes("--dry-run");
const JOURNAL_ID = "journal-tsuijaf";
const SAMPLE_JOURNAL_ID = "seed-journal-jafr";
const ASSETS = join(process.cwd(), "scripts", "assets", "tsuijaf");

const NAME = "TSU International Journal of Accounting and Finance";
const EMAIL = "tsuijaf@gmail.com";
const TSU_ACC = "Department of Accounting, Taraba State University, Jalingo";
const FUW_ACC = "Department of Accounting, Federal University Wukari";
const MAU_ACC = "Department of Accountancy, Modibbo Adama University, Yola";

const board = [
  { honorific: "Dr.", name: "Usman Tanimu Gadi, CNA", role: "Editor-in-Chief", affiliation: TSU_ACC },
  { name: "Kwanti Alfred Anthony, CFA", role: "Managing Editor" },
  { name: "Emmanuel Bassey", role: "Secretary" },
  { honorific: "Prof.", name: "James O. Alabede, FCA", role: "Editorial Board Member", affiliation: FUW_ACC },
  {
    honorific: "Prof.",
    name: "Isa Mohammad Adamu",
    role: "Editorial Board Member",
    affiliation: "Department of Business Administration, Taraba State University, Jalingo",
  },
  { honorific: "Prof.", name: "Maryam Isyaku Mohammed", role: "Editorial Board Member", affiliation: MAU_ACC },
  { honorific: "Prof.", name: "Zacharia Peter", role: "Editorial Board Member", affiliation: FUW_ACC },
  { honorific: "Prof.", name: "El-Maude Jibreel Gambo", role: "Editorial Board Member", affiliation: MAU_ACC },
].map((m) => ({ _type: "boardMember", country: "Nigeria", showEmail: false, ...m }));

const journal = {
  _id: JOURNAL_ID,
  _type: "journal",
  title: NAME,
  shortTitle: "TSUIJAF",
  slug: { _type: "slug", current: "tsuijaf" },
  tagline: "A Journal of the Department of Accounting, Taraba State University",
  description:
    "A peer-reviewed, open-access quarterly journal of the Department of Accounting, Taraba State University, Jalingo, publishing original research in accounting, finance and related disciplines.",
  department: "Department of Accounting",
  faculty: "Faculty of Management Sciences",
  publisher: "Taraba State University, Jalingo",
  issnOnline: "2811-2709",
  issnPrint: "2811-2695",
  publicationFrequency: "Quarterly",
  language: "English",
  startYear: 2021,
  accentColor: { _type: "color", hex: "#163B62", alpha: 1 },
  status: "active",

  aimsAndScope: [
    p(
      `The ${NAME} (TSUIJAF) is a peer-reviewed, open-access journal of the Department of Accounting, Faculty of Management Sciences, Taraba State University, Jalingo. Published quarterly since 2021, it provides a forum for scholars, practitioners and policymakers to share rigorous research that advances the theory and practice of accounting and finance.`,
    ),
    h3("Scope"),
    ...bullets([
      "Financial accounting and reporting",
      "Auditing, assurance and forensic accounting",
      "Taxation and public revenue",
      "Public sector accounting and financial management",
      "Management accounting and cost management",
      "Corporate finance, banking and financial markets",
      "Corporate governance and accountability",
      "Accounting education and related disciplines",
    ]),
    p(
      "The journal welcomes empirical, theoretical and review papers, with particular interest in research relevant to Nigeria and other developing economies.",
    ),
  ],

  authorGuidelines: [
    p(`Thank you for considering the ${NAME} for your research. Manuscripts should:`),
    ...bullets(
      [
        "Focus on accounting or other related disciplines.",
        "Follow the APA citation style (preferably the 7th edition).",
        "Clearly show the full name(s), institutional affiliation(s) and email address(es) of the author(s).",
        "Be submitted as a Microsoft Word file, in Times New Roman, 12-point font with 1.5 line spacing.",
        "Contain an abstract of not more than 250 words.",
        "Contain 3 to 6 keywords.",
      ],
      "number",
    ),
    h3("Submission"),
    p(`All manuscripts should be submitted by email to ${EMAIL}.`),
    h3("Submission deadlines"),
    p("The journal is published quarterly. Submission deadlines are 30 March, 30 June, 30 September and 30 December each year."),
    h3("Fees"),
    p(
      "Every submission must be accompanied by an assessment fee of ₦5,000. On acceptance, a publication fee of ₦25,000 is paid, covering both the online (electronic) and print copies of the journal. See Publication fees under the journal's policies for payment details.",
    ),
  ],

  peerReviewPolicy: [
    p(
      "TSUIJAF operates a double-blind peer review process: the identities of authors and reviewers are concealed from each other throughout the review.",
    ),
    h3("Review process"),
    ...bullets(
      [
        "Initial screening by the editors for scope, originality and compliance with the author guidelines.",
        "A similarity (plagiarism) check of every manuscript.",
        "Assessment by independent reviewers with expertise in the subject.",
        "Editorial decision: accept, minor revision, major revision or reject.",
      ],
      "number",
    ),
    p("Final decisions rest with the Editor-in-Chief."),
  ],
  ethicsPolicy: [
    p(
      "TSUIJAF follows the Core Practices of the Committee on Publication Ethics (COPE). Authors, reviewers and editors are expected to uphold the highest standards of integrity.",
    ),
    h3("Authors"),
    ...bullets([
      "Submit only original work that has not been published or submitted elsewhere.",
      "List as authors only those who made a substantial contribution, with their consent.",
      "Disclose funding sources and any conflicts of interest.",
      "Obtain ethical approval and informed consent for research involving human participants.",
    ]),
    h3("Reviewers and editors"),
    ...bullets([
      "Treat manuscripts as confidential documents.",
      "Declare conflicts of interest and decline reviews where impartiality may be compromised.",
      "Base decisions solely on the scholarly merit of the work.",
    ]),
  ],
  plagiarismPolicy: [
    p(
      "All submissions are screened for similarity before peer review. Manuscripts with substantial overlap with previously published work are returned to the authors or rejected.",
    ),
    p(
      "Plagiarism, self-plagiarism, data fabrication and duplicate submission are treated as serious misconduct. Where misconduct is found after publication, the article may be retracted in line with COPE guidance.",
    ),
  ],
  openAccessStatement: [
    p(
      "TSUIJAF is an open-access journal. All articles are freely available to read, download, copy, distribute and print immediately on publication, without charge to readers or their institutions.",
    ),
  ],
  copyrightPolicy: [
    p(
      "Authors retain copyright of their work and grant the journal the right of first publication. Articles are licensed under the Creative Commons Attribution 4.0 International licence (CC BY 4.0), which permits use, sharing and adaptation in any medium, provided the original work is properly cited.",
    ),
  ],
  archivingPolicy: [
    p(
      "Published articles are permanently archived on the TSU Journals platform and preserved with the institutional records of Taraba State University.",
    ),
  ],
  license: "CC-BY-4.0",
  publicationFees: [
    p("TSUIJAF charges the following fees:"),
    ...bullets([
      "Assessment fee: ₦5,000, paid with every submission.",
      "Publication fee: ₦25,000, paid on acceptance. It covers both the online (electronic) and print copies of the journal.",
    ]),
    h3("Payment details"),
    ...bullets([
      "Bank: Zenith Bank Plc",
      "Account number: 1218694188",
      `Account name: ${NAME}`,
    ]),
  ],
  indexing: withKeys([{ name: "Google Scholar" }]),
  callForPapers: {
    isActive: true,
    title: "Call for papers: quarterly submissions open",
    body: [
      p(
        `The ${NAME} invites original research articles, review papers and case studies in accounting, finance and related disciplines.`,
      ),
      p(
        `Submission deadlines are 30 March, 30 June, 30 September and 30 December each year. Prepare your manuscript according to the author guidelines and email it to ${EMAIL}.`,
      ),
    ],
  },

  editorialBoard: withKeys(board),
  submissionEmail: EMAIL,
  contactEmail: EMAIL,
  phone: "+234 803 262 5900, +234 816 809 4451",
  address:
    "Department of Accounting, Faculty of Management Sciences, Taraba State University, P.M.B. 1167, Jalingo, Taraba State, Nigeria",
};

async function removeSampleJournal(client: ReturnType<typeof writeClient>) {
  const docs = await client.fetch<{ _id: string; _type: string; pdfAsset?: string }[]>(
    `*[_id == $id || _id == "drafts." + $id || journal._ref == $id]{ _id, _type, "pdfAsset": pdf.asset._ref }`,
    { id: SAMPLE_JOURNAL_ID },
  );
  if (!docs.length) return console.log("• Sample JAFR journal already removed");
  const order = ["article", "issue", "journal"];
  for (const type of order) {
    const batch = docs.filter((d) => d._type === type);
    if (!batch.length) continue;
    const tx = client.transaction();
    batch.forEach((d) => tx.delete(d._id));
    await tx.commit();
    console.log(`✓ Deleted ${batch.length} sample JAFR ${type}${batch.length === 1 ? "" : "s"}`);
  }
  let removed = 0;
  for (const id of new Set(docs.map((d) => d.pdfAsset).filter(Boolean) as string[])) {
    if ((await client.fetch<number>(`count(*[references($id)])`, { id })) === 0) {
      await client.delete(id);
      removed++;
    }
  }
  console.log(`✓ Deleted ${removed} sample PDF file(s)`);
}

async function main() {
  if (DRY_RUN) {
    console.log(JSON.stringify({ ...journal, logo: "<upload logo.png>", manuscriptTemplate: "<upload TSUIJAF_Author_Guide.pdf>" }, null, 2));
    console.log("\nDry run: nothing was sent to Sanity.");
    return;
  }
  const client = writeClient();

  const logo = await client.assets.upload("image", readFileSync(join(ASSETS, "logo.png")), {
    filename: "tsuijaf-logo.png",
    contentType: "image/png",
  });
  const guide = await client.assets.upload("file", readFileSync(join(ASSETS, "TSUIJAF_Author_Guide.pdf")), {
    filename: "TSUIJAF_Author_Guide.pdf",
    contentType: "application/pdf",
  });
  console.log("✓ Uploaded logo and Author's Guide");

  await client.createOrReplace({
    ...journal,
    logo: { _type: "image", asset: ref(logo._id) },
    manuscriptTemplate: { _type: "file", asset: ref(guide._id) },
  });
  console.log("✓ TSUIJAF journal created at /tsuijaf");

  await removeSampleJournal(client);
  console.log("\nDone. TSUIJAF is live; it will show 'no issues yet' until papers are added.");
}

main().catch((err) => {
  console.error("\n✖ Onboarding failed:", err?.message ?? err);
  process.exit(1);
});
