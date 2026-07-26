import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Primitives";
import { site } from "@/data/site";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/services", label: "Services" },
      { href: "/gallery", label: "Gallery" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
  {
    title: "Products",
    links: [
      { href: "/products?cat=Inverters", label: "Hybrid Inverters" },
      { href: "/products?cat=Solar+Panels", label: "Solar Panels" },
      { href: "/products?cat=Batteries", label: "Solar Batteries" },
      { href: "/products?cat=Accessories", label: "Accessories" },
    ],
  },
  {
    title: "Buy On",
    links: [
      { href: site.marketplaces.amazon, label: "Amazon" },
      { href: site.marketplaces.flipkart, label: "Flipkart" },
      { href: site.marketplaces.meesho, label: "Meesho" },
      { href: site.marketplaces.jiomart, label: "JioMart" },
    ],
  },
];

const socials = [
  { href: site.social.facebook, label: "Facebook", path: "M13 22v-8h3l.5-4H13V7.5C13 6.4 13.4 6 14.6 6H16V2.1C15.6 2 14.4 2 13 2 10.2 2 8 3.9 8 7.1V10H5v4h3v8h5Z" },
  { href: site.social.instagram, label: "Instagram", path: "M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6ZM12 2c-2.7 0-3.06.01-4.12.06-1.06.05-1.79.22-2.43.47-.66.26-1.22.6-1.77 1.15A4.9 4.9 0 0 0 2.53 5.45c-.25.64-.42 1.37-.47 2.43C2 8.94 2 9.3 2 12s.01 3.06.06 4.12c.05 1.06.22 1.79.47 2.43.26.66.6 1.22 1.15 1.77.55.55 1.11.9 1.77 1.15.64.25 1.37.42 2.43.47C8.94 22 9.3 22 12 22s3.06-.01 4.12-.06c1.06-.05 1.79-.22 2.43-.47a4.9 4.9 0 0 0 1.77-1.15 4.9 4.9 0 0 0 1.15-1.77c.25-.64.42-1.37.47-2.43.05-1.06.06-1.42.06-4.12s-.01-3.06-.06-4.12c-.05-1.06-.22-1.79-.47-2.43a4.9 4.9 0 0 0-1.15-1.77A4.9 4.9 0 0 0 18.55 2.53c-.64-.25-1.37-.42-2.43-.47C15.06 2.01 14.7 2 12 2Zm0 1.8c2.65 0 2.97.01 4.02.06.97.04 1.5.2 1.85.34.46.18.79.4 1.14.75.35.35.57.68.75 1.14.14.35.3.88.34 1.85.05 1.05.06 1.37.06 4.02s-.01 2.97-.06 4.02c-.04.97-.2 1.5-.34 1.85-.18.46-.4.79-.75 1.14-.35.35-.68.57-1.14.75-.35.14-.88.3-1.85.34-1.05.05-1.37.06-4.02.06s-2.97-.01-4.02-.06c-.97-.04-1.5-.2-1.85-.34a3.1 3.1 0 0 1-1.14-.75 3.1 3.1 0 0 1-.75-1.14c-.14-.35-.3-.88-.34-1.85C3.81 14.97 3.8 14.65 3.8 12s.01-2.97.06-4.02c.04-.97.2-1.5.34-1.85.18-.46.4-.79.75-1.14.35-.35.68-.57 1.14-.75.35-.14.88-.3 1.85-.34C9.03 3.81 9.35 3.8 12 3.8Zm5.9 1.65a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z" },
  { href: site.social.youtube, label: "YouTube", path: "M23 12s0-3.6-.46-5.3a3 3 0 0 0-2.1-2.1C18.7 4.1 12 4.1 12 4.1s-6.7 0-8.44.5a3 3 0 0 0-2.1 2.1C1 8.4 1 12 1 12s0 3.6.46 5.3a3 3 0 0 0 2.1 2.1c1.74.5 8.44.5 8.44.5s6.7 0 8.44-.5a3 3 0 0 0 2.1-2.1C23 15.6 23 12 23 12ZM9.7 15.5V8.5l6 3.5-6 3.5Z" },
  { href: site.social.linkedin, label: "LinkedIn", path: "M6.94 8.5H3.56V20.5h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.5 20.5h-3.37v-6.3c0-1.5-.03-3.44-2.1-3.44-2.1 0-2.42 1.64-2.42 3.33v6.4H9.24V8.5h3.24v1.64h.05c.45-.86 1.56-1.77 3.21-1.77 3.43 0 4.06 2.26 4.06 5.2v7Z" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <Container className="section-y">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/images/logo.png" alt="Luxmo Hub" width={44} height={44} className="rounded-full" />
              <span className="font-display font-semibold text-xl">
                LUX<span className="text-brass-400">M</span>O HUB
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/60">{site.description}</p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-paper/70 transition hover:border-brass-400 hover:text-brass-300"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-brass-300">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-paper/65 transition hover:text-paper"
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
          <div className="text-sm text-paper/65">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass-300 mb-2">Address</p>
            {site.address.line1}, {site.address.line2}
            <br />
            {site.address.city}, {site.address.state} - {site.address.pincode}, {site.address.country}
          </div>
          <div className="text-sm text-paper/65">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass-300 mb-2">Reach Us</p>
            <a href={`tel:${site.phone}`} className="block hover:text-paper">{site.phoneDisplay}</a>
            <a href={`mailto:${site.email}`} className="block hover:text-paper">{site.email}</a>
          </div>
          <div className="text-sm text-paper/65">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass-300 mb-2">Coverage</p>
            Pan-India delivery · Installation across UP &amp; neighbouring states
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Luxmo Hub. All rights reserved.</p>
          <p>Quality Products, Trusted by You.</p>
        </div>
      </Container>
    </footer>
  );
}
