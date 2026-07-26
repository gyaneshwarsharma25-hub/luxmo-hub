import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { posts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog — Solar Guides & News",
  description:
    "Buying guides, technical explainers and financing tips for solar inverters, panels and batteries in India, from the Luxmo Hub team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <section className="section-y">
      <Container>
        <Eyebrow>Blog</Eyebrow>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Guides for buying and running solar
        </h1>
        <p className="mt-3 max-w-xl text-ink/60 dark:text-paper/60">
          Practical explainers, written by the people who size and install these systems.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-ink/10 bg-white dark:border-paper/10 dark:bg-white/[0.03]">
                <div className="relative aspect-[16/10] bg-paper-dim dark:bg-ink/40">
                  <Image src={p.cover} alt={p.title} fill className="object-contain p-8 transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-brass-600 dark:text-brass-300">
                    {p.category} · {p.readMins} min read
                  </p>
                  <h2 className="mt-2 font-display text-base font-semibold leading-snug">{p.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60 dark:text-paper/60">{p.excerpt}</p>
                  <p className="mt-4 text-xs font-medium text-brass-600 dark:text-brass-300">Read article &rarr;</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
