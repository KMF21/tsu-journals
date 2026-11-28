/**
 * Sanity configuration. The project ID and dataset are public values, so they
 * fall back to the TSU Journals project defaults; a missing environment
 * variable can never break a build. Override them via environment variables.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7pj9igpu";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-01";

/** Optional Viewer token. Only required if the dataset is private. */
export const readToken = process.env.SANITY_API_READ_TOKEN || undefined;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/$/, "");
