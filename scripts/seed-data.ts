/**
 * Sample content for previewing TSU Journals end to end.
 * Everything here is clearly marked as sample/placeholder and is removed by
 * `pnpm seed:clean`. Names use obvious placeholder surnames (Sample,
 * Placeholder, Example, Demo) so they cannot be mistaken for real people.
 */
import { bullets, callout, h3, p } from "./lib/blocks";

export const SAMPLE_EMAIL = "editor@example.com";

export interface SampleArticle {
  id: string;
  slug: string;
  title: string;
  articleType: string;
  authors: { name: string; affiliation: string; email?: string; orcid?: string; isCorresponding?: boolean }[];
  abstract: string;
  keywords: string[];
  firstPage: number;
  lastPage: number;
  received: string;
  accepted: string;
  published: string;
  references: string[];
}

export interface SampleIssue {
  id: string;
  volume: number;
  issueNumber: number;
  year: number;
  period: string;
  publishedAt: string;
  editorialNote?: ReturnType<typeof p>[];
  articles: SampleArticle[];
}

export interface SampleJournal {
  id: string;
  title: string;
  shortTitle: string;
  slug: string;
  tagline: string;
  description: string;
  department: string;
  faculty: string;
  accent: string;
  frequency: string;
  startYear: number;
  issnOnline: string;
  callForPapers?: { title: string; deadline: string; body: unknown[] };
  aimsAndScope: unknown[];
  authorGuidelines: unknown[];
  peerReviewPolicy: unknown[];
  ethicsPolicy: unknown[];
  plagiarismPolicy: unknown[];
  openAccessStatement: unknown[];
  copyrightPolicy: unknown[];
  archivingPolicy?: unknown[];
  publicationFees?: unknown[];
  board: {
    honorific: string;
    name: string;
    role: string;
    affiliation: string;
    country: string;
    bio?: string;
    orcid?: string;
  }[];
  issues: SampleIssue[];
}

const TSU_ECO = "Department of Economics, Taraba State University, Jalingo, Nigeria";
const SAMPLE_UNI = "Sample University, Nigeria";

const commonPolicies = (journal: string) => ({
  peerReviewPolicy: [
    p(`${journal} operates a double-blind peer review process. The identities of authors and reviewers are concealed from each other throughout the review.`),
    h3("Review process"),
    ...bullets(
      [
        "Initial screening by the Editor-in-Chief for scope, originality and formatting (about 1 week).",
        "Plagiarism check of every manuscript using similarity-detection software.",
        "Assessment by at least two independent reviewers with expertise in the subject (4 to 6 weeks).",
        "Editorial decision: accept, minor revision, major revision or reject.",
        "Revised manuscripts may be returned to the original reviewers for a second round.",
      ],
      "number",
    ),
    p("Reviewers are asked to assess originality, methodological rigour, clarity, relevance and the adequacy of references. Final decisions rest with the Editor-in-Chief."),
  ],
  ethicsPolicy: [
    p(`${journal} follows the Core Practices of the Committee on Publication Ethics (COPE). Authors, reviewers and editors are expected to uphold the highest standards of integrity.`),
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
    p("All submissions are screened for similarity before peer review. Manuscripts with an overall similarity index above 20%, or substantial verbatim overlap from a single source, are returned to the authors or rejected."),
    p("Plagiarism, self-plagiarism, data fabrication and duplicate submission are treated as serious misconduct. Where misconduct is found after publication, the article may be retracted in line with COPE guidance."),
  ],
  openAccessStatement: [
    p(`${journal} is a fully open-access journal. All articles are freely available to read, download, copy, distribute and print immediately upon publication, without charge to readers or their institutions.`),
    p("We believe that making research freely available supports a greater global exchange of knowledge."),
  ],
  copyrightPolicy: [
    p("Authors retain copyright of their work and grant the journal the right of first publication. Articles are licensed under the Creative Commons Attribution 4.0 International licence (CC BY 4.0), which permits use, sharing and adaptation in any medium, provided the original work is properly cited."),
  ],
  archivingPolicy: [
    p("Published articles are permanently archived on the TSU Journals platform and preserved with the institutional records of Taraba State University. Authors are encouraged to deposit the published version in institutional or subject repositories."),
  ],
  publicationFees: [
    p("Information on article processing charges will be published here. There is currently no online payment; authors will be advised by the editorial office after acceptance."),
    callout("This is placeholder text for the sample journal.", "important"),
  ],
});

const guidelines = (journal: string, shortTitle: string) => [
  p(`Thank you for considering ${journal} for your research. Please read these guidelines carefully before submitting your manuscript.`),
  h3("Manuscript preparation"),
  ...bullets([
    "Manuscripts should be written in clear English and prepared in Microsoft Word (.docx).",
    "Length: 5,000 to 8,000 words, including references, tables and figures.",
    "Font: Times New Roman, 12 point, 1.5 line spacing, with 2.5 cm margins.",
    "Title page (separate file): title, all authors' names, affiliations, ORCID iDs and the corresponding author's email and phone number.",
    "Abstract: 150 to 250 words, followed by 3 to 6 keywords.",
  ]),
  h3("Structure"),
  ...bullets(
    ["Introduction", "Literature review", "Methodology", "Results and discussion", "Conclusion and recommendations", "References"],
    "number",
  ),
  h3("Referencing"),
  p("Use the APA 7th edition referencing style for in-text citations and the reference list. Every in-text citation must appear in the reference list and vice versa."),
  h3("Submission"),
  p(`Email your manuscript and title page to the editorial office, using the subject line "Manuscript Submission – ${shortTitle}". You will receive an acknowledgement within 3 working days.`),
];

