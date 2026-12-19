import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts-db";
import { getProjects } from "@/lib/projects-db";
import { site } from "@/lib/site";

// Content comes from the database, so the sitemap refreshes every 5 minutes.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const posts = await getPosts();
  const pages: [string, number][] = [
    ["", 1],
    ["/work", 0.9],
    ["/about", 0.8],
    ["/philosophy", 0.7],
    ["/blog", 0.7],
    ["/contact", 0.6],
    ["/privacy", 0.2],
    ["/terms", 0.2],
  ];
  return [
    ...pages.map(([p, priority]) => ({ url: `${site.url}${p}`, priority })),
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, priority: p.study ? 0.8 : 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.7 })),
  ];
}
