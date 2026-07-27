import type { Metadata } from "next";
import { Container, SectionHeading, Eyebrow, Button } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { InstallationServices } from "@/components/home/InstallationServices";
import { FinanceEMI } from "@/components/home/FinanceEMI";

export const metadata: Metadata = {
  title: "Services — Installation, AMC & Solar Consultation",
  description:
    "End-to-end solar services from Luxmo Hub: site survey, system design, professional installation, annual maintenance and EMI financing across India.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    title: "Free Site Survey",
    body: "A technician visits your site (or reviews photos/videos for remote areas) to assess roof orientation, shading, existing wiring and load.",
    icon: "survey",
  },
  {
    title: "System Design & Sizing",
    body: "We match inverter capacity, panel count and battery storage to your actual usage, not a one-size-fits-all package.",
    icon: "design",
  },
  {
    title: "Installation & Commissioning",
    body: "Mounting, DC/AC wiring, earthing and safety protection, installed to code by our own trained technicians.",
    icon: "install",
  },
  {
    title: "Annual Maintenance (AMC)",
    body: "Scheduled panel cleaning, connection checks and performance audits to keep your system running at rated output.",
    icon: "amc",
  },
  {
    title: "Remote Monitoring Setup",
    body: "We configure the Wi-Fi dongle and app so you can track generation, battery and load from anywhere.",
    icon: "monitor",
  },
  {
    title: "Warranty & Repairs",
    body: "In-warranty claims and out-of-warranty repairs handled by the same service network that installed your system.",
    icon: "warranty",
  },
];

const icons: Record<string, React.ReactNode> = {
  survey: <><path d="M9 3v18M15 3v18" /><rect x="3" y="3" width="18" height="18" rx="2" /></>,
  design: <><path d="M4 20 20 4M9 4H4v5M15 20h5v-5" /></>,
  install: <path d="M14.7 6.3a3.5 3.5 0 0 0-4.9 4.2L3 17.3 5.7 20l6.8-6.8a3.5 3.5 0 0 0 4.2-4.9l-2.3 2.3-2-.7-.7-2 2.3-2.3Z" />,
  amc: <><circle cx="12" cy="12" r="8.5" /><path d="M12 8v4l2.7 2.7" /></>,
  monitor: <><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20h8M12 16v4" /></>,
  warranty: <path d="M12 2 4 6v6c0 5 3.4 8.9 8 10 4.6-1.1 8-5 8-10V6l-8-4Zm-1.5 12.5L7 11l1.4-1.4 2.1 2.1L15.6 7l1.4 1.4-6.5 6.1Z" />,
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-paper section-y">
        <div className="absolute inset-0 bg-grid-fade" />
        <Container className="relative">
          <Reveal>
            <Eyebrow>Services</Eyebrow>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl text-balance">
              Everything between a rooftop and a running system
            </h1>
            <p className="mt-5 max-w-lg text-paper/65">
              We don&apos;t just sell equipment... just sell equipment — we design, install and maintain the system it becomes.
            </p>
            <Button href="/contact#quote" variant="primary" className="mt-8">
              Book a Free Site Survey
            </Button>
          </Reveal>
        </Container>
      </section>

      <section className="section-y">
        <Container>
          <SectionHeading eyebrow="What we do" title="Full-service solar, start to finish" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div className="h-full rounded-xl2 border border-ink/10 bg-white p-6 dark:border-paper/10 dark:bg-white/[0.03]">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-volt-50 text-volt-600 dark:bg-volt-500/10 dark:text-volt-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      {icons[s.icon]}
                    </svg>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60 dark:text-paper/60">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <InstallationServices />
      <FinanceEMI />
    </>
  );
}
