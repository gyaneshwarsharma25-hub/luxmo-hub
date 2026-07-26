import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Luxmo Hub — Hybrid Solar Inverters, Panels & Batteries",
    short_name: "Luxmo Hub",
    description: "Quality Products, Trusted by You.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0B0A",
    theme_color: "#DE8A17",
    icons: [
      { src: "/images/logo.png", sizes: "512x512", type: "image/png" },
      { src: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
