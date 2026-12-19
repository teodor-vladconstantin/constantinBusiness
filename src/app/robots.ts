import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const blocked = ["/admin", "/login", "/auth"];

// Search and AI crawlers get the same public pages as everyone else. Named groups do not inherit
// from "*", so the blocked paths repeat in every group.
const aiAgents = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: blocked },
      { userAgent: aiAgents, allow: "/", disallow: blocked },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
