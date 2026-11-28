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

const TSU_ACC = "Department of Accounting, Taraba State University, Jalingo, Nigeria";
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

// ---------------------------------------------------------------- JAFR

const jafrArticles1: SampleArticle[] = [
  {
    id: "seed.article.jafr-tax-compliance-smes",
    slug: "tax-compliance-behaviour-among-smes-in-jalingo-metropolis",
    title: "Tax Compliance Behaviour Among Small and Medium Enterprises in Jalingo Metropolis",
    articleType: "Research Article",
    authors: [
      { name: "Amina Sample", affiliation: TSU_ACC, email: SAMPLE_EMAIL, isCorresponding: true },
      { name: "Joseph Placeholder", affiliation: TSU_ACC },
    ],
    abstract:
      "This study examines the factors that influence tax compliance among small and medium enterprises (SMEs) in Jalingo Metropolis, Taraba State. Using a structured questionnaire administered to 240 registered SME owners, the study tests the effects of tax knowledge, perceived fairness of the tax system, compliance costs and trust in government on voluntary compliance. Data were analysed using multiple regression. Results show that tax knowledge and perceived fairness have significant positive effects on compliance, while compliance costs have a significant negative effect. Trust in government was positive but not significant. The study recommends sustained taxpayer education, simplified filing procedures for small businesses, and greater transparency in the use of tax revenue to strengthen voluntary compliance in the state.",
    keywords: ["tax compliance", "SMEs", "tax knowledge", "compliance costs", "Taraba State"],
    firstPage: 1,
    lastPage: 18,
    received: "2026-02-10",
    accepted: "2026-05-02",
    published: "2026-06-30",
    references: [
      "Allingham, M. G., & Sandmo, A. (1972). Income tax evasion: A theoretical analysis. Journal of Public Economics, 1(3-4), 323-338.",
      "Kirchler, E. (2007). The economic psychology of tax behaviour. Cambridge University Press.",
    ],
  },
  {
    id: "seed.article.jafr-ifrs-adoption",
    slug: "ifrs-adoption-and-financial-reporting-quality-of-listed-firms",
    title: "IFRS Adoption and Financial Reporting Quality of Listed Consumer Goods Firms in Nigeria",
    articleType: "Research Article",
    authors: [
      { name: "Grace Example", affiliation: SAMPLE_UNI, isCorresponding: true, email: SAMPLE_EMAIL },
      { name: "Ibrahim Demo", affiliation: TSU_ACC },
      { name: "Ruth Sample", affiliation: TSU_ACC },
    ],
    abstract:
      "The adoption of International Financial Reporting Standards (IFRS) in Nigeria was expected to improve the quality and comparability of financial reports. This paper investigates the effect of IFRS adoption on the financial reporting quality of listed consumer goods firms over a ten-year period spanning the pre- and post-adoption eras. Financial reporting quality is measured using discretionary accruals derived from the modified Jones model. Panel regression results indicate a significant reduction in discretionary accruals after adoption, suggesting improved reporting quality. Firm size and audit firm type also show significant effects. The findings support the continued enforcement of IFRS and highlight the role of regulators and auditors in sustaining reporting quality.",
    keywords: ["IFRS", "financial reporting quality", "earnings management", "consumer goods firms"],
    firstPage: 19,
    lastPage: 36,
    received: "2026-01-22",
    accepted: "2026-04-18",
    published: "2026-06-30",
    references: [
      "Barth, M. E., Landsman, W. R., & Lang, M. H. (2008). International accounting standards and accounting quality. Journal of Accounting Research, 46(3), 467-498.",
    ],
  },
  {
    id: "seed.article.jafr-audit-quality",
    slug: "audit-committee-characteristics-and-audit-quality",
    title: "Audit Committee Characteristics and Audit Quality: Evidence from Nigerian Deposit Money Banks",
    articleType: "Research Article",
    authors: [
      { name: "Peter Example", affiliation: TSU_ACC, isCorresponding: true, email: SAMPLE_EMAIL },
      { name: "Hauwa Placeholder", affiliation: SAMPLE_UNI },
    ],
    abstract:
      "This study assesses the influence of audit committee characteristics on audit quality in deposit money banks listed on the Nigerian Exchange. Audit committee size, independence, financial expertise and meeting frequency are examined as explanatory variables, while audit quality is proxied by auditor size and audit fees. Using data from annual reports and a logistic regression model, the study finds that audit committee independence and financial expertise significantly improve audit quality, while committee size has no significant effect. The paper recommends that regulators strengthen requirements on the independence and accounting expertise of audit committee members.",
    keywords: ["audit committee", "audit quality", "corporate governance", "deposit money banks"],
    firstPage: 37,
    lastPage: 52,
    received: "2026-02-28",
    accepted: "2026-05-20",
    published: "2026-06-30",
    references: [
      "DeAngelo, L. E. (1981). Auditor size and audit quality. Journal of Accounting and Economics, 3(3), 183-199.",
    ],
  },
  {
    id: "seed.article.jafr-public-sector-review",
    slug: "forensic-accounting-and-fraud-control-in-the-public-sector-a-review",
    title: "Forensic Accounting and Fraud Control in the Nigerian Public Sector: A Review",
    articleType: "Review Article",
    authors: [{ name: "Joseph Placeholder", affiliation: TSU_ACC, isCorresponding: true, email: SAMPLE_EMAIL }],
    abstract:
      "Fraud remains a major challenge to accountability in the public sector. This review synthesises recent literature on the role of forensic accounting in detecting and preventing fraud in Nigerian ministries, departments and agencies. It identifies the main techniques applied, including data analytics, document examination and investigative interviewing, and discusses institutional barriers such as limited skills, weak legal frameworks and resistance to scrutiny. The review proposes a framework for integrating forensic accounting units within internal audit departments and outlines priorities for future research.",
    keywords: ["forensic accounting", "fraud", "public sector", "internal audit"],
    firstPage: 53,
    lastPage: 64,
    received: "2026-03-05",
    accepted: "2026-05-28",
    published: "2026-06-30",
    references: [
      "Association of Certified Fraud Examiners. (2024). Occupational fraud 2024: A report to the nations. ACFE.",
    ],
  },
];

