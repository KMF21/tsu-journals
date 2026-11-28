import { BookIcon } from "@sanity/icons/Book";
import { CogIcon } from "@sanity/icons/Cog";
import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { DocumentsIcon } from "@sanity/icons/Documents";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { EditIcon } from "@sanity/icons/Edit";
import type { StructureResolver } from "sanity/structure";

import { apiVersion } from "./env";

const publishedId = (id: string) => id.replace(/^drafts\./, "");

/**
 * Studio desk, organised the way editors think:
 *
 *   Site settings
 *   Pages
 *   Journals → [journal] → Journal details & policies · Issues · Articles
 *   All issues
 *   All articles
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("TSU Journals")
    .items([
      S.listItem()
        .title("Site settings")
        .id("siteSettings")
        .icon(CogIcon)
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Site settings")),
      S.documentTypeListItem("page").title("Pages").icon(DocumentTextIcon),
      S.divider(),

      S.listItem()
        .title("Journals")
        .id("journals")
        .icon(BookIcon)
        .child(
          S.documentTypeList("journal")
            .title("Journals")
            .apiVersion(apiVersion)
            .defaultOrdering([{ field: "title", direction: "asc" }])
            .child((journalId) => {
              const id = publishedId(journalId);
              return S.list()
                .title("Journal")
                .id(`journal-${id}`)
                .items([
                  S.listItem()
                    .title("Journal details & policies")
                    .id("details")
                    .icon(EditIcon)
                    .child(S.document().schemaType("journal").documentId(id).title("Journal details")),
                  S.listItem()
                    .title("Issues")
                    .id("issues")
                    .icon(DocumentsIcon)
                    .child(
                      S.documentList()
                        .title("Issues")
                        .apiVersion(apiVersion)
                        .schemaType("issue")
                        .filter('_type == "issue" && journal._ref == $journalId')
                        .params({ journalId: id })
                        .defaultOrdering([
                          { field: "publishedAt", direction: "desc" },
                          { field: "volume", direction: "desc" },
                        ])
                        .initialValueTemplates([S.initialValueTemplateItem("issue-by-journal", { journalId: id })]),
                    ),
                  S.listItem()
                    .title("Articles")
                    .id("articles")
                    .icon(DocumentPdfIcon)
                    .child(
                      S.documentList()
                        .title("Articles")
                        .apiVersion(apiVersion)
                        .schemaType("article")
                        .filter('_type == "article" && journal._ref == $journalId')
                        .params({ journalId: id })
                        .defaultOrdering([{ field: "publishedDate", direction: "desc" }])
                        .initialValueTemplates([S.initialValueTemplateItem("article-by-journal", { journalId: id })]),
                    ),
                ]);
            }),
        ),
      S.divider(),
      S.documentTypeListItem("issue").title("All issues").icon(DocumentsIcon),
      S.documentTypeListItem("article").title("All articles").icon(DocumentPdfIcon),
    ]);
