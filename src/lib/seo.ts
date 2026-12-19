import type { Metadata } from "next";
import { site } from "@/lib/site";

// Names of AI app-builder tools. Text that mentions them never reaches metadata, schema or the llms files.
const TOOL = /\b(lovable|v0(\.dev)?|bolt(\.new)?|replit|cursor|windsurf|base44|gpt[- ]?engineer|copilot)\b/i;

// Drops every sentence that names such a tool.
export function scrub(text: string): string {
  return text
    .split(/(?<=[.!?])\s+/)
    .filter((s) => !TOOL.test(s))
    .join(" ")
    .trim();
}

// Drops every line that names such a tool. For markdown bodies, where sentence splitting would break the layout.
export function scrubLines(text: string): string {
  return text
    .split("\n")
    .filter((l) => !TOOL.test(l))
    .join("\n");
}

export const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);

type MetaInput = {
  title: string | { absolute: string };
  description: string;
  path: string;
  image?: string; // path or full URL
  article?: { published: string };
};

// Full metadata for one page: canonical, Open Graph and Twitter in one place.
// Open Graph and alternates replace the layout values wholesale, so each page sets all of them.
export function pageMeta({ title, description, path, image = "/opengraph-image", article }: MetaInput): Metadata {
  const ogTitle = typeof title === "string" ? `${title} | ${site.name}` : title.absolute;
  const images = [{ url: abs(image) }];
  const common = { siteName: site.name, url: path, title: ogTitle, description, locale: "en_US", images };
  return {
    title,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/blog/rss.xml" } },
    openGraph: article ? { ...common, type: "article", publishedTime: article.published, authors: [site.name] } : { ...common, type: "website" },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: images.map((i) => i.url) },
  };
}

// Safety net for DB-sourced project text: removes sentences that name an AI app-builder tool.
// The source rows should be fixed too; this keeps one stray sentence from reaching the page, schema or llms files.
export function scrubProject<T extends Record<string, unknown>>(p: T): T {
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return scrub(v);
    if (Array.isArray(v)) return v.map(walk).filter((x) => x !== "");
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  const skip = new Set(["slug", "name", "year", "stack", "repo", "live", "preview", "resultImages", "internal"]);
  return Object.fromEntries(Object.entries(p).map(([k, v]) => [k, skip.has(k) ? v : walk(v)])) as T;
}
