import type { Metadata } from "next";
import Image from "next/image";
import { Container, SectionHeading, Eyebrow, Button } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Luxmo Hub is an Indian solar equipment company building hybrid inverters, panels and batteries for homes and businesses, with an in-house installation and service network.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Built for Indian grid conditions", body: "Every product is tested against real voltage fluctuation and outage patterns, not just lab conditions." },
  { title: "One team, start to finish", body: "The people who design, sell and install our systems work under one roof — nothing gets lost in handoffs." },
  { title: "Warranty that means something", body: "Claims go through our own service network, so a warranty promise is something we can actually keep." },
];

const timeline = [
  { year: site.founded, event: "Luxmo Hub founded in Uttar Pradesh with a single hybrid inverter line." },
  { year: "2021", event: "Expanded into solar panels and lithium battery storage." },
  { year: "2023", event: "Launched pan-India delivery through major marketplaces." },
  { year: "2026", event: "HE200 series hybrid inverters launched with built-in Wi-Fi monitoring." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-paper section-y">
        <div className="absolute inset-0 bg-grid-fade" />
        <Container className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Eyebrow>About Luxmo Hub</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl text-balance">
              Quality products, trusted by you
            </h1>
            <p className="mt-5 max-w-lg text-paper/65 leading-relaxed">{site.description}</p>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 border border-white/10 bg-white/[0.03]">
              <Image src="/images/product-he200.png" alt="Luxmo Hub HE200 hybrid inverter" fill className="object-contain p-10" />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-y">
        <Container>
          <SectionHeading
            eyebrow="Our Approach"
            title="Three things every Luxmo Hub product shares"
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="h-full rounded-xl2 border border-ink/10 bg-white p-7 dark:border-paper/10 dark:bg-white/[0.03]">
                  <span className="font-mono text-3xl font-light text-brass-400">{`0${i + 1}`}</span>
                  <h3 className="mt-3 font-display text-base font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60 dark:text-paper/60">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y bg-paper-dim dark:bg-white/[0.02]">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Our Journey" title="How we got here" />
          <div className="mt-10 space-y-8 border-l border-ink/10 pl-8 dark:border-paper/10">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 80} className="relative">
                <span className="absolute -left-[2.35rem] top-1 h-3 w-3 rounded-full border-2 border-paper bg-brass-500 dark:border-ink" />
                <p className="font-mono text-sm text-brass-600 dark:text-brass-300">{t.year}</p>
                <p className="mt-1 text-sm text-ink/70 dark:text-paper/70">{t.event}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl text-balance max-w-xl">
            Want to see if solar makes sense for your roof?
          </h2>
          <Button href="/contact#quote">Request a Free Quote</Button>
        </Container>
      </section>
    </>
  );
}
