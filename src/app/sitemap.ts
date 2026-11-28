import type { MetadataRoute } from "next";

import { siteUrl } from "@/sanity/env";
import { getSitemapData } from "@/sanity/lib/data";

const JOURNAL_PAGES = ["about", "editorial-board", "author-guidelines", "archive", "policies", "submit", "contact"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getSitemapData();
  const platform: MetadataRoute.Sitemap = ["", "/journals", "/about", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const journals = (data?.journals ?? []).flatMap((j) => [
    { url: `${siteUrl}/${j.slug}`, lastModified: j._updatedAt, changeFrequency: "weekly" as const, priority: 0.9 },
    ...JOURNAL_PAGES.map((p) => ({
      url: `${siteUrl}/${j.slug}/${p}`,
      lastModified: j._updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ]);

  const issues = (data?.issues ?? []).map((i) => ({
    url: `${siteUrl}/${i.journal}/issues/${i.slug}`,
    lastModified: i._updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const articles = (data?.articles ?? []).map((a) => ({
    url: `${siteUrl}/${a.journal}/articles/${a.slug}`,
    lastModified: a._updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...platform, ...journals, ...issues, ...articles];
}
