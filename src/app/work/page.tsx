import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageTitle } from "@/components/section";
import { TechChip } from "@/components/tech-chip";
import { RepoLink, WorkCard } from "@/components/work-card";
import { liveHost } from "@/lib/projects";
import { getProjects } from "@/lib/projects-db";
import { breadcrumbNode, graph, itemListNode, webPageNode } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const workDescription = "Seven projects with a page each: two case studies, Nyra and Joben, and an intranet, a recruitment portal, a habit app, a youth platform and a shop.";

export const metadata = pageMeta({ title: "Work", description: workDescription, path: "/work" });

export default async function Work() {
  const projects = await getProjects();
  const cases = projects.filter((p) => p.study);
  const others = projects.filter((p) => !p.study);
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode("/work", "Work", workDescription, "CollectionPage"),
          itemListNode(projects.map((p) => ({ name: p.name, path: `/work/${p.slug}` }))),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
        )}
      />
      <PageTitle label="Work" title="Work I've shipped" />
      <section className="container-site pb-16 md:pb-24">
        <p className="label mb-4 border-t border-line pt-2">Case studies</p>
        <div className="grid gap-x-3 gap-y-8 md:grid-cols-2">
          {cases.map((p, i) => (
            <WorkCard key={p.slug} p={p} priority={i === 0} as="h2" />
          ))}
        </div>
      </section>

      <section className="container-site pb-16 md:pb-24">
        <p className="label border-t border-line pt-2">Other projects</p>
        <ul>
          {others.map((p) => (
            <li key={p.slug} className="grid gap-x-3 gap-y-1 border-b border-line py-3 md:grid-cols-12">
              <h2 className="font-heading text-[22px] font-bold leading-none tracking-[-0.03em] md:col-span-3">
                <Link href={`/work/${p.slug}`} className="hover:!text-accent">
                  {p.name}
                </Link>
              </h2>
              <div className="md:col-span-6">
                <p className="max-w-[52ch] text-[16px] leading-snug">{p.oneLiner}</p>
                <ul className="mt-2 flex flex-wrap gap-[6px]">
                  {p.stack.slice(0, 5).map((t) => (
                    <TechChip key={t} name={t} />
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-start gap-x-3 gap-y-1 md:col-span-3 md:justify-end">
                <Link href={`/work/${p.slug}`} className="label !text-fg">
                  Details →
                </Link>
                <RepoLink p={p} />
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="label hover:!text-fg">
                    {liveHost(p.live)} ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
