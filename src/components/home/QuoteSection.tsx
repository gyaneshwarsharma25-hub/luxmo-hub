import { Container, SectionHeading } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";

export function QuoteSection() {
  return (
    <section className="section-y" id="quote">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="Request a Quote"
            title="Tell us about your site, we'll size the system"
            subtitle="Free site assessment, a written quote within 24 hours, and no pressure to buy on the first call."
          />
          <ul className="mt-8 space-y-3 text-sm text-ink/65 dark:text-paper/65">
            {[
              "Free load assessment and system sizing",
              "Transparent pricing — no hidden installation costs",
              "EMI options shared alongside your quote",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="mt-0.5 shrink-0 text-volt-500">
                  <path d="m5 13 4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-xl2 border border-ink/10 bg-white p-6 sm:p-8 dark:border-paper/10 dark:bg-white/[0.03]">
            <QuoteRequestForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
