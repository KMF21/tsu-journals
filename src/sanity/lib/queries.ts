import { defineQuery } from "next-sanity";

/**
 * GROQ queries. Field names follow the content model in the build prompt
 * (journal, issue, article); those document types are added in Milestone 2.
 * Until then, journal/article queries simply return empty results.
 */

const imageFields = /* groq */ `asset, hotspot, crop, alt`;

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    platformName,
    tagline,
    universityName,
    universityUrl,
    universityLogo{ ${imageFields} },
    announcement,
    hero{
      eyebrow,
      headline,
      subheadline,
      image{ ${imageFields} },
      primaryCta,
      secondaryCta
    },
    whyPublish[]{ _key, icon, title, text },
    contact,
    social[]{ _key, platform, url },
    footerText
  }
`);

export const HOME_QUERY = defineQuery(`{
  "stats": {
    "journals": count(*[_type == "journal" && status != "archived"]),
    "issues": count(*[_type == "issue"]),
    "articles": count(*[_type == "article"])
  },
  "journals": *[_type == "journal" && status != "archived" && defined(slug.current)] | order(title asc) [0...12]{
    _id,
    "title": coalesce(title, "Untitled journal"),
    shortTitle,
    "slug": slug.current,
    department,
    "accent": accentColor.hex,
    logo{ ${imageFields} },
    "issueCount": count(*[_type == "issue" && references(^._id)]),
    "articleCount": count(*[_type == "article" && references(^._id)])
  },
  "latestArticles": *[_type == "article" && defined(slug.current) && defined(journal->slug.current)] | order(publishedDate desc) [0...6]{
    _id,
    "title": coalesce(title, "Untitled article"),
    "slug": slug.current,
    articleType,
    abstract,
    publishedDate,
    "authors": authors[defined(name)].name,
    "journal": journal->{ "title": coalesce(title, ""), shortTitle, "slug": slug.current, "accent": accentColor.hex },
    "issue": issue->{ volume, issueNumber, year }
  },
  "callsForPapers": *[_type == "journal" && callForPapers.isActive == true && defined(slug.current)] | order(callForPapers.deadline asc) [0...3]{
    _id,
    "title": coalesce(title, "Untitled journal"),
    shortTitle,
    "slug": slug.current,
    "accent": accentColor.hex,
    "cfpTitle": callForPapers.title,
    "deadline": callForPapers.deadline
  }
}`);

export const FOOTER_JOURNALS_QUERY = defineQuery(`
  *[_type == "journal" && status != "archived" && defined(slug.current)] | order(title asc) [0...6]{
    _id, "title": coalesce(title, "Untitled journal"), shortTitle, "slug": slug.current
  }
`);

// ---------------------------------------------------------------- Journals

export const JOURNAL_SLUGS_QUERY = defineQuery(`
  *[_type == "journal" && defined(slug.current)]{ "journal": slug.current }
`);

/** Identity + navigation data shared by every page inside a journal. */
export const JOURNAL_CHROME_QUERY = defineQuery(`
  *[_type == "journal" && slug.current == $journal][0]{
    _id,
    "title": coalesce(title, "Untitled journal"),
    shortTitle,
    "slug": slug.current,
    tagline,
    description,
    department,
    faculty,
    "accent": accentColor.hex,
    logo{ ${imageFields} },
    coverImage{ ${imageFields} },
    issnPrint,
    issnOnline,
    publicationFrequency,
    language,
    publisher,
    license,
    submissionEmail,
    contactEmail,
    status,
    "hasCallForPapers": callForPapers.isActive == true,
    seo{ metaTitle, metaDescription, ogImage{ ${imageFields} } }
  }
`);

const articleListFields = /* groq */ `
  _id,
  "title": coalesce(title, "Untitled article"),
  "slug": slug.current,
  articleType,
  abstract,
  firstPage,
  lastPage,
  publishedDate,
  doi,
  "authors": authors[defined(name)]{ name, affiliation, isCorresponding },
  "pdfUrl": pdf.asset->url
