export const site = {
  name: "Luxmo Hub",
  legalName: "Luxmo Hub",
  tagline: "Quality Products, Trusted by You",
  url: "https://www.luxmohub.com",
  description:
    "Luxmo Hub designs and supplies hybrid solar inverters, solar panels, batteries and accessories for homes, shops and small businesses across India — backed by a 2-year warranty and pan-India installation support.",
  phone: "+917565012418",
  phoneDisplay: "+91 75650 12418",
  whatsapp: ["+917565012418", "+918299260182"],
  whatsappDisplay: ["+91 75650 12418", "+91 82992 60182"],
  email: "luxmohub@gmail.com",
  address: {
    line1: "H.N. 147, Kotwa",
    line2: "Post Mathura Chhapar",
    city: "Deoria",
    state: "Uttar Pradesh",
    pincode: "274405",
    country: "India",
  },
  mapEmbedQuery: "Kotwa, Post Mathura Chhapar, Deoria, Uttar Pradesh 274405",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Kotwa+Mathura+Chhapar+Deoria+Uttar+Pradesh+274405",
  social: {
    facebook: "https://facebook.com/luxmohub",
    instagram: "https://instagram.com/luxmohub",
    youtube: "https://youtube.com/@luxmohub",
    linkedin: "https://linkedin.com/company/luxmohub",
  },
  marketplaces: {
    amazon: "https://amazon.in",
    flipkart: "https://flipkart.com",
    meesho: "https://meesho.com",
    jiomart: "https://jiomart.com",
  },
  founded: "2019",
  warrantyYears: 2,
} as const;

export function waLink(number: string, message: string) {
  const digits = number.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
