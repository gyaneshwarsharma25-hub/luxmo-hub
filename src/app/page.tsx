import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { ProductCategories } from "@/components/home/ProductCategories";
import { FinanceEMI } from "@/components/home/FinanceEMI";
import { InstallationServices } from "@/components/home/InstallationServices";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQSection } from "@/components/home/FAQSection";
import { QuoteSection } from "@/components/home/QuoteSection";
import { ContactSection } from "@/components/home/ContactSection";
import { MapSection } from "@/components/home/MapSection";

export const metadata: Metadata = {
  title: "Hybrid Solar Inverters, Panels & Batteries in India",
  description:
    "Luxmo Hub hybrid solar inverters (5.5kW & 6.2kW HE200 series), solar panels and batteries with 2-year warranty, pan-India delivery and professional installation. Get a free quote today.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Luxmo Hub | Hybrid Solar Inverters, Panels & Batteries in India",
    description:
      "Smart hybrid solar inverters, panels and batteries for Indian homes and businesses. 2-year warranty, EMI available, pan-India installation.",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <FeaturedProducts />
      <ProductCategories />
      <FinanceEMI />
      <InstallationServices />
      <Testimonials />
      <FAQSection />
      <QuoteSection />
      <ContactSection />
      <MapSection />
    </>
  );
}
