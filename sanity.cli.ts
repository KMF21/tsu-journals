import { defineCliConfig } from "sanity/cli";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7pj9igpu";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineCliConfig({
  api: { projectId, dataset },
  // `pnpm typegen` → extracts the schema and generates src/sanity/types.ts
  typegen: {
    path: "./src/**/*.{ts,tsx}",
    schema: "./src/sanity/extract.json",
    generates: "./src/sanity/types.ts",
  },
});
