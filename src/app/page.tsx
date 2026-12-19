import Link from "next/link";
import { ViewTransition } from "react";
import { InView, Rule, Words } from "@/components/motion";
import { Spine, type SpineSection } from "@/components/spine";
import { LazyContactForm } from "@/components/lazy-contact-form";
import { LivePreview } from "@/components/live-preview";
import { ProjectsRail } from "@/components/projects-rail";
import { TechChip } from "@/components/tech-chip";
import { RepoLink, WorkCard } from "@/components/work-card";
import { embeds, faq, featuredOrder, packages, process, terms } from "@/lib/offer";
import { liveHost, type Project } from "@/lib/projects";
import { getProjects } from "@/lib/projects-db";
import { JsonLd } from "@/components/json-ld";
import { faqNode, graph, itemListNode, serviceNode, webPageNode } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const homeTitle = "Duku Constantin | Freelance developer for web apps, internal tools and AI integrations";
const homeDescription = "Independent forward deployed engineer from Romania. Fixed-price web apps, internal tools and AI integrations for small teams, delivered in 1 to 3 weeks.";

export const metadata = pageMeta({ title: { absolute: homeTitle }, description: homeDescription, path: "/" });

const sections: SpineSection[] = [
  { id: "work", label: "Work" },
  { id: "packages", label: "Packages" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

function Featured({ p, n }: { p: Project; n: number }) {
  const embed = embeds[p.slug];
  const preview = p.live ? (
    <LivePreview name={p.name} host={liveHost(p.live)} href={p.live} embedUrl={embed?.ready ? embed.url : undefined} image={p.preview} />
  ) : (
    <div className="flex aspect-[16/10] flex-col justify-between border border-line bg-[#18181b] p-3">
      <span className="label">{p.internal ? "Internal tool, access by request" : "No public preview"}</span>
      <span className="font-heading text-[clamp(2rem,5vw,3.5rem)] font-bold leading-none tracking-[-0.03em] text-[#6b6b73]">{p.name}</span>
    </div>
  );
  return (
    <article className="grid items-start gap-x-3 gap-y-3 py-8 md:grid-cols-12 md:py-12">
      <div className="md:col-span-7">
        <ViewTransition name={`project-${p.slug}`} share="morph" default="none">
          {preview}
        </ViewTransition>
      </div>
      <div className="md:col-span-5">
        <p className="label">{String(n).padStart(2, "0")} / Case study</p>
        <h3 className="mt-1 font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-none tracking-[-0.03em]">
          <Link href={`/work/${p.slug}`}>{p.name}</Link>
        </h3>
        <p className="mt-2 max-w-[42ch] text-[18px] leading-snug">{p.oneLiner}</p>
        <dl className="mt-3 grid gap-1 text-[15px]">
          <div className="grid grid-cols-[72px_1fr] gap-x-2">
            <dt className="label">Role</dt>
            <dd className="text-muted">{p.role}</dd>
          </div>
          {p.team && (
            <div className="grid grid-cols-[72px_1fr] gap-x-2">
              <dt className="label">Team</dt>
              <dd className="text-muted">{p.team}</dd>
            </div>
          )}
        </dl>
        <ul className="my-3 flex flex-wrap gap-[6px]">
          {p.stack.map((t) => (
            <TechChip key={t} name={t} />
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-line pt-2">
          <Link href={`/work/${p.slug}`} className="label !text-fg">
            Read the case study →
          </Link>
          <RepoLink p={p} />
        </div>
      </div>
    </article>
  );
}

export default async function Home() {
  const all = await getProjects();
  const featured = featuredOrder.map((slug) => all.find((p) => p.slug === slug)).filter((p): p is Project => Boolean(p));
  const others = all.filter((p) => !featured.includes(p));
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode("/", homeTitle, homeDescription, "ProfilePage"),
          serviceNode(),
          faqNode(),
          itemListNode(featured.map((p) => ({ name: p.name, path: `/work/${p.slug}` }))),
        )}
      />
      <Spine sections={sections} />
      <section className="container-site flex min-h-[calc(100svh-59px)] flex-col py-8">
        <div className="my-auto">
          <p className="label mb-4">
            {site.name} / {site.role}
          </p>
          <h1 className="display !text-[clamp(2.5rem,10.5vw,4.5rem)] md:!text-[clamp(2rem,5vw,4.5rem)]">
            <Words>Working software for small teams, shipped on budget.</Words>
          </h1>
          <p className="mt-4 text-[18px] leading-snug text-muted md:mt-3 md:text-[16px]">
            I deliver web apps, internal tools and AI integrations as fixed-price projects of 1 to 3 weeks.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 md:mt-4">
            <Link href="/contact" className="bg-accent px-3 py-[12px] font-mono text-[12px] uppercase tracking-[0.08em] !text-black md:px-2 md:py-1">
              Get in touch
            </Link>
            <Link href="/about" className="label hover:!text-fg">
              About →
            </Link>
            <a href={site.github} rel="noopener noreferrer" className="label hover:!text-fg">
              GitHub ↗
            </a>
            <a href={site.linkedin} rel="noopener noreferrer" className="label hover:!text-fg">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <a href="#work" className="label self-start hover:!text-fg">
          Scroll ↓
        </a>
      </section>

      <section id="work" className="container-site py-16 md:py-24">
        <div className="mb-2 flex items-baseline justify-between border-t border-line pt-2">
          <h2 className="label">Work I've shipped</h2>
          <Link href="/work" className="label hover:!text-fg">
            All work →
          </Link>
        </div>
        <InView className="border-b border-line pb-10 pt-8 md:pb-14 md:pt-12">
          <p className="label mb-3">AirLife / search</p>
          <p className="display !text-[clamp(2.25rem,9vw,5.5rem)]">First organic orders within 2 weeks of SEO.</p>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-snug text-muted">
            The orders came from Google, through search and Merchant Center, on a shop that launched with no traffic and no reviews.
          </p>
          <Link href="/work/airlife" className="label mt-4 inline-block hover:!text-fg">
            Read the case study →
          </Link>
        </InView>
        <div className="divide-y divide-line">
          {featured.map((p, i) => (
            <Featured key={p.slug} p={p} n={i + 1} />
          ))}
        </div>

        <div className="mt-12">
          <ProjectsRail label="More projects">
            {others.map((p) => (
              <li key={p.slug} className="w-[82vw] shrink-0 snap-start sm:w-[380px] md:w-[420px]">
                <WorkCard p={p} />
              </li>
            ))}
          </ProjectsRail>
        </div>
      </section>

      <section id="packages" className="container-site py-16 md:py-24">
        <div className="border-t border-line pt-2">
          <p className="label mb-1">Packages</p>
          <h2 className="title max-w-[20ch]">Three ways to work together</h2>
          <p className="mt-2 max-w-[52ch] text-muted">Fixed price per project. The written scope states what ships, the price and the date.</p>
        </div>
        <InView className="mt-6">
          <div className="stagger grid gap-3 md:grid-cols-3">
            {packages.map((pk) => (
              <div key={pk.id}>
                <article className="card-lift flex h-full flex-col border border-line p-3">
                  <p className="label">{pk.time}</p>
                  <h3 className="mt-1 font-heading text-[26px] font-bold leading-none tracking-[-0.03em]">{pk.name}</h3>
                  <p className="mt-1 text-[15px] leading-snug text-muted">{pk.forWho}</p>
                  <ul className="my-3 grid gap-1 text-[15px]">
                    {pk.items.map((it) => (
                      <li key={it} className="border-t border-line pt-1">
                        {it}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto font-heading text-[26px] font-bold leading-none tracking-[-0.03em]">
                    <span className="label mr-1">From</span>
                    {pk.from} EUR
                  </p>
                </article>
              </div>
            ))}
          </div>
        </InView>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
          {terms.map((t) => (
            <li key={t} className="label">
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section id="process" className="container-site py-16 md:py-24">
        <div className="border-t border-line pt-2">
          <p className="label mb-1">Process</p>
          <h2 className="title">How a project runs</h2>
        </div>
        <InView className="relative mt-6">
          <Rule className="absolute left-0 right-0 top-[3px] hidden md:block" />
          <ol className="stagger grid gap-4 md:grid-cols-4 md:gap-3" aria-label="Project steps">
            {process.map((s, i) => (
              <li key={s.title} className="relative border-t border-line pt-3 md:border-t-0">
                <span aria-hidden className={`absolute left-0 top-[-3px] block h-[7px] w-[7px] rounded-full md:top-0 ${i === process.length - 1 ? "bg-accent" : "bg-fg"}`} />
                <p className="label !text-fg md:pt-3">
                  {String(i + 1).padStart(2, "0")} {s.title}
                </p>
                <p className="mt-1 max-w-[32ch] text-[15px] leading-snug text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </InView>
        <p className="mt-4">
          <Link href="/philosophy" className="label hover:!text-fg">
            How I think about the work →
          </Link>
        </p>
      </section>

      <section id="faq" className="container-site py-16 md:py-24">
        <Rule />
        <div className="grid-12 gap-y-3 pt-3">
          <div className="col-span-12 md:col-span-4">
            <p className="label mb-1">FAQ</p>
            <h2 className="title">Questions before we start</h2>
          </div>
          <InView className="col-span-12 md:col-span-8" threshold={0.05}>
            <dl className="stagger grid gap-3">
              {faq.map((f) => (
                <div key={f.q} className="border-t border-line pt-2">
                  <dt className="font-heading text-[19px] font-bold leading-tight tracking-[-0.02em]">{f.q}</dt>
                  <dd className="prose-site mt-1 text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </InView>
        </div>
      </section>

      <section id="contact" className="container-site py-16 md:py-24">
        <div className="border-t border-line pt-2">
          <p className="label mb-2">Contact</p>
          <a
            className="font-heading text-[clamp(1.25rem,5.2vw,3rem)] font-bold leading-none tracking-[-0.03em] [overflow-wrap:anywhere] !underline !decoration-accent underline-offset-8"
            href={`mailto:${site.emails[0]}`}
          >
            {site.emails[0]}
          </a>
          <p className="mt-3 max-w-[52ch] text-muted">Send a short description of the problem and the budget range.</p>
          <div className="mt-6">
            <LazyContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
