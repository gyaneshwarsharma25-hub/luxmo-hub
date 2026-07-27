import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { ContactSection } from "@/components/home/ContactSection";
import { MapSection } from "@/components/home/MapSection";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Luxmo Hub for a free solar quote, product enquiry or installation support. Call, WhatsApp or email us — H.N. 147, Kotwa, Deoria, Uttar Pradesh.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-paper py-16 sm:py-20">
        <div className="absolute inset-0 bg-grid-fade" />
        <Container className="relative">
          <Reveal>
            <Eyebrow>Contact Us</Eyebrow>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl text-balance">
              Let&apos;s size your solar system
            </h1>
            <p className="mt-4 max-w-md text-paper/65">
              Fill in the form below, or reach us directly — we typically reply within a few hours.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-y" id="quote">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold">Business Details</h2>
            <div className="mt-6 space-y-5 text-sm">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-brass-600 dark:text-brass-300">Address</p>
                <p className="mt-1 text-ink/70 dark:text-paper/70">
                  {site.address.line1}, {site.address.line2}
                  <br />
                  {site.address.city}, {site.address.state} - {site.address.pincode}
                  <br />
                  {site.address.country}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-brass-600 dark:text-brass-300">Phone</p>
                <a href={`tel:${site.phone}`} className="mt-1 block text-ink/70 hover:text-brass-600 dark:text-paper/70">
                  {site.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-brass-600 dark:text-brass-300">WhatsApp</p>
                {site.whatsappDisplay.map((w) => (
                  <p key={w} className="mt-1 text-ink/70 dark:text-paper/70">{w}</p>
                ))}
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-brass-600 dark:text-brass-300">Email</p>
                <a href={`mailto:${site.email}`} className="mt-1 block text-ink/70 hover:text-brass-600 dark:text-paper/70">
                  {site.email}
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-brass-600 dark:text-brass-300">Business Hours</p>
                <p className="mt-1 text-ink/70 dark:text-paper/70">Mon–Sat, 9:30 AM – 7:00 PM IST</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-xl2 border border-ink/10 bg-white p-6 sm:p-8 dark:border-paper/10 dark:bg-white/[0.03]">
              <h2 className="font-display text-xl font-semibold">Request a Free Quote</h2>
              <p className="mt-1.5 text-sm text-ink/55 dark:text-paper/55">
                Tell us about your site — we'll get back within 24 hours.
              </p>
              <div className="mt-6">
                <QuoteRequestForm />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <ContactSection />
      <MapSection />
    </>
  );
}
