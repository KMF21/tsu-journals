import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { createClient } from "@sanity/client";

/** Load .env.local / .env without extra dependencies (existing env vars win). */
export function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    const path = resolve(process.cwd(), file);
    if (!existsSync(path)) continue;
    for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
      const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
      if (!m || line.trim().startsWith("#")) continue;
      const value = m[2].replace(/^["']|["']$/g, "");
      if (process.env[m[1]] === undefined && value !== "") process.env[m[1]] = value;
    }
  }
}

/**
 * Write client. Auth comes from SANITY_API_WRITE_TOKEN, or, with
 * `--network-secret`, from a proxy that attaches the token to requests
 * (e.g. a Claude Code cloud environment network secret), so the token
 * never has to exist in the workspace.
 */
export function writeClient() {
  loadEnv();
  const token = process.env.SANITY_API_WRITE_TOKEN;
  const viaProxy = process.argv.includes("--network-secret");
  if (!token && !viaProxy) {
    console.error(
      "\n✖ SANITY_API_WRITE_TOKEN is not set.\n" +
        "  Create an Editor token at sanity.io/manage → project → API → Tokens,\n" +
        "  then add it to .env.local (never commit it or paste it in chat).\n",
    );
    process.exit(1);
  }
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7pj9igpu",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-01",
    token: token || undefined,
    useCdn: false,
  });
}
