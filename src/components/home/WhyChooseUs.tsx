import { Container, SectionHeading } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const reasons = [
  {
    title: "100% genuine hardware",
    body: "Every HE200 series unit ships with authenticity markers and a traceable serial — no grey-market imports.",
    icon: "shield",
  },
  {
    title: `${site.warrantyYears}-year product warranty`,
    body: "Backed by our own service network, not a third-party call centre. Claims are resolved by people who built the product.",
    icon: "badge",
  },
  {
    title: "Dual MPPT, wide PV range",
    body: "Engineered to pull maximum yield from your panels across cloudy mornings and peak afternoon sun alike.",
    icon: "sun",
  },
  {
    title: "Wi-Fi monitoring, built in",
    body: "Track generation, battery state and load from your phone — see exactly what your system is doing, all day.",
    icon: "wifi",
  },
  {
    title: "Installed by our own technicians",
    body: "From site survey to commissioning, one team handles the whole job — and stays reachable after they leave.",
    icon: "tools",
  },
  {
    title: "Support that answers",
    body: "A WhatsApp line and phone number that go to a real person, with a service network that spans India.",
    icon: "support",
  },
];

const icons: Record<string, React.ReactNode> = {
  shield: (
    <path d="M12 2.5 4 6v6c0 5 3.4 8.9 8 10 4.6-1.1 8-5 8-10V6l-8-3.5Z" />
  ),
  badge: <path d="M12 2v6M12 2l3.5 3.5M12 2 8.5 5.5M6 14a6 6 0 1 1 12 0 6 6 0 0 1-12 0Zm2.5 6L8 22l4-2 4 2-.5-2" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.4M12 19v2.5M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.5 12h2.4M19 12h2.5M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7" /></>,
  wifi: <><path d="M4 9.5a12 12 0 0 1 16 0" /><path d="M7 13a7.5 7.5 0 0 1 10 0" /><path d="M10 16.5a3 3 0 0 1 4 0" /><circle cx="12" cy="20" r="0.7" fill="currentColor" /></>,
  tools: <path d="M14.7 6.3a3.5 3.5 0 0 0-4.9 4.2L3 17.3 5.7 20l6.8-6.8a3.5 3.5 0 0 0 4.2-4.9l-2.3 2.3-2-.7-.7-2 2.3-2.3Z" />,
  support: <><path d="M4 12a8 8 0 1 1 16 0v4a2 2 0 0 1-2 2h-1v-6h3" /><path d="M4 16v-4h3v6H6a2 2 0 0 1-2-2Z" /></>,
};

export function WhyChooseUs() {
  return (
    <section className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Why Luxmo Hub"
          title="Built for how Indian homes actually use power"
          subtitle="Not a rebadged import — a system designed around real grid conditions, real roofs, and real support expectations."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 60}>
              <div className="group h-full rounded-xl2 border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brass-300 hover:shadow-brass dark:border-paper/10 dark:bg-white/[0.03]">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-volt-50 text-volt-600 transition-colors group-hover:bg-brass-50 group-hover:text-brass-600 dark:bg-volt-500/10 dark:text-volt-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {icons[r.icon]}
                  </svg>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60 dark:text-paper/60">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
