import { BookIcon } from "@sanity/icons/Book";
import { defineArrayMember, defineField, defineType } from "sanity";

import { ACCENT_PRESETS, FREQUENCIES, ISSN_REGEX, LICENSES, RESERVED_SLUGS } from "./constants";

const policy = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: "richText",
    group: "policies",
    description,
    validation: (rule) =>
      rule.required().warning(`Recommended for a global-standard journal: add the ${title.toLowerCase()}.`),
  });

export const journal = defineType({
  name: "journal",
  title: "Journal",
  type: "document",
  icon: BookIcon,
  groups: [
    { name: "identity", title: "Identity", default: true },
    { name: "policies", title: "Content & policies" },
    { name: "board", title: "Editorial board" },
    { name: "contact", title: "Contact & submission" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    // ------------------------------------------------------------ Identity
    defineField({
      name: "title",
      title: "Journal title",
      type: "string",
      group: "identity",
      description: "Full name, e.g. Journal of Accounting and Finance Research",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortTitle",
      title: "Short title / abbreviation",
      type: "string",
      group: "identity",
      description: "e.g. JAFR. Shown on cards, badges and citations.",
      validation: (rule) => rule.required().max(12),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "identity",
      description: "The journal's URL: journals.tsuniversity.edu.ng/<this>. Usually the abbreviation in lower case.",
      options: {
        source: "shortTitle",
        slugify: (input: string) =>
          input
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "")
            .slice(0, 40),
      },
      validation: (rule) =>
        rule.required().custom((slug?: { current?: string }) => {
          const value = slug?.current;
          if (!value) return true;
          if (RESERVED_SLUGS.includes(value)) return `"${value}" is reserved by the platform. Choose another.`;
          if (!/^[a-z0-9-]+$/.test(value)) return "Use lower-case letters, numbers and hyphens only.";
          return true;
        }),
    }),
    defineField({ name: "tagline", title: "Tagline", type: "string", group: "identity" }),
    defineField({
      name: "description",
      title: "Short description",
      type: "text",
      rows: 3,
      group: "identity",
      description: "One or two sentences (160–300 characters) for cards and search results.",
      validation: (rule) =>
        rule.custom((value?: string) => {
          if (!value) return "Recommended: add a short description for cards and search engines.";
          if (value.length > 320) return "Keep it under about 300 characters.";
          return true;
        }).warning(),
    }),
    defineField({
      name: "department",
      title: "Department",
      type: "string",
      group: "identity",
      placeholder: "Department of Accounting",
    }),
    defineField({ name: "faculty", title: "Faculty", type: "string", group: "identity" }),
    defineField({
      name: "publisher",
      title: "Publisher",
      type: "string",
      group: "identity",
      initialValue: "Taraba State University, Jalingo",
    }),
    defineField({
      name: "issnPrint",
      title: "ISSN (print)",
      type: "string",
      group: "identity",
      validation: (rule) =>
        rule.custom((value?: string) => (!value || ISSN_REGEX.test(value) ? true : "Use the format 1234-5678")),
    }),
    defineField({
      name: "issnOnline",
      title: "ISSN (online)",
      type: "string",
      group: "identity",
      validation: (rule) => [
        rule.custom((value?: string) => (!value || ISSN_REGEX.test(value) ? true : "Use the format 1234-5678")),
        rule
          .custom((value: string | undefined, context) => {
            const doc = context.document as { issnPrint?: string } | undefined;
            return value || doc?.issnPrint ? true : "Recommended: add at least one ISSN (print or online).";
          })
          .warning(),
      ],
    }),
    defineField({
      name: "publicationFrequency",
      title: "Publication frequency",
      type: "string",
      group: "identity",
      options: { list: FREQUENCIES },
      initialValue: "Biannual",
    }),
    defineField({ name: "language", title: "Language", type: "string", group: "identity", initialValue: "English" }),
    defineField({ name: "startYear", title: "First published (year)", type: "number", group: "identity" }),
    defineField({
      name: "accentColor",
      title: "Accent colour",
      type: "color",
      group: "identity",
      description:
        "The journal's signature colour, used on its pages, buttons and directory tile. Pick a deep colour so white text stays readable.",
      options: { disableAlpha: true, colorList: ACCENT_PRESETS.map((p) => p.value) },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Journal logo",
      type: "image",
      group: "identity",
      description: "Square logo or emblem (optional). Shown in the journal header and directory tile.",
    }),
    defineField({
      name: "coverImage",
      title: "Journal cover",
      type: "image",
      group: "identity",
      description: "Portrait cover image (approx. 3:4).",
      options: { hotspot: true },
      validation: (rule) => rule.warning().required(),
    }),
    defineField({
      name: "bannerImage",
      title: "Banner image",
      type: "image",
      group: "identity",
      description: "Wide image for the top of the journal's home page (optional).",
      options: { hotspot: true },
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "identity",
      options: {
        list: [
          { title: "Active", value: "active" },
          { title: "Paused", value: "paused" },
          { title: "Archived (hidden from directory)", value: "archived" },
        ],
        layout: "radio",
      },
      initialValue: "active",
    }),

    // ------------------------------------------------------------ Policies
    policy("aimsAndScope", "Aims and scope"),
    policy("authorGuidelines", "Author guidelines"),
    defineField({
      name: "manuscriptTemplate",
      title: "Manuscript template",
      type: "file",
      group: "policies",
      description: "Word or PDF template authors can download.",
      options: { accept: ".doc,.docx,.pdf" },
    }),
    policy("peerReviewPolicy", "Peer review policy"),
    policy("ethicsPolicy", "Publication ethics"),
    policy("plagiarismPolicy", "Plagiarism policy"),
    policy("openAccessStatement", "Open access statement"),
    policy("copyrightPolicy", "Copyright policy"),
    defineField({
      name: "archivingPolicy",
      title: "Archiving policy",
      type: "richText",
      group: "policies",
    }),
    defineField({
      name: "license",
      title: "Licence",
      type: "string",
      group: "policies",
      options: { list: LICENSES },
      initialValue: "CC-BY-4.0",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publicationFees",
      title: "Publication fees",
      type: "richText",
      group: "policies",
      description: 'Optional. e.g. "There is currently no online payment. Contact the editor for details."',
    }),
    defineField({
      name: "indexing",
      title: "Indexing & abstracting",
      type: "array",
      group: "policies",
      description: "Leave empty until the journal is indexed. The section is hidden when empty.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", title: "Service", type: "string", validation: (r) => r.required() }),
            defineField({ name: "url", title: "Journal's listing URL", type: "url" }),
            defineField({ name: "logo", title: "Logo", type: "image" }),
          ],
          preview: { select: { title: "name", subtitle: "url", media: "logo" } },
        }),
      ],
    }),
    defineField({
      name: "callForPapers",
      title: "Call for papers",
      type: "object",
      group: "policies",
      fields: [
        defineField({ name: "isActive", title: "Show call for papers", type: "boolean", initialValue: false }),
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "deadline", title: "Submission deadline", type: "date" }),
        defineField({ name: "body", title: "Details", type: "richText" }),
      ],
    }),

    // ------------------------------------------------------------ Board
    defineField({
      name: "editorialBoard",
      title: "Editorial board",
      type: "array",
      group: "board",
      description: "Order here is the display order within each role.",
      of: [defineArrayMember({ type: "boardMember" })],
      validation: (rule) =>
        rule
          .custom((members?: { role?: string }[]) =>
            members?.some((m) => m.role === "Editor-in-Chief")
              ? true
              : "Recommended: add the Editor-in-Chief to the editorial board.",
          )
          .warning(),
    }),

    // ------------------------------------------------------------ Contact
    defineField({
      name: "submissionEmail",
      title: "Submission email",
      type: "string",
      group: "contact",
      description: "Where authors send manuscripts. Shown on the Submit page.",
      validation: (rule) => rule.required().email(),
    }),
    defineField({ name: "contactEmail", title: "General contact email", type: "string", group: "contact", validation: (r) => r.email() }),
    defineField({ name: "phone", title: "Phone", type: "string", group: "contact" }),
    defineField({ name: "address", title: "Postal address", type: "text", rows: 3, group: "contact" }),

    // ------------------------------------------------------------ SEO
    defineField({ name: "seo", title: "SEO overrides", type: "seo", group: "seo" }),
  ],
  orderings: [
    { title: "Title (A–Z)", name: "titleAsc", by: [{ field: "title", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", short: "shortTitle", department: "department", media: "logo", cover: "coverImage", status: "status" },
    prepare: ({ title, short, department, media, cover, status }) => ({
      title: title ?? "Untitled journal",
      subtitle: [short, department, status && status !== "active" ? status.toUpperCase() : null]
        .filter(Boolean)
        .join(" · "),
      media: media ?? cover,
    }),
  },
});
