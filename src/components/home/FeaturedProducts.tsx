import Image from "next/image";
import { Container, SectionHeading, Button } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { products, formatINR } from "@/data/products";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);

  return (
    <section className="section-y bg-paper-dim dark:bg-white/[0.02]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured"
            title="This season's best sellers"
            subtitle="The systems our customers order most — proven in the field, backed by warranty."
          />
          <Button href="/products" variant="ghost">
            View all products
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <a
                href={`/products/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-brass dark:border-paper/10 dark:bg-white/[0.03]"
              >
                <div className="relative aspect-square bg-paper-dim dark:bg-ink/40">
                  {p.mrp && (
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-volt-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                      Save {formatINR(p.mrp - p.price)}
                    </span>
                  )}
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 90vw, 280px"
                    className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-brass-600 dark:text-brass-300">
                    {p.series ?? p.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold leading-snug">{p.name}</h3>
                  <p className="mt-1 text-xs text-ink/55 dark:text-paper/55">{p.tagline}</p>
                  <div className="mt-auto flex items-end justify-between pt-4">
                    <div>
                      <p className="font-mono text-lg font-semibold">{formatINR(p.price)}</p>
                      {p.mrp && (
                        <p className="font-mono text-xs text-ink/40 line-through dark:text-paper/40">
                          {formatINR(p.mrp)}
                        </p>
                      )}
                    </div>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 text-ink transition group-hover:border-brass-400 group-hover:bg-brass-400 group-hover:text-ink dark:border-paper/15 dark:text-paper">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
