import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";

/** Icons editors can pick for "Why publish" cards (rendered with lucide-react). */
export const WHY_PUBLISH_ICONS = [
  { title: "Open book (open access)", value: "book-open" },
  { title: "Shield (peer review)", value: "shield-check" },
  { title: "Globe (global visibility)", value: "globe" },
  { title: "Clock (fast publication)", value: "clock" },
  { title: "Award (quality)", value: "award" },
  { title: "Users (community)", value: "users" },
  { title: "Search (discoverability)", value: "search" },
  { title: "File text (permanent archive)", value: "file-text" },
];

const ctaField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "object",
    options: { columns: 2 },
    fields: [
      defineField({ name: "label", title: "Label", type: "string" }),
      defineField({ name: "href", title: "Link", type: "string", description: "e.g. /journals" }),
    ],
  });

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "hero", title: "Home page hero", default: true },
    { name: "brand", title: "Branding" },
    { name: "home", title: "Home page sections" },
    { name: "contact", title: "Contact & social" },
  ],
  fields: [
    // ---------- Hero ----------
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({
          name: "eyebrow",
          title: "Small label above the headline",
          type: "string",
          initialValue: "Taraba State University, Jalingo",
        }),
        defineField({
          name: "headline",
          title: "Headline",
          type: "string",
          initialValue: "Research from Taraba State University, open to the world",
          validation: (rule) => rule.max(90).warning("Keep the headline under 90 characters."),
        }),
        defineField({
          name: "subheadline",
          title: "Paragraph",
          type: "text",
          rows: 3,
          initialValue:
            "Peer-reviewed, open-access journals from the departments of Taraba State University. Read, download and cite research free of charge.",
        }),
        defineField({
          name: "image",
          title: "Hero photo",
          type: "image",
          description: "Wide, high-quality campus photo (at least 1600px wide). Use the hotspot to keep faces in frame.",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alternative text",
              type: "string",
              description: "Describe the photo for screen readers.",
              validation: (rule) => rule.warning().required(),
            }),
          ],
        }),
        ctaField("primaryCta", "Primary button"),
        ctaField("secondaryCta", "Secondary button"),
      ],
    }),

    // ---------- Branding ----------
    defineField({
      name: "platformName",
      title: "Platform name",
      type: "string",
      group: "brand",
      initialValue: "TSU Journals",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      group: "brand",
      initialValue: "Open-access journals of Taraba State University",
    }),
    defineField({
      name: "universityName",
      title: "University name",
      type: "string",
      group: "brand",
      initialValue: "Taraba State University, Jalingo",
    }),
    defineField({
      name: "universityUrl",
      title: "University website",
      type: "url",
      group: "brand",
      initialValue: "https://www.tsuniversity.edu.ng",
    }),
    defineField({
      name: "universityLogo",
      title: "University logo",
      type: "image",
      group: "brand",
      description: "Transparent PNG or SVG. Used in the header, hero watermark and footer.",
    }),
    defineField({
      name: "announcement",
      title: "Announcement banner",
      type: "object",
      group: "brand",
      description: "Optional strip shown above the header on every page.",
      fields: [
        defineField({ name: "text", title: "Text", type: "string" }),
        defineField({ name: "href", title: "Link", type: "string" }),
      ],
    }),

    // ---------- Home sections ----------
    defineField({
      name: "whyPublish",
      title: "Why publish with TSU Journals",
      type: "array",
      group: "home",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: { list: WHY_PUBLISH_ICONS },
              initialValue: "book-open",
            }),
            defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "text", title: "Text", type: "text", rows: 3 }),
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        }),
      ],
    }),

    // ---------- Contact ----------
    defineField({
      name: "contact",
      title: "Contact details",
      type: "object",
      group: "contact",
      fields: [
        defineField({ name: "email", title: "Email", type: "string", validation: (r) => r.email() }),
        defineField({ name: "phone", title: "Phone", type: "string" }),
        defineField({ name: "address", title: "Address", type: "text", rows: 2 }),
        defineField({ name: "officeHours", title: "Office hours", type: "string" }),
        defineField({
          name: "mapEmbedUrl",
          title: "Google Maps embed URL",
          type: "url",
          description: "From Google Maps → Share → Embed a map → copy the src link.",
        }),
      ],
    }),
    defineField({
      name: "social",
      title: "Social links",
      type: "array",
      group: "contact",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "platform",
              title: "Platform",
              type: "string",
              options: { list: ["Facebook", "X", "Instagram", "LinkedIn", "YouTube"] },
            }),
            defineField({ name: "url", title: "URL", type: "url" }),
          ],
          preview: { select: { title: "platform", subtitle: "url" } },
        }),
      ],
    }),
    defineField({
      name: "footerText",
      title: "Footer description",
      type: "text",
      rows: 3,
      group: "contact",
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