`;

const issueCardFields = /* groq */ `
  _id,
  "slug": slug.current,
  volume,
  issueNumber,
  year,
  period,
  isSpecialIssue,
  title,
  publishedAt,
  coverImage{ ${imageFields} },
  "articleCount": count(*[_type == "article" && issue._ref == ^._id])
`;

export const JOURNAL_HOME_QUERY = defineQuery(`
  *[_type == "journal" && slug.current == $journal][0]{
    _id,
    bannerImage{ ${imageFields} },
    "editorInChief": editorialBoard[role == "Editor-in-Chief"][0]{ honorific, name, affiliation, photo{ ${imageFields} } },
    callForPapers{ isActive, title, deadline },
    "currentIssue": *[_type == "issue" && journal._ref == ^._id && defined(slug.current)] | order(publishedAt desc, volume desc, issueNumber desc)[0]{
      ${issueCardFields},
      "articles": *[_type == "article" && issue._ref == ^._id && defined(slug.current)] | order(firstPage asc, publishedDate asc){ ${articleListFields} }
    },
    "recentIssues": *[_type == "issue" && journal._ref == ^._id && defined(slug.current)] | order(publishedAt desc, volume desc, issueNumber desc)[1...5]{ ${issueCardFields} }
  }
`);

/** Long-form content used by About, Board, Guidelines, Policies, CFP, Submit and Contact. */
export const JOURNAL_CONTENT_QUERY = defineQuery(`
  *[_type == "journal" && slug.current == $journal][0]{
    _id,
    startYear,
    aimsAndScope,
    authorGuidelines,
    "templateUrl": manuscriptTemplate.asset->url,
    "templateName": manuscriptTemplate.asset->originalFilename,
    peerReviewPolicy,
    ethicsPolicy,
    plagiarismPolicy,
    openAccessStatement,
    copyrightPolicy,
    archivingPolicy,
    publicationFees,
    indexing[]{ _key, name, url, logo{ ${imageFields} } },
    callForPapers{ isActive, title, deadline, body },
    editorialBoard[defined(name)]{
      _key, honorific, name, role, affiliation, country, orcid, bio,
      "email": select(showEmail == true => email, null),
      photo{ ${imageFields} }
    },
    phone,
    address
  }
`);

export const JOURNAL_ARCHIVE_QUERY = defineQuery(`
  *[_type == "issue" && journal->slug.current == $journal && defined(slug.current)]
    | order(year desc, volume desc, issueNumber desc){ ${issueCardFields} }
`);

export const ISSUE_PARAMS_QUERY = defineQuery(`
  *[_type == "issue" && defined(slug.current) && defined(journal->slug.current)]{
    "journal": journal->slug.current,
    "issue": slug.current
  }
`);

export const ISSUE_QUERY = defineQuery(`
  *[_type == "issue" && journal->slug.current == $journal && slug.current == $issue][0]{
    ${issueCardFields},
    editorialNote,
    "articles": *[_type == "article" && issue._ref == ^._id && defined(slug.current)] | order(firstPage asc, publishedDate asc){ ${articleListFields} }
  }
`);

export const JOURNALS_DIRECTORY_QUERY = defineQuery(`
  *[_type == "journal" && defined(slug.current)] | order(title asc){
    _id,
    "title": coalesce(title, "Untitled journal"),
    shortTitle,
    "slug": slug.current,
    description,
    department,
    publicationFrequency,
    issnPrint,
    issnOnline,
    status,
    "accent": accentColor.hex,
    coverImage{ ${imageFields} },
    logo{ ${imageFields} },
    "issueCount": count(*[_type == "issue" && journal._ref == ^._id]),
    "articleCount": count(*[_type == "article" && journal._ref == ^._id])
  }
