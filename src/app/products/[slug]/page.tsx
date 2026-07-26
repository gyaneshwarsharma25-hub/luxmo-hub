import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Button } from "@/components/ui/Primitives";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { products, formatINR } from "@/data/products";
import { site, waLink } from "@/data/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.tagline}. ${product.description}`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | Luxmo Hub`,
      description: product.tagline,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${site.url}${product.image}`,
    brand: { "@type": "Brand", name: "Luxmo Hub" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${site.url}/products/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <section className="section-y">
        <Container>
          <nav className="mb-8 flex items-center gap-2 text-xs text-ink/50 dark:text-paper/50">
            <Link href="/products" className="hover:text-brass-600">Products</Link>
            <span>/</span>
            <span>{product.category}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-xl2 border border-ink/10 bg-paper-dim dark:border-paper/10 dark:bg-ink/40">
              <Image src={product.image} alt={product.name} fill sizes="(max-width: 1024px) 90vw, 480px" className="object-contain p-10" priority />
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5">
                {product.badges.map((b) => (
                  <span key={b} className="rounded-full bg-brass-50 px-3 py-1 text-[11px] font-medium text-brass-700 dark:bg-brass-500/10 dark:text-brass-300">
                    {b}
                  </span>
                ))}
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-brass-600 dark:text-brass-300">
                {product.series ?? product.category}
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{product.name}</h1>
              <p className="mt-2 text-ink/60 dark:text-paper/60">{product.tagline}</p>

              <div className="mt-6 flex items-end gap-3">
                <p className="font-mono text-3xl font-semibold">{formatINR(product.price)}</p>
                {product.mrp && (
                  <p className="font-mono text-base text-ink/40 line-through dark:text-paper/40">{formatINR(product.mrp)}</p>
                )}
              </div>

              <p className="mt-6 leading-relaxed text-ink/70 dark:text-paper/70">{product.description}</p>

              <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 rounded-xl2 border border-ink/10 p-5 sm:grid-cols-2 dark:border-paper/10">
                {product.specs.map((s) => (
                  <div key={s.label} className="flex justify-between gap-4 border-b border-ink/5 pb-2 text-sm last:border-0 dark:border-paper/5">
                    <dt className="text-ink/50 dark:text-paper/50">{s.label}</dt>
                    <dd className="text-right font-medium">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact#quote" variant="primary">Request a Quote</Button>
                <a
                  href={waLink(site.whatsapp[0], `Hi, I'm interested in the ${product.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition hover:border-volt-400 hover:text-volt-600 dark:border-paper/20 dark:text-paper"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <div className="rounded-xl2 border border-ink/10 p-6 dark:border-paper/10">
              <h2 className="font-display text-lg font-semibold">Product Enquiry</h2>
              <p className="mt-1 text-sm text-ink/55 dark:text-paper/55">
                Have a question before you buy? Send it here and we'll reply directly.
              </p>
              <div className="mt-5">
                <InquiryForm productName={product.name} />
              </div>
            </div>

            {related.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-semibold">You may also consider</h2>
                <div className="mt-5 space-y-4">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/products/${r.slug}`}
                      className="flex items-center gap-4 rounded-xl border border-ink/10 p-3 transition hover:border-brass-300 dark:border-paper/10"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-paper-dim dark:bg-ink/40">
                        <Image src={r.image} alt={r.name} fill className="object-contain p-2" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{r.name}</p>
                        <p className="font-mono text-xs text-ink/50 dark:text-paper/50">{formatINR(r.price)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
