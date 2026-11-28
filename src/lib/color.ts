/** Colour helpers for per-journal theming (WCAG contrast). */

const HEX = /^#?([0-9a-f]{6})$/i;

function toRgb(hex: string) {
  const m = HEX.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance(hex: string) {
  const rgb = toRgb(hex);
  if (!rgb) return 0;
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

const FALLBACK = "#1E3A8A";
const DARK_TEXT = "#0F1B3D";

/**
 * CSS custom properties for a journal's accent colour.
 * The foreground is whichever of white / near-black reads better on the accent.
 */
export function journalThemeVars(accent?: string | null): Record<string, string> {
  const color = accent && HEX.test(accent) ? (accent.startsWith("#") ? accent : `#${accent}`) : FALLBACK;
  const fg = contrastRatio(color, "#ffffff") >= contrastRatio(color, DARK_TEXT) ? "#ffffff" : DARK_TEXT;
  return { "--journal-accent": color, "--journal-accent-fg": fg };
}
