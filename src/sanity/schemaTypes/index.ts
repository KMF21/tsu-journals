import type { SchemaTypeDefinition } from "sanity";

import { siteSettings } from "./siteSettings";

/** Document and object types. Journal, issue, article and page follow in Milestone 2. */
export const schemaTypes: SchemaTypeDefinition[] = [siteSettings];

/** Documents that exist exactly once. */
export const singletonTypes = new Set<string>(["siteSettings"]);
