import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery — Products & Installations",
  description:
    "Browse photos of Luxmo Hub hybrid solar inverters, panel installations and completed residential and commercial projects across India.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <section className="section-y">
      <Container>
        <Eyebrow>Gallery</Eyebrow>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Products in the field
        </h1>
        <p className="mt-3 max-w-xl text-ink/60 dark:text-paper/60">
          A look at our hardware and real installations across homes, shops and farmhouses.
        </p>

        <div className="mt-10">
          <GalleryGrid />
        </div>
      </Container>
    </section>
  );
}
