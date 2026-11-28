import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO overrides",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta title",
      type: "string",
      validation: (rule) => rule.max(65).warning("Search engines show about 60 characters."),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(165).warning("Search engines show about 160 characters."),
    }),
    defineField({ name: "ogImage", title: "Social sharing image", type: "image" }),
  ],
});