`);

export const PAGE_QUERY = defineQuery(`
  *[_type == "page" && slug.current == $slug][0]{
    "title": coalesce(title, ""),
    intro,
    body,
    seo{ metaTitle, metaDescription }
  }
`);

// ---------------------------------------------------------------- Search

export const SEARCH_JOURNALS_QUERY = defineQuery(`
  *[_type == "journal" && defined(slug.current)] | order(title asc){
    "title": coalesce(title, ""), shortTitle, "slug": slug.current
  }
`);

export const SEARCH_QUERY = defineQuery(`{
  "results": *[
    _type == "article" && defined(slug.current) && defined(journal->slug.current)
    && ($journal == "" || journal->slug.current == $journal)
    && (title match $terms || abstract match $terms || keywords[] match $terms || authors[].name match $terms)
  ] | score(boost(title match $terms, 4), boost(keywords[] match $terms, 2), authors[].name match $terms, abstract match $terms)
    | order(_score desc, publishedDate desc) [$start...$end]{
      _id,
      "title": coalesce(title, "Untitled article"),
      "slug": slug.current,
      articleType,
      abstract,
      publishedDate,
      "authors": authors[defined(name)].name,
      "journal": journal->{ "title": coalesce(title, ""), shortTitle, "slug": slug.current, "accent": accentColor.hex },
      "issue": issue->{ volume, issueNumber, year }
    },
  "total": count(*[
    _type == "article" && defined(slug.current) && defined(journal->slug.current)
    && ($journal == "" || journal->slug.current == $journal)
    && (title match $terms || abstract match $terms || keywords[] match $terms || authors[].name match $terms)
  ])
}`);

// ---------------------------------------------------------------- Articles

export const ARTICLE_PARAMS_QUERY = defineQuery(`
  *[_type == "article" && defined(slug.current) && defined(journal->slug.current)]{
    "journal": journal->slug.current,
    "article": slug.current
  }
`);

export const ARTICLE_QUERY = defineQuery(`
  *[_type == "article" && journal->slug.current == $journal && slug.current == $article][0]{
    _id,
    _updatedAt,
    "title": coalesce(title, "Untitled article"),
    "slug": slug.current,
    articleType,
    abstract,
    keywords,
    firstPage,
    lastPage,
    articleNumber,
    receivedDate,
    acceptedDate,
    publishedDate,
    doi,
    licenseOverride,
    funding,
    conflictOfInterest,
    acknowledgements,
    references,
    "authors": authors[defined(name)]{ _key, name, affiliation, orcid, isCorresponding,
      "email": select(isCorresponding == true => email, null) },
    "pdf": pdf.asset->{ url, size, originalFilename },
    "issue": issue->{ _id, "slug": slug.current, volume, issueNumber, year, period, isSpecialIssue, title },
    "related": *[_type == "article" && issue._ref == ^.issue._ref && _id != ^._id && defined(slug.current)]
      | order(firstPage asc)[0...4]{ _id, "title": coalesce(title, "Untitled article"), "slug": slug.current,
        "authors": authors[defined(name)].name, firstPage, lastPage }
  }
`);

export const ARTICLE_PDF_QUERY = defineQuery(`
  *[_type == "article" && journal->slug.current == $journal && slug.current == $article][0]{
    "slug": slug.current,
    "url": pdf.asset->url,
    "mimeType": pdf.asset->mimeType
  }
`);

export const SITEMAP_QUERY = defineQuery(`{
  "journals": *[_type == "journal" && defined(slug.current) && status != "archived"]{ "slug": slug.current, _updatedAt },
  "issues": *[_type == "issue" && defined(slug.current) && defined(journal->slug.current)]{
    "slug": slug.current, "journal": journal->slug.current, _updatedAt },
  "articles": *[_type == "article" && defined(slug.current) && defined(journal->slug.current)]{
    "slug": slug.current, "journal": journal->slug.current, _updatedAt }
}`);
