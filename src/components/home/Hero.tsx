import Image from "next/image";
import { Button, Container } from "@/components/ui/Primitives";
import { site } from "@/data/site";

const stats = [
  { label: "Years warranty", value: "2" },
  { label: "Bill saved on avg.", value: "70–90%" },
  { label: "Installs across India", value: "3,000+" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 bg-grid-fade" />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <Container className="relative grid gap-14 pt-16 pb-20 sm:pt-20 sm:pb-28 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="max-w-xl animate-rise-in">
          <span className="inline-flex items-center gap-2 rounded-full border border-brass-400/40 bg-brass-400/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-brass-300">
            HE200 Series · Now shipping pan-India
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem] text-balance">
            Smart inverter.
            <br />
            <span className="text-brass-400">Smart</span>{" "}
            <span className="text-volt-400">savings.</span>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-paper/65 sm:text-lg text-balance">
            Hybrid solar inverters, panels and batteries engineered for Indian homes and
            businesses — solar, battery and grid working as one system, watched over by
            your phone.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact#quote" variant="primary">
              Request a Free Quote
            </Button>
            <Button href="/products" variant="outline-light">
              Explore Products
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-2xl font-medium text-brass-300 sm:text-3xl">{s.value}</dt>
                <dd className="mt-1 text-xs text-paper/50 leading-snug">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-rise-in [animation-delay:150ms]">
          <FlowVisual />
        </div>
      </Container>

      <div className="relative border-t border-white/10 bg-white/[0.03] py-3">
        <div className="flex gap-10 overflow-hidden">
          <div className="flex shrink-0 animate-marquee gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.25em] text-paper/40">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="flex gap-10">
                <span>2 Year Warranty</span>
                <span>Pure Sine Wave</span>
                <span>Dual MPPT</span>
                <span>Wi-Fi Monitoring</span>
                <span>Easy EMI</span>
                <span>Pan-India Delivery</span>
                <span>WhatsApp {site.whatsappDisplay[0]}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowVisual() {
  return (
    <div className="relative rounded-xl2 border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur">
      <svg viewBox="0 0 320 120" className="absolute inset-x-6 top-6 h-24 w-[calc(100%-3rem)]" fill="none">
        <path
          d="M20 90 C 70 90, 70 30, 120 30 S 200 90, 250 90 S 300 30, 300 30"
          stroke="url(#flow-gradient)"
          strokeWidth="2"
          strokeDasharray="6 10"
          className="animate-flow-dash"
        />
        <defs>
          <linearGradient id="flow-gradient" x1="0" y1="0" x2="320" y2="0">
            <stop offset="0%" stopColor="#DE8A17" />
            <stop offset="50%" stopColor="#1F8A4C" />
            <stop offset="100%" stopColor="#DE8A17" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-paper/50">
        <FlowNode label="Solar" />
        <FlowNode label="Inverter" active />
        <FlowNode label="Home" />
      </div>

      <div className="relative mt-6 aspect-square overflow-hidden rounded-xl bg-gradient-to-b from-white/[0.06] to-transparent">
        <Image
          src="/images/product-he200.png"
          alt="Luxmo Hub HE200 series hybrid solar inverter"
          fill
          sizes="(max-width: 640px) 90vw, 380px"
          className="object-contain p-4"
          priority
        />
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-ink/60 px-4 py-3 font-mono">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-volt-400">PV Yield</p>
          <p className="text-lg text-paper">5.99 <span className="text-xs text-paper/40">kWh</span></p>
        </div>
        <div className="h-8 w-px bg-white/10" />
        <div>
          <p className="text-[10px] uppercase tracking-widest text-brass-300">Battery</p>
          <p className="text-lg text-paper">92<span className="text-xs text-paper/40">%</span></p>
        </div>
        <div className="h-8 w-px bg-white/10" />
        <div>
          <p className="text-[10px] uppercase tracking-widest text-paper/50">Load</p>
          <p className="text-lg text-paper">1.4<span className="text-xs text-paper/40">kW</span></p>
        </div>
      </div>
    </div>
  );
}

function FlowNode({ label, active }: { label: string; active?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span
        className={`h-2 w-2 rounded-full ${
          active ? "bg-brass-400 animate-pulse-dot" : "bg-volt-400/80"
        }`}
      />
      {label}
    </div>
  );
}
