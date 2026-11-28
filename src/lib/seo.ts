/** Site-wide SEO constants for TSU Journals. */

export const SITE = {
  name: "TSU Journals",
  title: "TSU Journals | Open-Access Journals of Taraba State University",
  shortDescription: "Peer-reviewed, open-access journals of Taraba State University, Jalingo.",
  description:
    "TSU Journals is the official open-access publishing platform for the peer-reviewed departmental journals of Taraba State University, Jalingo, Nigeria. Read, download and cite research free of charge.",
  publisher: "Taraba State University, Jalingo",
  universityUrl: "https://www.tsuniversity.edu.ng",
  developer: { name: "KMF Enterprise", url: "https://www.kmfenterprise.ng" },
  locale: "en_NG",
  themeColor: "#1E3A8A",
  keywords: [
    "TSU Journals",
    "Taraba State University",
    "TSU Jalingo",
    "academic journals",
    "open access journals",
    "peer-reviewed journals",
    "Nigerian journals",
    "research publications",
    "scholarly articles",
    "journal publishing Nigeria",
  ],
} as const;

/** Remove a "[Sample] " style prefix for display in previews and structured data. */
export const cleanTitle = (t: string) => t.replace(/^\[[^\]]+\]\s*/, "");

/** Generated preview-image routes (1200×630 PNG). */
export const OG_DEFAULT = "/og";
export const ogJournal = (journal: string) => `/og/${journal}`;
export const ogArticle = (journal: string, article: string) => `/og/${journal}/${article}`;

/** Image entries with explicit dimensions so crawlers don't have to fetch them first. */
export function ogImages(urls: string[], alt: string) {
  return urls.map((url) => ({ url, width: 1200, height: 630, alt }));
}

/**
 * Per-page metadata with a correct canonical URL and complete Open Graph /
 * X card fields (Next.js replaces, not merges, openGraph objects per page).
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  images,
}: {
  title: string;
  description?: string | null;
  path: string;
  type?: "website" | "article";
  images?: string[];
}) {
  const desc = description || SITE.description;
  const imgs = ogImages(images?.length ? images : [OG_DEFAULT], title);
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: SITE.name,
      locale: SITE.locale,
      url: path,
      title,
      description: desc,
      images: imgs,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description: desc,
      images: imgs,
    },
  };
}

/** Organization + WebSite (with sitelinks search box) for the home page. */
export function siteJsonLd(siteUrl: string, logoUrl: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE.name,
      url: siteUrl,
      logo: logoUrl,
      description: SITE.description,
      parentOrganization: { "@type": "CollegeOrUniversity", name: SITE.publisher, url: SITE.universityUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE.name,
      url: siteUrl,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${siteUrl}/search?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
  ];
}

/** Periodical record for a journal home page. */
export function journalJsonLd(
  siteUrl: string,
  j: {
    slug: string;
    title: string;
    shortTitle?: string | null;
    description?: string | null;
    issnPrint?: string | null;
    issnOnline?: string | null;
    publisher?: string | null;
    department?: string | null;
    language?: string | null;
  },
) {
  const issn = [j.issnPrint, j.issnOnline].filter((x): x is string => Boolean(x) && x !== "0000-0000");
  return {
    "@context": "https://schema.org",
    "@type": "Periodical",
    name: cleanTitle(j.title),
    ...(j.shortTitle ? { alternateName: j.shortTitle } : {}),
    url: `${siteUrl}/${j.slug}`,
    description: j.description ?? undefined,
    ...(issn.length ? { issn } : {}),
    inLanguage: j.language === "English" || !j.language ? "en" : j.language,
    isAccessibleForFree: true,
    publisher: {
      "@type": "CollegeOrUniversity",
      name: j.publisher || SITE.publisher,
      ...(j.department ? { department: { "@type": "Organization", name: j.department } } : {}),
    },
    isPartOf: { "@id": `${siteUrl}/#website` },
  };
}
