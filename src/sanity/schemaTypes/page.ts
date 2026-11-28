import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineField, defineType } from "sanity";

/** Platform-level pages, e.g. About TSU Journals. */
export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      options: { source: "title" },
      description: 'Use "about" for the About page.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 3 }),
    defineField({ name: "body", title: "Body", type: "richText" }),
    defineField({ name: "seo", title: "SEO overrides", type: "seo" }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});
