import { defineField, defineType } from "sanity";

import { BOARD_ROLES, HONORIFICS, ORCID_REGEX } from "../constants";

const orcidField = defineField({
  name: "orcid",
  title: "ORCID iD",
  type: "string",
  description: "Format: 0000-0002-1825-0097",
  validation: (rule) =>
    rule.custom((value?: string) =>
      !value || ORCID_REGEX.test(value) ? true : "Use the format 0000-0000-0000-0000",
    ),
});

/** A member of a journal's editorial board. */
export const boardMember = defineType({
  name: "boardMember",
  title: "Board member",
  type: "object",
  fields: [
    defineField({ name: "honorific", title: "Title", type: "string", options: { list: HONORIFICS } }),
    defineField({ name: "name", title: "Full name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      options: { list: BOARD_ROLES },
      initialValue: "Editorial Board Member",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "affiliation", title: "Affiliation", type: "string" }),
    defineField({ name: "country", title: "Country", type: "string", initialValue: "Nigeria" }),
    defineField({ name: "photo", title: "Photo", type: "image", options: { hotspot: true } }),
    orcidField,
    defineField({ name: "email", title: "Email", type: "string", validation: (rule) => rule.email() }),
    defineField({
      name: "showEmail",
      title: "Show email publicly",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "bio", title: "Short bio", type: "text", rows: 3 }),
  ],
  preview: {
    select: { honorific: "honorific", name: "name", role: "role", media: "photo" },
    prepare: ({ honorific, name, role, media }) => ({
      title: [honorific, name].filter(Boolean).join(" "),
      subtitle: role,
      media,
    }),
  },
});

/** An author of an article, in author order. */
export const authorEntry = defineType({
  name: "authorEntry",
  title: "Author",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Full name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "affiliation",
      title: "Affiliation",
      type: "string",
      description: "Department, institution, city, country",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "email", title: "Email", type: "string", validation: (rule) => rule.email() }),
    orcidField,
    defineField({
      name: "isCorresponding",
      title: "Corresponding author",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { name: "name", affiliation: "affiliation", corr: "isCorresponding" },
    prepare: ({ name, affiliation, corr }) => ({
      title: `${name ?? "Unnamed author"}${corr ? " ✉" : ""}`,
      subtitle: affiliation,
    }),
  },
});
