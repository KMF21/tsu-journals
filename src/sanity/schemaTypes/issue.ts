import { DocumentsIcon } from "@sanity/icons/Documents";
import { defineField, defineType } from "sanity";

import { apiVersion } from "../env";

const publishedId = (id?: string) => (id ?? "").replace(/^drafts\./, "");

export const issue = defineType({
  name: "issue",
  title: "Issue",
  type: "document",
  icon: DocumentsIcon,
  fields: [
    defineField({
      name: "journal",
      title: "Journal",
      type: "reference",
      to: [{ type: "journal" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "volume",
      title: "Volume",
      type: "number",
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: "issueNumber",
      title: "Issue number",
      type: "number",
      validation: (rule) => [
        rule.required().integer().positive(),
        rule.custom(async (issueNumber, context) => {
          const doc = context.document as { _id?: string; journal?: { _ref?: string }; volume?: number } | undefined;
          if (!doc?.journal?._ref || !doc.volume || !issueNumber) return true;
          const client = context.getClient({ apiVersion });
          const id = publishedId(doc._id);
          const count = await client.fetch<number>(
            `count(*[_type == "issue" && journal._ref == $journal && volume == $volume && issueNumber == $issueNumber && !(_id in [$id, "drafts." + $id])])`,
            { journal: doc.journal._ref, volume: doc.volume, issueNumber, id },
          );
          return count === 0 ? true : `Volume ${doc.volume}, Issue ${issueNumber} already exists for this journal.`;
        }),
      ],
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      initialValue: () => new Date().getFullYear(),
      validation: (rule) => rule.required().integer().min(2000).max(2100),
    }),
    defineField({
      name: "period",
      title: "Period",
      type: "string",
      description: 'Optional, e.g. "January–June"',
    }),
    defineField({ name: "isSpecialIssue", title: "Special issue", type: "boolean", initialValue: false }),
    defineField({
      name: "title",
      title: "Special issue title",
      type: "string",
      hidden: ({ document }) => !document?.isSpecialIssue,
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description: 'Generated from the volume and issue, e.g. "vol-1-issue-2". Click Generate.',
      options: {
        source: (doc) => {
          const d = doc as { volume?: number; issueNumber?: number; isSpecialIssue?: boolean };
          return d.isSpecialIssue
            ? `vol-${d.volume ?? 0}-special-${d.issueNumber ?? 0}`
            : `vol-${d.volume ?? 0}-issue-${d.issueNumber ?? 0}`;
        },
        isUnique: async (slug, context) => {
          const doc = context.document as { _id?: string; journal?: { _ref?: string } } | undefined;
          const client = context.getClient({ apiVersion });
          const id = publishedId(doc?._id);
          const count = await client.fetch<number>(
            `count(*[_type == "issue" && slug.current == $slug && journal._ref == $journal && !(_id in [$id, "drafts." + $id])])`,
            { slug, journal: doc?.journal?._ref ?? "", id },
          );
          return count === 0;
        },
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publication date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Issue cover",
      type: "image",
      description: "Optional. The journal cover is used when empty.",
      options: { hotspot: true },
    }),
    defineField({ name: "editorialNote", title: "Editorial note", type: "richText" }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "publishedDesc",
      by: [
        { field: "publishedAt", direction: "desc" },
        { field: "volume", direction: "desc" },
        { field: "issueNumber", direction: "desc" },
      ],
    },
  ],
  preview: {
    select: {
      short: "journal.shortTitle",
      volume: "volume",
      issueNumber: "issueNumber",
      year: "year",
      special: "isSpecialIssue",
      title: "title",
      media: "coverImage",
      journalCover: "journal.coverImage",
    },
    prepare: ({ short, volume, issueNumber, year, special, title, media, journalCover }) => ({
      title: special && title ? title : `Vol ${volume ?? "?"} · ${special ? "Special" : "Issue"} ${issueNumber ?? "?"}`,
      subtitle: [short, year].filter(Boolean).join(" · "),
      media: media ?? journalCover,
    }),
  },
});
