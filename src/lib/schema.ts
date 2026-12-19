import { certificates, faq, packages } from "@/lib/offer";
import type { Post } from "@/lib/post-mapper";
import type { Project } from "@/lib/projects";
import { abs, scrub } from "@/lib/seo";
import { site } from "@/lib/site";

// Stable ids so every page can point at the same Person, WebSite and service.
export const ids = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
  service: `${site.url}/#service`,
};

const ref = (id: string) => ({ "@id": id });

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const personNode = () => ({
  "@type": "Person",
  "@id": ids.person,
  name: site.name,
  url: site.url,
  image: abs("/duku.jpg"),
  jobTitle: site.role,
  description: site.intro,
  email: site.emails[0],
  sameAs: [site.linkedin, site.github],
  address: { "@type": "PostalAddress", addressCountry: "RO" },
  knowsLanguage: ["ro", "en"],
  knowsAbout: ["Web application development", "Next.js", "Supabase", "Vercel", "AI integrations", "n8n workflow automation", "Internal tools"],
  hasCredential: certificates.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c })),
});

export const websiteNode = () => ({
  "@type": "WebSite",
  "@id": ids.website,
  url: site.url,
  name: site.name,
  inLanguage: "en",
  publisher: ref(ids.person),
});

const minPrice = (from: string) => Number(from.replace(/,/g, ""));

// The three packages as a service with one offer each.
export const serviceNode = () => ({
  "@type": "ProfessionalService",
  "@id": ids.service,
  name: `${site.name}, ${site.role}`,
  url: site.url,
  image: abs("/duku.jpg"),
  description: "Fixed-price web apps, internal tools and AI integrations for small teams, delivered in 1 to 3 weeks.",
  provider: ref(ids.person),
  founder: ref(ids.person),
  availableLanguage: ["Romanian", "English"],
  priceRange: `From ${packages[0].from} EUR`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Packages",
    itemListElement: packages.map((pk) => ({
      "@type": "Offer",
      priceSpecification: { "@type": "PriceSpecification", minPrice: minPrice(pk.from), priceCurrency: "EUR" },
      itemOffered: {
        "@type": "Service",
        name: `${pk.name} package`,
        description: `${pk.forWho} Delivery time: ${pk.time}. Includes: ${pk.items.join(", ")}.`,
        provider: ref(ids.person),
      },
    })),
  },
});

export const faqNode = () => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const webPageNode = (path: string, name: string, description: string, type: string = "WebPage") => ({
  "@type": type,
  "@id": `${abs(path)}#webpage`,
  url: abs(path),
  name,
  description,
  inLanguage: "en",
  isPartOf: ref(ids.website),
  about: ref(ids.person),
});

export const breadcrumbNode = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const blogPostingNode = (p: Post) => ({
  "@type": "BlogPosting",
  "@id": `${abs(`/blog/${p.slug}`)}#post`,
  headline: p.title,
  description: scrub(p.excerpt),
  datePublished: p.date,
  dateModified: p.date,
  url: abs(`/blog/${p.slug}`),
  mainEntityOfPage: abs(`/blog/${p.slug}`),
  image: abs(`/blog/${p.slug}/opengraph-image`),
  inLanguage: "en",
  author: ref(ids.person),
  publisher: ref(ids.person),
  isPartOf: ref(ids.website),
});

// A case study or project page. Internal tools have no public URL, so none is emitted for them.
export const projectNode = (p: Project) => ({
  "@type": "Article",
  "@id": `${abs(`/work/${p.slug}`)}#article`,
  headline: p.study ? `${p.name} case study` : p.name,
  description: scrub(p.oneLiner),
  url: abs(`/work/${p.slug}`),
  mainEntityOfPage: abs(`/work/${p.slug}`),
  inLanguage: "en",
  keywords: p.stack.join(", "),
  ...(p.preview ? { image: p.preview } : {}),
  author: ref(ids.person),
  publisher: ref(ids.person),
  isPartOf: ref(ids.website),
  about: { "@type": "CreativeWork", name: p.name, ...(p.live ? { url: p.live } : {}) },
});

export const itemListNode = (items: { name: string; path: string }[]) => ({
  "@type": "ItemList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: abs(it.path) })),
});
