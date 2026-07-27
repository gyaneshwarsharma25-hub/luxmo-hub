import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Button } from "@/components/ui/Primitives";
import { posts } from "@/data/blog";
import { site } from "@/data/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.cover }],
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const idx = posts.findIndex((p) => p.slug === post.slug);
  const next = posts[(idx + 1) % posts.length];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${site.url}${post.cover}`,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Luxmo Hub" },
    publisher: { "@type": "Organization", name: "Luxmo Hub", logo: { "@type": "ImageObject", url: `${site.url}/images/logo.png` } },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <article className="section-y">
        <Container className="max-w-3xl">
          <nav className="mb-6 flex items-center gap-2 text-xs text-ink/50 dark:text-paper/50">
            <Link href="/blog" className="hover:text-brass-600">Blog</Link>
            <span>/</span>
            <span>{post.category}</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-widest text-brass-600 dark:text-brass-300">
            {new Date(post.date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })} · {post.readMins} min read
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl text-balance">{post.title}</h1>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl2 border border-ink/10 bg-paper-dim dark:border-paper/10 dark:bg-ink/40">
            <Image src={post.cover} alt={post.title} fill className="object-contain p-10" priority />
          </div>

          <div className="prose-none mt-10 space-y-5 text-[15px] leading-relaxed text-ink/75 dark:text-paper/75">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start gap-4 rounded-xl2 border border-ink/10 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-paper/10">
            <div>
              <p className="font-display text-base font-semibold">Have a question about sizing your system?</p>
              <p className="mt-1 text-sm text-ink/55 dark:text-paper/55">We&apos;ll size it for free — usually within the day.</p>
            </div>
            <Button href="/contact#quote">Request a Quote</Button>
          </div>

          <div className="mt-10 border-t border-ink/10 pt-8 dark:border-paper/10">
            <p className="font-mono text-xs uppercase tracking-widest text-ink/40 dark:text-paper/40">Next up</p>
            <Link href={`/blog/${next.slug}`} className="mt-2 block font-display text-lg font-semibold hover:text-brass-600 dark:hover:text-brass-300">
              {next.title} &rarr;
            </Link>
          </div>
        </Container>
      </article>
    </>
  );
}
