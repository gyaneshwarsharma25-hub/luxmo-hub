export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readMins: number;
  category: string;
  cover: string;
  content: string[];
};

export const posts: Post[] = [
  {
    slug: "how-to-size-a-hybrid-inverter",
    title: "How to size a hybrid solar inverter for your home",
    excerpt:
      "A practical, no-jargon method for matching inverter capacity to your actual appliance load — so you don't overpay or come up short.",
    date: "2026-06-02",
    readMins: 6,
    category: "Buying Guides",
    cover: "/images/product-he200.png",
    content: [
      "Most oversizing and undersizing mistakes come from one thing: guessing load instead of listing it. Start by writing down every appliance you want on backup, its running wattage, and roughly how many hours a day it runs.",
      "Add the running wattages together for a rough continuous load figure, then check the highest single starting surge in your list — motors and compressors spike well above their running wattage for a second or two, and your inverter needs headroom for that moment.",
      "For a typical 2–3BHK home with fans, lights, a refrigerator, TV and occasional AC use, the 5.5kW HE200 covers the load comfortably. Homes running multiple ACs, borewell motors or workshop equipment usually move up to the 6.2kW HE200.",
      "Battery sizing is a separate question from inverter sizing — it decides how many hours you can run once the sun goes down. Send us your appliance list on WhatsApp and we'll size both in a few minutes.",
    ],
  },
  {
    slug: "hybrid-vs-on-grid-vs-off-grid",
    title: "Hybrid vs on-grid vs off-grid: which solar setup fits India?",
    excerpt:
      "The three architectures explained in plain terms, with the trade-offs that actually matter for Indian grid conditions.",
    date: "2026-05-18",
    readMins: 5,
    category: "Solar Basics",
    cover: "/images/product-he200.png",
    content: [
      "On-grid systems are the cheapest per kW but offer zero backup during a power cut — by design, they shut off with the grid for safety. That's a hard no for most Indian households that deal with regular outages.",
      "Off-grid systems run entirely on solar and battery with no grid connection at all. They make sense for remote sites with no reliable grid access, but for most homes they mean paying for battery capacity you didn't need to.",
      "Hybrid systems, like the HE200 series, combine both: solar and battery carry the load when available, and the grid tops up automatically when they can't. For the typical Indian home, this is the setup that actually matches how power actually behaves here.",
    ],
  },
  {
    slug: "solar-subsidy-and-emi-explained",
    title: "Solar subsidy and EMI options in India, explained",
    excerpt:
      "What subsidy schemes typically cover, how EMI financing works for solar, and the questions to ask before you sign anything.",
    date: "2026-04-27",
    readMins: 4,
    category: "Finance",
    cover: "/images/product-he200.png",
    content: [
      "Central and state subsidy schemes for rooftop solar change periodically, so the first step is always confirming current eligibility and rates for your state before you budget around them.",
      "EMI financing works separately from subsidy — a lender covers the upfront cost and you repay in fixed monthly instalments, often with no-cost EMI options on shorter tenures.",
      "Before signing any financing plan, confirm three things in writing: total repayment amount, any processing fee, and what happens if you want to close the loan early. We walk every customer through this before the order is placed, not after.",
    ],
  },
];
