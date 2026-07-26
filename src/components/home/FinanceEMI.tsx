import { Container, Button } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { formatINR } from "@/data/products";

const plan = [
  { months: 6, label: "6 months", note: "No-cost EMI" },
  { months: 12, label: "12 months", note: "Low-cost EMI" },
  { months: 24, label: "24 months", note: "Extended tenure" },
];

export function FinanceEMI() {
  const principal = 65999;
  return (
    <section className="section-y">
      <Container className="grid gap-12 rounded-xl2 bg-ink px-6 py-12 text-paper sm:px-12 sm:py-16 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-volt-400/40 bg-volt-400/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-volt-300">
            Finance Available
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Go solar now, pay in easy EMIs
          </h2>
          <p className="mt-4 max-w-md text-paper/65">
            Spread the cost of your hybrid inverter and panel combo across monthly instalments,
            with no-cost EMI on select tenures — the electricity savings often cover most of the
            monthly payment on their own.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact#quote" variant="secondary">
              Check My EMI Eligibility
            </Button>
            <Button href="/services" variant="outline-light">
              See Financing Details
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-xl2 border border-white/10 bg-white/[0.04] p-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-paper/45">
              Example — 6.2kW HE200 Hybrid Inverter
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-brass-300">
              {formatINR(principal)}
            </p>
            <div className="mt-6 space-y-3">
              {plan.map((p) => {
                const monthly = Math.round(principal / p.months);
                return (
                  <div
                    key={p.months}
                    className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-medium">{p.label}</p>
                      <p className="text-xs text-paper/45">{p.note}</p>
                    </div>
                    <p className="font-mono text-sm font-semibold text-volt-300">
                      {formatINR(monthly)}<span className="text-paper/40">/mo</span>
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-paper/40">
              Indicative figures for illustration. Final EMI amount, tenure and eligibility are
              confirmed by our financing partner at the time of application.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
