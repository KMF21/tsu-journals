import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { defineArrayMember, defineField, defineType } from "sanity";

import { apiVersion } from "../env";
import { ARTICLE_TYPES, DOI_REGEX, LICENSES } from "./constants";

const publishedId = (id?: string) => (id ?? "").replace(/^drafts\./, "");

export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  icon: DocumentPdfIcon,
  groups: [
    { name: "main", title: "Article", default: true },
    { name: "publication", title: "Publication details" },
    { name: "extra", title: "Declarations & references" },
  ],
  fields: [
    defineField({
      name: "journal",
      title: "Journal",
      type: "reference",
      to: [{ type: "journal" }],
      group: "main",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "issue",
      title: "Issue",
      type: "reference",
      to: [{ type: "issue" }],
      group: "main",
      description: "Only issues of the selected journal are listed.",
      options: {
        disableNew: true,
        filter: ({ document }) => {
          const journalRef = (document as { journal?: { _ref?: string } }).journal?._ref;
          return journalRef
            ? { filter: "journal._ref == $journal", params: { journal: journalRef } }
            : { filter: "false" };
        },
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "text",
      rows: 2,
      group: "main",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "main",
      options: {
        source: "title",
        maxLength: 96,
        isUnique: async (slug, context) => {
          const doc = context.document as { _id?: string; journal?: { _ref?: string } } | undefined;
          const client = context.getClient({ apiVersion });
          const id = publishedId(doc?._id);
          const count = await client.fetch<number>(
            `count(*[_type == "article" && slug.current == $slug && journal._ref == $journal && !(_id in [$id, "drafts." + $id])])`,
            { slug, journal: doc?.journal?._ref ?? "", id },
          );
          return count === 0;
        },
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "articleType",
      title: "Article type",
      type: "string",
      group: "main",
      options: { list: ARTICLE_TYPES },
      initialValue: "Research Article",
    }),
    defineField({
      name: "authors",
      title: "Authors",
      type: "array",
      group: "main",
      description: "In the order they appear on the paper. Mark the corresponding author.",
      of: [defineArrayMember({ type: "authorEntry" })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "abstract",
      title: "Abstract",
      type: "text",
      rows: 10,
      group: "main",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      group: "main",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      validation: (rule) =>
        rule
          .custom((value?: string[]) =>
            !value || value.length < 3 || value.length > 8 ? "Recommended: 3 to 8 keywords." : true,
          )
          .warning(),
    }),
    defineField({
      name: "pdf",
      title: "Full-text PDF",
      type: "file",
      group: "main",
      options: { accept: "application/pdf" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "featured", title: "Feature on the home page", type: "boolean", group: "main", initialValue: false }),

    // ------------------------------------------------------------ Publication
    defineField({
      name: "firstPage",
      title: "First page",
      type: "number",
      group: "publication",
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({
      name: "lastPage",
      title: "Last page",
      type: "number",
      group: "publication",
      validation: (rule) =>
        rule.integer().positive().custom((last, context) => {
          const first = (context.document as { firstPage?: number } | undefined)?.firstPage;
          return !last || !first || last >= first ? true : "Last page must be after the first page.";
        }),
    }),
    defineField({ name: "articleNumber", title: "Article number", type: "string", group: "publication" }),
    defineField({ name: "receivedDate", title: "Received", type: "date", group: "publication" }),
    defineField({ name: "acceptedDate", title: "Accepted", type: "date", group: "publication" }),
    defineField({
      name: "publishedDate",
      title: "Published",
      type: "date",
      group: "publication",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "doi",
      title: "DOI",
      type: "string",
      group: "publication",
      description: "Assigned after Crossref membership. Leave empty for now.",
      validation: (rule) =>
        rule.custom((value?: string) => (!value || DOI_REGEX.test(value) ? true : "DOIs look like 10.12345/abc.2026.001")),
    }),
    defineField({
      name: "licenseOverride",
      title: "Licence (override)",
      type: "string",
      group: "publication",
      description: "Only if this article uses a different licence from the journal.",
      options: { list: LICENSES },
    }),

    // ------------------------------------------------------------ Extra
    defineField({ name: "funding", title: "Funding", type: "text", rows: 2, group: "extra" }),
    defineField({ name: "conflictOfInterest", title: "Conflict of interest", type: "text", rows: 2, group: "extra" }),
    defineField({ name: "acknowledgements", title: "Acknowledgements", type: "text", rows: 3, group: "extra" }),
    defineField({
      name: "references",
      title: "References",
      type: "array",
      group: "extra",
      description: "One reference per item. Stored for future DOI (Crossref) deposits.",
      of: [defineArrayMember({ type: "text", rows: 2 })],
    }),
  ],
  orderings: [
    { title: "Newest first", name: "publishedDesc", by: [{ field: "publishedDate", direction: "desc" }] },
    { title: "Page order", name: "pageAsc", by: [{ field: "firstPage", direction: "asc" }] },
  ],
  preview: {
    select: {
      title: "title",
      author: "authors.0.name",
      author2: "authors.1.name",
      short: "journal.shortTitle",
      volume: "issue.volume",
      issueNumber: "issue.issueNumber",
    },
    prepare: ({ title, author, author2, short, volume, issueNumber }) => ({
      title: title ?? "Untitled article",
      subtitle: [
        author ? `${author}${author2 ? " et al." : ""}` : null,
        short && volume ? `${short} ${volume}(${issueNumber})` : short,
      ]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
