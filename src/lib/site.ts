import type { SiteSettings } from "@/sanity/lib/types";

/** Built-in defaults, used whenever a Site settings field is empty in Studio. */
export const DEFAULTS = {
  platformName: "TSU Journals",
  tagline: "Open-access journals of Taraba State University",
  universityName: "Taraba State University, Jalingo",
  universityUrl: "https://www.tsuniversity.edu.ng",
  logoSrc: "/images/tsu-logo.png",
  heroImageSrc: "/images/hero-campus.jpg",
  heroImageAlt: "Students and staff at the main gate of Taraba State University, Jalingo",
  hero: {
    eyebrow: "Taraba State University, Jalingo",
    headline: "Research from Taraba State University, open to the world",
    subheadline:
      "Peer-reviewed, open-access journals from the departments of Taraba State University. Read, download and cite research free of charge.",
    primaryCta: { label: "Browse Journals", href: "/journals" },
    secondaryCta: { label: "Search Articles", href: "/search" },
  },
  whyPublish: [
    {
      _key: "oa",
      icon: "book-open",
      title: "Open Access",
      text: "Every article is free to read, download and share under a Creative Commons licence.",
    },
    {
      _key: "pr",
      icon: "shield-check",
      title: "Peer Reviewed",
      text: "Manuscripts are assessed by subject experts before publication, to recognised scholarly standards.",
    },
    {
      _key: "gv",
      icon: "globe",
      title: "Global Visibility",
      text: "Article pages are built for Google Scholar and academic indexing, so your work can be found and cited.",
    },
  ],
  footerText:
    "TSU Journals is the open-access publishing platform for the departmental journals of Taraba State University, Jalingo.",
  contact: {
    email: "",
    phone: "",
    address: "Taraba State University, Jalingo, Taraba State, Nigeria",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/journals", label: "Journals" },
  { href: "/search", label: "Search" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function resolveSettings(settings: SiteSettings | null) {
  const s: Partial<SiteSettings> = settings ?? {};
  return {
    platformName: s.platformName || DEFAULTS.platformName,
    tagline: s.tagline || DEFAULTS.tagline,
    universityName: s.universityName || DEFAULTS.universityName,
    universityUrl: s.universityUrl || DEFAULTS.universityUrl,
    universityLogo: s.universityLogo ?? null,
    announcement: s.announcement?.text ? s.announcement : null,
    hero: {
      eyebrow: s.hero?.eyebrow || DEFAULTS.hero.eyebrow,
      headline: s.hero?.headline || DEFAULTS.hero.headline,
      subheadline: s.hero?.subheadline || DEFAULTS.hero.subheadline,
      image: s.hero?.image ?? null,
      primaryCta: {
        label: s.hero?.primaryCta?.label || DEFAULTS.hero.primaryCta.label,
        href: s.hero?.primaryCta?.href || DEFAULTS.hero.primaryCta.href,
      },
      secondaryCta: {
        label: s.hero?.secondaryCta?.label || DEFAULTS.hero.secondaryCta.label,
        href: s.hero?.secondaryCta?.href || DEFAULTS.hero.secondaryCta.href,
      },
    },
    whyPublish: (s.whyPublish?.length ? s.whyPublish : DEFAULTS.whyPublish) as ReadonlyArray<{
      _key: string;
      icon: string | null;
      title: string | null;
      text: string | null;
    }>,
    contact: {
      email: s.contact?.email || DEFAULTS.contact.email,
      phone: s.contact?.phone || DEFAULTS.contact.phone,
      address: s.contact?.address || DEFAULTS.contact.address,
      officeHours: s.contact?.officeHours || "",
      mapEmbedUrl: s.contact?.mapEmbedUrl || "",
    },
    social: s.social ?? [],
    footerText: s.footerText || DEFAULTS.footerText,
  };
}

export type ResolvedSettings = ReturnType<typeof resolveSettings>;