export const JOURNALS: SampleJournal[] = [
  {
    id: "seed-journal-jeds",
    title: "[Sample] Journal of Economics and Development Studies",
    shortTitle: "JEDS",
    slug: "jeds",
    tagline: "Department of Economics · Sample journal",
    description:
      "A second sample journal showing how each department keeps its own identity on TSU Journals. It covers development economics, agriculture, public policy and regional economies.",
    department: "Department of Economics",
    faculty: "Faculty of Social Sciences",
    accent: "#9F1239",
    frequency: "Annual",
    startYear: 2026,
    issnOnline: "0000-0000",
    aimsAndScope: [
      p("The Journal of Economics and Development Studies (JEDS) publishes peer-reviewed research on economic development, with a focus on Nigeria and sub-Saharan Africa."),
      ...bullets(["Development and welfare economics", "Agricultural and rural economics", "Public policy and governance", "Regional and urban economics"]),
    ],
    authorGuidelines: guidelines("the Journal of Economics and Development Studies", "JEDS"),
    ...commonPolicies("The Journal of Economics and Development Studies"),
    board: [
      { honorific: "Prof.", name: "Daniel Demo", role: "Editor-in-Chief", affiliation: TSU_ECO, country: "Nigeria", bio: "Placeholder profile for the sample journal." },
      { honorific: "Dr.", name: "Hauwa Placeholder", role: "Associate Editor", affiliation: SAMPLE_UNI, country: "Nigeria" },
    ],
    issues: [
      {
        id: "seed-issue-jeds-v1-i1",
        volume: 1,
        issueNumber: 1,
        year: 2026,
        period: "",
        publishedAt: "2026-10-30",
        articles: [
          {
            id: "seed-article-jeds-agric-credit",
            slug: "access-to-agricultural-credit-and-farm-productivity",
            title: "Access to Agricultural Credit and Farm Productivity Among Smallholder Maize Farmers",
            articleType: "Research Article",
            authors: [
              { name: "Daniel Demo", affiliation: TSU_ECO, isCorresponding: true, email: SAMPLE_EMAIL },
              { name: "Hauwa Placeholder", affiliation: SAMPLE_UNI },
            ],
            abstract:
              "This study estimates the effect of access to formal agricultural credit on the productivity of smallholder maize farmers. Using survey data from 300 farmers and propensity score matching, it finds that credit access is associated with a significant increase in yield per hectare, driven mainly by improved use of fertiliser and certified seed. The study recommends expanding group-lending schemes and reducing collateral requirements for smallholders.",
            keywords: ["agricultural credit", "productivity", "smallholder farmers", "maize"],
            firstPage: 1,
            lastPage: 15,
            received: "2026-05-04",
            accepted: "2026-08-21",
            published: "2026-10-30",
            references: [],
          },
          {
            id: "seed-article-jeds-youth-unemployment",
            slug: "youth-unemployment-and-entrepreneurship-programmes",
            title: "Youth Unemployment and the Effectiveness of State Entrepreneurship Programmes",
            articleType: "Short Communication",
            authors: [{ name: "Hauwa Placeholder", affiliation: SAMPLE_UNI, isCorresponding: true, email: SAMPLE_EMAIL }],
            abstract:
              "This short communication reports preliminary findings on the outcomes of a state-run youth entrepreneurship programme. Of 150 tracked beneficiaries, a majority started businesses within a year, but fewer than half were still operating after two years. Access to markets and follow-up mentoring emerged as key factors in business survival.",
            keywords: ["youth unemployment", "entrepreneurship", "public programmes"],
            firstPage: 16,
            lastPage: 21,
            received: "2026-06-15",
            accepted: "2026-09-02",
            published: "2026-10-30",
            references: [],
          },
        ],
      },
    ],
  },
];

export const ABOUT_PAGE = {
  intro: "The open-access publishing platform for the departmental journals of Taraba State University, Jalingo.",
  body: [
    p("TSU Journals brings the departmental journals of Taraba State University together on one modern, open-access platform. Each journal keeps its own identity, editorial board, policies and archive, while sharing the infrastructure of an international publisher."),
    h3("What we offer journals"),
    ...bullets([
      "A professional website for every journal, with its own colour, cover and editorial pages",
      "Issue and article pages built for Google Scholar and academic indexing",
      "Permanent, open access to every published article and PDF",
      "Simple publishing: editors add issues and articles without technical skills",
    ]),
    h3("For authors and readers"),
    p("All articles are free to read, download and cite. Authors benefit from wide visibility, clear policies and a recognised institutional home for their research."),
    callout("This page currently shows sample text. Edit it in Studio under Pages → About."),
  ],
};