const jafrArticles2: SampleArticle[] = [
  {
    id: "seed.article.jafr-mobile-money",
    slug: "mobile-money-adoption-and-financial-inclusion-in-rural-taraba",
    title: "Mobile Money Adoption and Financial Inclusion in Rural Communities of Taraba State",
    articleType: "Research Article",
    authors: [
      { name: "Ruth Sample", affiliation: TSU_ACC, isCorresponding: true, email: SAMPLE_EMAIL },
      { name: "Daniel Demo", affiliation: TSU_ECO },
    ],
    abstract:
      "Mobile money services have expanded access to financial services in many developing economies. This study investigates the relationship between mobile money adoption and financial inclusion among rural households in three local government areas of Taraba State. A survey of 380 households was analysed using binary logistic regression. Results show that mobile money users are significantly more likely to save, send and receive remittances and access credit than non-users. Network coverage, literacy and agent proximity were key determinants of adoption. The study recommends investment in rural telecommunications infrastructure and financial literacy programmes.",
    keywords: ["mobile money", "financial inclusion", "rural households", "Taraba State"],
    firstPage: 1,
    lastPage: 16,
    received: "2026-06-12",
    accepted: "2026-09-10",
    published: "2026-11-15",
    references: [
      "Jack, W., & Suri, T. (2014). Risk sharing and transactions costs: Evidence from Kenya's mobile money revolution. American Economic Review, 104(1), 183-223.",
    ],
  },
  {
    id: "seed.article.jafr-budget-transparency",
    slug: "budget-transparency-and-service-delivery-in-local-governments",
    title: "Budget Transparency and Service Delivery in Selected Local Government Councils",
    articleType: "Research Article",
    authors: [
      { name: "Ibrahim Demo", affiliation: TSU_ACC, isCorresponding: true, email: SAMPLE_EMAIL },
      { name: "Amina Sample", affiliation: TSU_ACC },
      { name: "Grace Example", affiliation: SAMPLE_UNI },
    ],
    abstract:
      "This paper examines whether budget transparency is associated with better service delivery in local government councils. A budget transparency index was constructed from the availability and timeliness of budget documents, and service delivery was measured using citizen satisfaction surveys across health, education and road maintenance. Correlation and regression analyses reveal a significant positive relationship between budget transparency and perceived service delivery. The study recommends mandatory publication of approved budgets and quarterly implementation reports by all councils.",
    keywords: ["budget transparency", "service delivery", "local government", "accountability"],
    firstPage: 17,
    lastPage: 31,
    received: "2026-06-30",
    accepted: "2026-09-25",
    published: "2026-11-15",
    references: [
      "International Budget Partnership. (2023). Open Budget Survey 2023. IBP.",
    ],
  },
  {
    id: "seed.article.jafr-cost-accounting-case",
    slug: "cost-accounting-practices-in-a-rice-processing-cluster-a-case-study",
    title: "Cost Accounting Practices in a Rice Processing Cluster: A Case Study",
    articleType: "Case Study",
    authors: [{ name: "Peter Example", affiliation: TSU_ACC, isCorresponding: true, email: SAMPLE_EMAIL }],
    abstract:
      "This case study documents the cost accounting practices of small rice processors operating in a cluster in Wukari. Through interviews and document review, it finds that most processors rely on informal records and estimate costs intuitively, leading to underpricing and difficulty accessing credit. A simple activity-based costing template was piloted with five processors, improving their understanding of product costs and pricing decisions. The case offers practical lessons for extension services and for teaching management accounting.",
    keywords: ["cost accounting", "activity-based costing", "agro-processing", "case study"],
    firstPage: 32,
    lastPage: 41,
    received: "2026-07-08",
    accepted: "2026-10-01",
    published: "2026-11-15",
    references: [
      "Kaplan, R. S., & Anderson, S. R. (2004). Time-driven activity-based costing. Harvard Business Review, 82(11), 131-138.",
    ],
  },
  {
    id: "seed.article.jafr-editorial",
    slug: "editorial-advancing-accounting-research-in-north-east-nigeria",
    title: "Editorial: Advancing Accounting Research in North-East Nigeria",
    articleType: "Editorial",
    authors: [{ name: "Amina Sample", affiliation: TSU_ACC, isCorresponding: true, email: SAMPLE_EMAIL }],
    abstract:
      "In this editorial, the Editor-in-Chief reflects on the journal's first year, highlights the themes of the papers in this issue, and sets out the journal's priorities for the coming year, including a call for research on public financial management, digital finance and sustainability reporting in the region.",
    keywords: ["editorial", "accounting research", "North-East Nigeria"],
    firstPage: 42,
    lastPage: 44,
    received: "2026-10-20",
    accepted: "2026-10-25",
    published: "2026-11-15",
    references: [],
  },
];

