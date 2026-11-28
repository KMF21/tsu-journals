/**
 * Shared renderer for branded social preview images (Open Graph / X cards).
 * 1200×630, using the site's fonts and the journal's accent colour.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Static, explicit paths so the build only traces these files (not the whole project).
async function loadFonts() {
  const [raleway, inter, interSemi, serif] = await Promise.all([
    readFile(join(process.cwd(), "assets", "fonts", "raleway-latin-700-normal.woff")),
    readFile(join(process.cwd(), "assets", "fonts", "inter-latin-400-normal.woff")),
    readFile(join(process.cwd(), "assets", "fonts", "inter-latin-600-normal.woff")),
    readFile(join(process.cwd(), "assets", "fonts", "source-serif-4-latin-600-normal.woff")),
  ]);
  return [
    { name: "Raleway", data: raleway, weight: 700 as const, style: "normal" as const },
    { name: "Inter", data: inter, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: interSemi, weight: 600 as const, style: "normal" as const },
    { name: "Source Serif", data: serif, weight: 600 as const, style: "normal" as const },
  ];
}

async function logoDataUrl() {
  const buf = await readFile(join(process.cwd(), "public", "images", "tsu-logo.png"));
  return `data:image/png;base64,${buf.toString("base64")}`;
}

const clamp = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : text);

export interface OgCard {
  /** Small label at the top, e.g. "JAFR · Department of Accounting". */
  eyebrow: string;
  /** Main title. */
  title: string;
  /** Optional supporting line (authors, tagline…). */
  subtitle?: string;
  /** Bottom-left meta line, e.g. "Vol. 1, Issue 2 · 2026". */
  meta?: string;
  /** Accent colour (hex). Defaults to the platform indigo. */
  accent?: string | null;
  /** Serif title for articles. */
  serifTitle?: boolean;
  /** Short badge in the top-right, e.g. "JAFR". */
  badge?: string | null;
}

export async function renderOgCard(card: OgCard) {
  const [fonts, logo] = await Promise.all([loadFonts(), logoDataUrl()]);
  const accent = card.accent && /^#[0-9a-f]{6}$/i.test(card.accent) ? card.accent : "#1E3A8A";
  const title = clamp(card.title, card.serifTitle ? 150 : 110);
  const titleSize = title.length > 90 ? 50 : title.length > 60 ? 58 : 68;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: accent,
          color: "#ffffff",
          fontFamily: "Inter",
          position: "relative",
          padding: "56px 72px",
        }}
      >
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: -160, right: -120, width: 520, height: 520, borderRadius: 9999, background: "rgba(255,255,255,0.07)", display: "flex" }} />
        <div style={{ position: "absolute", bottom: -200, left: -140, width: 460, height: 460, borderRadius: 9999, background: "rgba(0,0,0,0.12)", display: "flex" }} />

        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 76, height: 76, borderRadius: 9999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} width={68} height={68} alt="" />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: "Raleway", fontSize: 34, fontWeight: 700 }}>TSU Journals</div>
              <div style={{ fontSize: 20, opacity: 0.85 }}>Taraba State University, Jalingo</div>
            </div>
          </div>
          {card.badge ? (
            <div style={{ display: "flex", background: "rgba(255,255,255,0.16)", border: "1px solid rgba(255,255,255,0.35)", borderRadius: 9999, padding: "10px 24px", fontSize: 24, fontWeight: 600 }}>
              {card.badge}
            </div>
          ) : null}
        </div>

        {/* Main */}
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", marginBottom: "auto", paddingTop: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", opacity: 0.9 }}>
            <div style={{ width: 44, height: 5, borderRadius: 9999, background: "#D4A017", display: "flex" }} />
            {clamp(card.eyebrow, 70)}
          </div>
          <div
            style={{
              marginTop: 20,
              fontFamily: card.serifTitle ? "Source Serif" : "Raleway",
              fontWeight: card.serifTitle ? 600 : 700,
              fontSize: titleSize,
              lineHeight: 1.12,
              maxWidth: 1040,
              display: "flex",
            }}
          >
            {title}
          </div>
          {card.subtitle ? (
            <div style={{ marginTop: 22, fontSize: 28, opacity: 0.9, maxWidth: 1000, display: "flex" }}>{clamp(card.subtitle, 110)}</div>
          ) : null}
        </div>

        {/* Bottom */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 22 }}>
          <div style={{ display: "flex", opacity: 0.9 }}>{card.meta ?? "Peer-reviewed · Open access"}</div>
          <div style={{ display: "flex", background: "#D4A017", color: "#0F1B3D", borderRadius: 9999, padding: "8px 22px", fontWeight: 600 }}>
            Open Access
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
