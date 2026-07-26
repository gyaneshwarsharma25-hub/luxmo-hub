export type Testimonial = {
  name: string;
  location: string;
  rating: number;
  quote: string;
  product: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Rakesh Yadav",
    location: "Deoria, UP",
    rating: 5,
    quote:
      "Our electricity bill dropped by more than half in the first month itself. The installation team was neat and explained every connection before they left.",
    product: "5.5kW Hybrid Inverter",
  },
  {
    name: "Sunita Devi",
    location: "Gorakhpur, UP",
    rating: 5,
    quote:
      "Power backup for the whole house during cuts, not just a few lights. The Wi-Fi app makes it easy to see how much the panels generated each day.",
    product: "6.2kW Hybrid Inverter",
  },
  {
    name: "Mohammad Irfan",
    location: "Varanasi, UP",
    rating: 5,
    quote:
      "Bought this for my shop. Two years in and zero issues — their support team picked up the phone within a minute when I had a question about the display.",
    product: "5.5kW Hybrid Inverter + Panels",
  },
  {
    name: "Priya Singh",
    location: "Patna, Bihar",
    rating: 4,
    quote:
      "Good value against the bigger brands, and the EMI option meant we didn't have to wait another season to get solar on the farmhouse roof.",
    product: "6.2kW Hybrid Inverter",
  },
];