export const JOURNALS: SampleJournal[] = [
  {
    id: "seed.journal.jafr",
    title: "[Sample] Journal of Accounting and Finance Research",
    shortTitle: "JAFR",
    slug: "jafr",
    tagline: "Department of Accounting · Sample journal",
    description:
      "A sample journal created to preview TSU Journals. It publishes peer-reviewed research on accounting, auditing, taxation, public sector finance and corporate finance in Nigeria and beyond.",
    department: "Department of Accounting",
    faculty: "Faculty of Management Sciences",
    accent: "#0F766E",
    frequency: "Biannual",
    startYear: 2026,
    issnOnline: "0000-0000",
    callForPapers: {
      title: "Call for papers: Volume 2, Issue 1 (2027)",
      deadline: "2027-03-31",
      body: [
        p("The Journal of Accounting and Finance Research invites original research articles, review papers and case studies for its next issue."),
        h3("Suggested themes"),
        ...bullets([
          "Public financial management and accountability",
          "Taxation and revenue mobilisation",
          "Auditing, assurance and corporate governance",
          "Digital finance, fintech and financial inclusion",
          "Sustainability and integrated reporting",
        ]),
        p("Manuscripts should follow the author guidelines and be emailed to the editorial office before the deadline."),
      ],
    },
    aimsAndScope: [
      p("The Journal of Accounting and Finance Research (JAFR) is a peer-reviewed, open-access journal published by the Department of Accounting, Taraba State University, Jalingo. It provides a platform for scholars, practitioners and policymakers to share rigorous research that advances accounting and finance knowledge and practice."),
      h3("Scope"),
      ...bullets([
        "Financial accounting and reporting (including IFRS and IPSAS)",
        "Auditing, assurance and forensic accounting",
        "Taxation and public revenue",
        "Public sector accounting and financial management",
        "Management accounting and cost management",
        "Corporate finance, banking and capital markets",
        "Accounting education and the accounting profession",
      ]),
      p("The journal welcomes empirical, theoretical and review papers, with particular interest in research relevant to Nigeria and other developing economies."),
    ],
    authorGuidelines: guidelines("the Journal of Accounting and Finance Research", "JAFR"),
    ...commonPolicies("The Journal of Accounting and Finance Research"),
    board: [
      { honorific: "Prof.", name: "Amina Sample", role: "Editor-in-Chief", affiliation: TSU_ACC, country: "Nigeria", bio: "Placeholder profile. A professor of accounting with research interests in taxation and public sector financial management." },
      { honorific: "Dr.", name: "Joseph Placeholder", role: "Managing Editor", affiliation: TSU_ACC, country: "Nigeria" },
      { honorific: "Dr.", name: "Grace Example", role: "Associate Editor", affiliation: SAMPLE_UNI, country: "Nigeria" },
      { honorific: "Dr.", name: "Ibrahim Demo", role: "Associate Editor", affiliation: TSU_ACC, country: "Nigeria" },
      { honorific: "Prof.", name: "Daniel Demo", role: "Editorial Board Member", affiliation: TSU_ECO, country: "Nigeria" },
      { honorific: "Mrs.", name: "Ruth Sample", role: "Editorial Assistant", affiliation: TSU_ACC, country: "Nigeria" },
    ],
    issues: [
      {
        id: "seed.issue.jafr-v1-i1",
        volume: 1,
        issueNumber: 1,
        year: 2026,
        period: "January–June",
        publishedAt: "2026-06-30",
        editorialNote: [
          p("Welcome to the inaugural issue of the Journal of Accounting and Finance Research. The four papers in this issue address tax compliance, financial reporting quality, audit quality and fraud control: themes central to accountability in Nigeria."),
        ],
        articles: jafrArticles1,
      },
      {
        id: "seed.issue.jafr-v1-i2",
        volume: 1,
        issueNumber: 2,
        year: 2026,
        period: "July–December",
        publishedAt: "2026-11-15",
        articles: jafrArticles2,
      },
    ],
  },
  {
    id: "seed.journal.jeds",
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
        id: "seed.issue.jeds-v1-i1",
        volume: 1,
        issueNumber: 1,
        year: 2026,
        period: "",
        publishedAt: "2026-10-30",
        articles: [
          {
            id: "seed.article.jeds-agric-credit",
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
            id: "seed.article.jeds-youth-unemployment",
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
