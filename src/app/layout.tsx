import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ThemeScript } from "@/components/layout/ThemeScript";
import { site } from "@/data/site";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Luxmo Hub | Hybrid Solar Inverters, Panels & Batteries in India",
    template: "%s | Luxmo Hub",
  },
  description: site.description,
  keywords: [
    "hybrid solar inverter",
    "solar inverter India",
    "solar panels",
    "solar battery",
    "HE200 series",
    "Luxmo Hub",
    "solar installation Uttar Pradesh",
    "off grid inverter",
  ],
  authors: [{ name: "Luxmo Hub" }],
  creator: "Luxmo Hub",
  icons: {
    icon: "/favicon.ico",
    apple: "/images/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: "Luxmo Hub",
    title: "Luxmo Hub | Hybrid Solar Inverters, Panels & Batteries in India",
    description: site.description,
    images: [{ url: "/images/flyer-solutions.png", width: 1200, height: 1500, alt: "Luxmo Hub Smart Solar Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxmo Hub | Hybrid Solar Inverters, Panels & Batteries in India",
    description: site.description,
    images: ["/images/flyer-solutions.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: {
    canonical: site.url,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    image: `${site.url}/images/logo.png`,
    "@id": site.url,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.pincode,
      addressCountry: "IN",
    },
    sameAs: Object.values(site.social),
    areaServed: "IN",
    description: site.description,
  };

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className={`${sora.variable} ${inter.variable} ${mono.variable}`}>
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:text-paper focus:px-4 focus:py-2"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}
