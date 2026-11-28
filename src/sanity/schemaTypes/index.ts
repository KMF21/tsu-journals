import type { SchemaTypeDefinition } from "sanity";

/** Document and object types. Populated in Milestone 2. */
export const schemaTypes: SchemaTypeDefinition[] = [];

/** Documents that exist exactly once (e.g. site settings). */
export const singletonTypes = new Set<string>([]);
