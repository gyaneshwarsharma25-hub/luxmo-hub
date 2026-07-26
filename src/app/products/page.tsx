import type { Metadata } from "next";
import { Suspense } from "react";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { ProductsExplorer } from "@/components/products/ProductsExplorer";

export const metadata: Metadata = {
  title: "Shop Hybrid Solar Inverters, Panels & Batteries",
  description:
    "Browse Luxmo Hub's HE200 series hybrid solar inverters, mono PERC solar panels, LiFePO4 batteries and accessories — all backed by warranty and pan-India delivery.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <section className="section-y">
      <Container>
        <Eyebrow>Catalogue</Eyebrow>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Shop all products</h1>
        <p className="mt-3 max-w-xl text-ink/60 dark:text-paper/60">
          Hybrid inverters, panels, batteries and accessories — every listing backed by our warranty
          and installation network.
        </p>

        <div className="mt-10">
          <Suspense fallback={null}>
            <ProductsExplorer />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
