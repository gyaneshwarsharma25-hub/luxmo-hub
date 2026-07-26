import { Container, SectionHeading } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site, waLink } from "@/data/site";

const cards = [
  {
    title: "Call Us",
    value: site.phoneDisplay,
    href: `tel:${site.phone}`,
    icon: "phone",
  },
  {
    title: "WhatsApp",
    value: site.whatsappDisplay[0],
    href: waLink(site.whatsapp[0], "Hi Luxmo Hub, I have a question."),
    icon: "whatsapp",
  },
  {
    title: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: "mail",
  },
  {
    title: "Visit Us",
    value: `${site.address.city}, ${site.address.state}`,
    href: site.mapsLink,
    icon: "pin",
  },
];

export function ContactSection() {
  return (
    <section className="section-y bg-paper-dim dark:bg-white/[0.02]">
      <Container>
        <SectionHeading eyebrow="Get in Touch" title="Talk to a real person, not a bot" align="center" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 70}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col items-center gap-3 rounded-xl2 border border-ink/10 bg-white p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brass-300 hover:shadow-brass dark:border-paper/10 dark:bg-white/[0.03]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-brass-300 transition group-hover:bg-brass-500 group-hover:text-ink dark:bg-white/10">
                  <ContactIcon name={c.icon} />
                </span>
                <p className="text-xs font-mono uppercase tracking-widest text-ink/45 dark:text-paper/45">
                  {c.title}
                </p>
                <p className="text-sm font-medium">{c.value}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ContactIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    phone: <path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.15.37 2.36.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2Z" />,
    whatsapp: <path d="M12.04 2c-5.5 0-10 4.5-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.28A10 10 0 0 0 12.04 22c5.5 0 10-4.5 10-10s-4.5-10-10-10Z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6 8.5 6.5L20.5 6" /></>,
    pin: <><path d="M12 22s7-7.4 7-12.5A7 7 0 0 0 5 9.5C5 14.6 12 22 12 22Z" /><circle cx="12" cy="9.5" r="2.3" /></>,
  };
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
