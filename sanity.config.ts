"use client";

/**
 * Sanity Studio configuration, embedded in the Next.js app at /studio
 * (see src/app/studio/[[...tool]]/page.tsx). One codebase, one deployment.
 */
import { colorInput } from "@sanity/color-input";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes, singletonTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { journalScopedTemplates } from "./src/sanity/templates";

export default defineConfig({
  name: "tsu-journals",
  title: "TSU Journals",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Singletons cannot be created from the "Create new" menu.
    templates: (templates) => [
      ...templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
      ...journalScopedTemplates,
    ],
  },
  document: {
    // Singletons cannot be duplicated or deleted.
    actions: (actions, context) =>
      singletonTypes.has(context.schemaType)
        ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : actions,
  },
  plugins: [structureTool({ structure }), colorInput(), visionTool({ defaultApiVersion: apiVersion })],
});
