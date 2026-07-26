export type Product = {
  slug: string;
  name: string;
  category: "Inverters" | "Solar Panels" | "Batteries" | "Accessories";
  series?: string;
  tagline: string;
  price: number;
  mrp?: number;
  image: string;
  badges: string[];
  specs: { label: string; value: string }[];
  description: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "he200-5-5kw-hybrid-inverter",
    name: "5.5kW Hybrid Solar Inverter",
    category: "Inverters",
    series: "HE200 Series",
    tagline: "24V MPPT · Pure Sine Wave · Wi-Fi Ready",
    price: 59999,
    mrp: 70000,
    image: "/images/product-he200.png",
    badges: ["Best Seller", "2 Year Warranty"],
    specs: [
      { label: "Capacity", value: "5.5 kW" },
      { label: "Battery voltage", value: "24V" },
      { label: "MPPT input", value: "Dual MPPT, wide PV range" },
      { label: "Output waveform", value: "Pure sine wave" },
      { label: "Monitoring", value: "Built-in Wi-Fi (optional dongle)" },
      { label: "Protection", value: "Overload, short-circuit, overvoltage" },
    ],
    description:
      "A dual-MPPT hybrid inverter built for Indian homes that want to cut grid dependence without cutting corners. Runs solar, battery and grid together, and switches intelligently to keep essential loads alive.",
    featured: true,
  },
  {
    slug: "he200-6-2kw-hybrid-inverter",
    name: "6.2kW Hybrid Solar Inverter",
    category: "Inverters",
    series: "HE200 Series",
    tagline: "48V MPPT · Pure Sine Wave · Wi-Fi Ready",
    price: 65999,
    mrp: 77000,
    image: "/images/product-he200.png",
    badges: ["High Capacity", "2 Year Warranty"],
    specs: [
      { label: "Capacity", value: "6.2 kW" },
      { label: "Battery voltage", value: "48V" },
      { label: "MPPT input", value: "Dual MPPT, wide PV range" },
      { label: "Output waveform", value: "Pure sine wave" },
      { label: "Monitoring", value: "Built-in Wi-Fi (optional dongle)" },
      { label: "Protection", value: "Overload, short-circuit, overvoltage" },
    ],
    description:
      "The higher-capacity HE200 for larger homes, farmhouses and small offices — same dual-MPPT platform, more headroom for AC, motors and heavier daily loads.",
    featured: true,
  },
  {
    slug: "luxmo-mono-perc-540w-panel",
    name: "Mono PERC Solar Panel 540W",
    category: "Solar Panels",
    tagline: "High-efficiency monocrystalline module",
    price: 14999,
    mrp: 17500,
    image: "/images/product-he200.png",
    badges: ["25 Year Performance Warranty"],
    specs: [
      { label: "Wattage", value: "540 Wp" },
      { label: "Cell type", value: "Mono PERC half-cut" },
      { label: "Efficiency", value: "Up to 21.2%" },
      { label: "Frame", value: "Anodised aluminium" },
    ],
    description:
      "Half-cut mono PERC cells for higher yield in less roof space, with a tempered glass front and anti-PID coating for long-term outdoor performance.",
    featured: true,
  },
  {
    slug: "luxmo-lifepo4-100ah-battery",
    name: "LiFePO4 Battery 51.2V 100Ah",
    category: "Batteries",
    tagline: "Lithium iron phosphate, built-in BMS",
    price: 42999,
    mrp: 49999,
    image: "/images/product-he200.png",
    badges: ["6000+ Cycles"],
    specs: [
      { label: "Chemistry", value: "LiFePO4" },
      { label: "Voltage", value: "51.2V" },
      { label: "Capacity", value: "100Ah / 5.12kWh" },
      { label: "Cycle life", value: "6000+ cycles at 80% DoD" },
    ],
    description:
      "A stackable lithium battery designed to pair directly with the HE200 series — faster charge acceptance and a far longer service life than tubular lead-acid.",
    featured: true,
  },
  {
    slug: "luxmo-wifi-monitoring-dongle",
    name: "Wi-Fi Monitoring Dongle",
    category: "Accessories",
    tagline: "Original · Fast Quality",
    price: 2499,
    mrp: 9000,
    image: "/images/product-he200.png",
    badges: ["Free with Inverter Offer"],
    specs: [
      { label: "Connectivity", value: "2.4GHz Wi-Fi" },
      { label: "Compatibility", value: "HE200 Series inverters" },
      { label: "App", value: "Remote monitoring & alerts" },
    ],
    description:
      "Plug it into any HE200 series inverter to monitor solar generation, battery state and load from your phone, anywhere.",
  },
  {
    slug: "luxmo-solar-cable-4mm",
    name: "Solar DC Cable (4 sq mm)",
    category: "Accessories",
    tagline: "UV-resistant, per metre",
    price: 39,
    image: "/images/product-he200.png",
    badges: ["TUV Grade"],
    specs: [
      { label: "Cross-section", value: "4 sq mm" },
      { label: "Rating", value: "1.5kV DC" },
      { label: "Jacket", value: "UV & weather resistant" },
    ],
    description:
      "Double-insulated DC cable rated for direct outdoor exposure, sized for panel strings up to typical residential array currents.",
  },
];

export const categories = [
  {
    name: "Hybrid Inverters",
    slug: "Inverters",
    icon: "inverter",
    blurb: "Solar + battery + grid, working together",
  },
  {
    name: "Solar Panels",
    slug: "Solar Panels",
    icon: "panel",
    blurb: "Mono PERC modules for every roof",
  },
  {
    name: "Solar Batteries",
    slug: "Batteries",
    icon: "battery",
    blurb: "Lithium & tubular storage options",
  },
  {
    name: "Accessories",
    slug: "Accessories",
    icon: "accessory",
    blurb: "Cables, mounts, monitoring & more",
  },
] as const;

export function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
