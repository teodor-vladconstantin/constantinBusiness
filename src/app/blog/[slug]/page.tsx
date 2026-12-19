import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Markdown } from "@/components/markdown";
import { PageTitle } from "@/components/section";
import { getPost, getPosts } from "@/lib/posts-db";
import { blogPostingNode, breadcrumbNode, graph } from "@/lib/schema";
import { pageMeta, scrub } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post" };
  return pageMeta({
    title: post.title,
    description: scrub(post.excerpt) || `${post.title}. Notes from ${site.name}.`,
    path: `/blog/${post.slug}`,
    image: `/blog/${post.slug}/opengraph-image`,
    article: { published: post.date },
  });
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return (
    <>
      <JsonLd
        data={graph(
          blogPostingNode(post),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        )}
      />
      <PageTitle label={post.date} title={post.title} />
      <article className="container-site prose-site pb-16">
        <Markdown source={post.body} />
      </article>
    </>
  );
}
