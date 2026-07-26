export type GalleryImage = {
  src: string;
  alt: string;
  category: "Products" | "Installations" | "Team";
};

export const galleryImages: GalleryImage[] = [
  { src: "/images/product-he200.png", alt: "HE200 series hybrid solar inverter, front panel detail", category: "Products" },
  { src: "/images/flyer-offer.png", alt: "5.5kW and 6.2kW hybrid inverter comparison", category: "Products" },
  { src: "/images/flyer-solutions.png", alt: "Luxmo Hub smart solar solutions, dual inverter units", category: "Products" },
  { src: "/images/product-he200.png", alt: "HE200 inverter wall-mounted with DCDB and ACDB boxes", category: "Installations" },
  { src: "/images/flyer-solutions.png", alt: "Rooftop solar panel array on residential home", category: "Installations" },
  { src: "/images/flyer-offer.png", alt: "Hybrid inverter installed with Wi-Fi dongle accessory", category: "Installations" },
  { src: "/images/product-he200.png", alt: "Close-up of HE200 series display showing PV and load readout", category: "Products" },
  { src: "/images/flyer-solutions.png", alt: "Luxmo Hub inverter suited for home, shop and farmhouse use", category: "Installations" },
  { src: "/images/logo.png", alt: "Luxmo Hub brand mark", category: "Team" },
];
