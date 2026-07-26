import { Container, Button } from "@/components/ui/Primitives";

export default function NotFound() {
  return (
    <section className="section-y">
      <Container className="flex flex-col items-center gap-5 py-24 text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-brass-500">404</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">This page went off-grid</h1>
        <p className="max-w-sm text-ink/60 dark:text-paper/60">
          The page you're looking for doesn't exist, or has moved. Let's get you back on track.
        </p>
        <div className="mt-2 flex gap-3">
          <Button href="/">Back Home</Button>
          <Button href="/products" variant="ghost">Browse Products</Button>
        </div>
      </Container>
    </section>
  );
}
