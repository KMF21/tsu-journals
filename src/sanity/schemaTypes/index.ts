import type { SchemaTypeDefinition } from "sanity";

import { article } from "./article";
import { issue } from "./issue";
import { journal } from "./journal";
import { authorEntry, boardMember } from "./objects/people";
import { richText } from "./objects/richText";
import { seo } from "./objects/seo";
import { page } from "./page";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  siteSettings,
  journal,
  issue,
  article,
  page,
  // Objects
  richText,
  seo,
  boardMember,
  authorEntry,
];

/** Documents that exist exactly once. */
export const singletonTypes = new Set<string>(["siteSettings"]);
