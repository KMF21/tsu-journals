import type { Template } from "sanity";

/**
 * Initial value templates: creating an issue or article from inside a
 * journal's folder in Studio pre-fills the journal reference.
 */
export const journalScopedTemplates: Template[] = [
  {
    id: "issue-by-journal",
    title: "Issue in this journal",
    schemaType: "issue",
    parameters: [{ name: "journalId", type: "string" }],
    value: ({ journalId }: { journalId: string }) => ({
      journal: { _type: "reference", _ref: journalId },
      year: new Date().getFullYear(),
    }),
  },
  {
    id: "article-by-journal",
    title: "Article in this journal",
    schemaType: "article",
    parameters: [{ name: "journalId", type: "string" }],
    value: ({ journalId }: { journalId: string }) => ({
      journal: { _type: "reference", _ref: journalId },
      articleType: "Research Article",
    }),
  },
];
