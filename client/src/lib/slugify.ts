// ADDED (29 Dec 2026): shared helpers for blog heading anchors / table of contents
import type { ReactNode } from "react";
import { Children, isValidElement } from "react";

/** Remove markdown emphasis/code/math markers so "*FTO* gene" and the rendered "FTO gene" match */
export function stripMarkdown(text: string): string {
  return text.replace(/[*_`$]/g, "").replace(/\[(.*?)\]\(.*?\)/g, "$1").trim();
}

export function slugify(text: string): string {
  return stripMarkdown(text)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Plain text of rendered React children (for heading ids) */
export function textOf(children: ReactNode): string {
  let out = "";
  Children.forEach(children, (child) => {
    if (typeof child === "string" || typeof child === "number") out += child;
    else if (isValidElement(child)) out += textOf((child.props as { children?: ReactNode }).children);
  });
  return out;
}

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** Read "## " and "### " headings from markdown (ignoring fenced code blocks) */
export function extractToc(markdown: string): TocItem[] {
  const items: TocItem[] = [];
  let inCode = false;
  for (const line of markdown.split("\n")) {
    if (/^\s*```/.test(line)) inCode = !inCode;
    if (inCode) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) {
      const text = stripMarkdown(m[2]);
      items.push({ id: slugify(text), text, level: m[1].length as 2 | 3 });
    }
  }
  return items;
}
