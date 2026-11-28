import { randomUUID } from "node:crypto";

const key = () => randomUUID().replace(/-/g, "").slice(0, 12);

type Style = "normal" | "h2" | "h3" | "blockquote";

/** Portable Text helpers for seed content. */
export function p(text: string, style: Style = "normal") {
  return {
    _type: "block",
    _key: key(),
    style,
    markDefs: [],
    children: [{ _type: "span", _key: key(), text, marks: [] }],
  };
}

export function h2(text: string) {
  return p(text, "h2");
}

export function h3(text: string) {
  return p(text, "h3");
}

export function bullets(items: string[], listItem: "bullet" | "number" = "bullet") {
  return items.map((text) => ({
    _type: "block",
    _key: key(),
    style: "normal",
    listItem,
    level: 1,
    markDefs: [],
    children: [{ _type: "span", _key: key(), text, marks: [] }],
  }));
}

export function callout(text: string, tone: "info" | "important" = "info") {
  return { _type: "callout", _key: key(), tone, text };
}

export function withKeys<T extends object>(items: T[]) {
  return items.map((item) => ({ _key: key(), ...item }));
}

export const ref = (id: string) => ({ _type: "reference", _ref: id });
