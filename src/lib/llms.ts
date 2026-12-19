import { faq, packages, process, terms } from "@/lib/offer";
import { getPosts } from "@/lib/posts-db";
import { getProjects } from "@/lib/projects-db";
import { abs, scrub, scrubLines } from "@/lib/seo";
import { site } from "@/lib/site";

const one = (s: string) => scrub(s).replace(/\s+/g, " ").trim();

// Short index for AI crawlers (llms.txt format): title, summary, then links with one-line descriptions.
export async function buildLlms(): Promise<string> {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.role} from Romania. ${one(site.intro)}`,
    "",
    "## Pages",
    `- [Home](${abs("/")}): work, packages, process, FAQ, contact`,
    `- [About](${abs("/about")}): background, experience, certificates`,
    `- [Work](${abs("/work")}): projects and case studies`,
    `- [Blog](${abs("/blog")}): notes from building`,
    `- [Contact](${abs("/contact")}): ${site.emails[0]}`,
    "",
    "## Work",
    ...projects.map((p) => `- [${p.name}](${abs(`/work/${p.slug}`)}): ${one(p.oneLiner)}`),
    "",
    "## Blog",
    ...(posts.length ? posts.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}`)}): ${one(p.excerpt)}`) : ["- No posts yet"]),
    "",
    "## Packages",
    ...packages.map((pk) => `- ${pk.name}: from ${pk.from} EUR, ${pk.time}. ${pk.forWho}`),
    "",
    "## Optional",
    `- [Full text](${abs("/llms-full.txt")}): the same content in one file`,
    `- [LinkedIn](${site.linkedin})`,
    `- [GitHub](${site.github})`,
    "",
  ];
  return lines.join("\n");
}

// Full text: everything a model needs to answer questions about the work and the offer.
export async function buildLlmsFull(): Promise<string> {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const out: string[] = [`# ${site.name}`, "", `${site.role}. ${one(site.intro)}`, "", `Email: ${site.emails[0]}`, `LinkedIn: ${site.linkedin}`, `GitHub: ${site.github}`, ""];

  out.push("## Packages", "");
  for (const pk of packages) {
    out.push(`### ${pk.name}`, `From ${pk.from} EUR. Delivery: ${pk.time}.`, pk.forWho, ...pk.items.map((i) => `- ${i}`), "");
  }
  out.push("## Terms", "", ...terms.map((t) => `- ${t}`), "", "## Process", "", ...process.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`), "", "## FAQ", "");
  for (const f of faq) out.push(`### ${f.q}`, f.a, "");

  out.push("## Work", "");
  for (const p of projects) {
    out.push(`### ${p.name} (${p.year})`, `URL: ${abs(`/work/${p.slug}`)}`, one(p.oneLiner), `Role: ${one(p.role)}`, `Stack: ${p.stack.join(", ")}`);
    if (p.study) {
      const s = p.study;
      const blocks: [string, string[] | undefined][] = [
        ["Summary", s.summary],
        ["Problem", s.problem],
        ["What was missing", s.missing],
        ["Investigation", s.investigation],
        ["Decision", s.decision],
        ["Technical", s.technical],
        ["Result", s.result],
      ];
      for (const [title, paras] of blocks) if (paras?.length) out.push("", `#### ${title}`, ...paras.map(one).filter(Boolean));
    } else {
      out.push("", one(p.problem), one(p.decision), one(p.result));
    }
    out.push("");
  }

  if (posts.length) {
    out.push("## Blog", "");
    for (const p of posts) out.push(`### ${p.title}`, `URL: ${abs(`/blog/${p.slug}`)}`, `Date: ${p.date}`, "", scrubLines(p.body).trim(), "");
  }
  return out.join("\n");
}
