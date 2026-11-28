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
