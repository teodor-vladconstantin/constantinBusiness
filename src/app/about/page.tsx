import Image from "next/image";
import Link from "next/link";
import { Rule, Wipe } from "@/components/motion";
import { PageTitle } from "@/components/section";
import { JsonLd } from "@/components/json-ld";
import { certificates, experience } from "@/lib/offer";
import { breadcrumbNode, graph, webPageNode } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const aboutDescription = "Duku Constantin, independent developer from Romania. Experience, projects and certifications.";

export const metadata = pageMeta({ title: "About", description: aboutDescription, path: "/about" });

export default function About() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode("/about", "About Duku Constantin", aboutDescription, "AboutPage"),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        )}
      />
      <PageTitle label="About" title="Duku Constantin" />
      <div className="container-site grid gap-x-3 gap-y-8 pb-16 md:grid-cols-12 md:pb-24">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-4">
            <Wipe>
              <div className="relative aspect-square w-full overflow-hidden border border-line bg-[#18181b]">
                <Image src="/duku.jpg" alt="Portrait of Duku Constantin" fill priority sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />
              </div>
            </Wipe>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
              <li>
                <a className="label !text-accent" href={`mailto:${site.emails[0]}`}>
                  {site.emails[0]}
                </a>
              </li>
              <li>
                <a className="label hover:!text-fg" href={site.linkedin} rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a className="label hover:!text-fg" href={site.github} rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="text-[clamp(1.25rem,2.4vw,1.75rem)] leading-snug">{site.intro}</p>
          <p className="prose-site mt-3 text-muted">
            I work from Romania, in Romanian and English. Most of my projects run on Next.js, Supabase and Vercel, so the client pays for little infrastructure and has little to
            maintain.
          </p>

          <section className="pt-12">
            <Rule />
            <p className="label pt-3">01</p>
            <h2 className="title mb-3 mt-1">Experience</h2>
            <ol className="grid gap-4">
              {experience.map((e) => (
                <li key={e.what + e.when} className="grid gap-x-3 gap-y-1 border-t border-line pt-2 md:grid-cols-[112px_1fr]">
                  <p className="label">{e.when}</p>
                  <div>
                    <h3 className="font-heading text-[19px] font-bold leading-tight tracking-[-0.02em]">{e.what}</h3>
                    <p className="text-muted">{e.where}</p>
                    <ul className="mt-1 grid gap-1 text-[15px]">
                      {e.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="pt-12">
            <Rule />
            <p className="label pt-3">02</p>
            <h2 className="title mb-3 mt-1">Certifications</h2>
            <ul className="grid gap-1">
              {certificates.map((c) => (
                <li key={c} className="border-t border-line pt-1">
                  {c}
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-12 border-t border-line pt-3">
            <Link href="/contact" className="label !text-accent">
              Write to me →
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
