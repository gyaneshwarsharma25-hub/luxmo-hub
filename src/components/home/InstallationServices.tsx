import { Container, SectionHeading } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    step: "Site Survey",
    body: "We assess your roof, load and existing wiring, and confirm the right system size — free of cost.",
  },
  {
    step: "Design & Quote",
    body: "A written quote covering equipment, mounting, wiring and labour, with no hidden line items.",
  },
  {
    step: "Installation",
    body: "Our own technicians mount, wire and commission the system, following DCDB/ACDB safety standards.",
  },
  {
    step: "Handover & Support",
    body: "A walkthrough of the monitoring app, plus ongoing service backed by the 2-year warranty.",
  },
];

export function InstallationServices() {
  return (
    <section className="section-y bg-paper-dim dark:bg-white/[0.02]">
      <Container>
        <SectionHeading
          eyebrow="Installation"
          title="From survey to switch-on, handled by one team"
          subtitle="No subcontractors juggling the job between them — the people who quote it are the people who install it."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 80} className="relative">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-4xl font-light text-brass-400/70">{`0${i + 1}`}</span>
                <h3 className="font-display text-base font-semibold">{s.step}</h3>
                <p className="text-sm leading-relaxed text-ink/60 dark:text-paper/60">{s.body}</p>
              </div>
              {i < steps.length - 1 && (
                <span className="absolute right-[-1rem] top-5 hidden h-px w-8 bg-gradient-to-r from-brass-400/60 to-transparent lg:block" />
              )}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
