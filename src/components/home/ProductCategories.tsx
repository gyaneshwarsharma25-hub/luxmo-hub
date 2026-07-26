import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/data/products";

const icons: Record<string, React.ReactNode> = {
  inverter: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h3" /></>,
  panel: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M9 5v14M15 5v14M3 12h18" /></>,
  battery: <><rect x="3" y="8" width="16" height="8" rx="1.5" /><path d="M19 10.5h2v3h-2" /><path d="M7 11v2M10 11v2" /></>,
  accessory: <><circle cx="12" cy="12" r="3" /><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6" /></>,
};

export function ProductCategories() {
  return (
    <section className="section-y">
      <Container>
        <SectionHeading eyebrow="Catalogue" title="Shop by category" align="center" />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70}>
              <Link
                href={`/products?cat=${encodeURIComponent(c.slug)}`}
                className="group relative flex h-52 flex-col justify-between overflow-hidden rounded-xl2 border border-ink/10 bg-gradient-to-br from-ink to-ink-700 p-6 text-paper transition-transform duration-300 hover:-translate-y-1.5 dark:border-paper/10"
              >
                <div
                  className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-brass-500/20 blur-2xl transition-all duration-500 group-hover:bg-volt-500/25"
                  aria-hidden
                />
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-brass-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {icons[c.icon]}
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                  <p className="mt-1 text-xs text-paper/55">{c.blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brass-300 opacity-0 transition-opacity group-hover:opacity-100">
                    Browse
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
