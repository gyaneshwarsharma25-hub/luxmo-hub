"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { site } from "@/data/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/products?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/85 dark:bg-ink/85 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between container-px py-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Luxmo Hub home">
          <Image src="/images/logo.png" alt="Luxmo Hub" width={40} height={40} className="rounded-full" priority />
          <span className="font-display font-semibold text-lg leading-none">
            LUX<span className="text-brass-500">M</span>O
            <span className="block text-[10px] font-mono tracking-[0.3em] text-volt-500 font-normal">
              HUB
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                pathname === l.href
                  ? "text-brass-600 dark:text-brass-300"
                  : "text-ink/70 hover:text-ink dark:text-paper/70 dark:hover:text-paper"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Search products"
            onClick={() => setSearchOpen((s) => !s)}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-ink hover:border-brass-400 hover:text-brass-500 dark:border-paper/15 dark:text-paper"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
          <ThemeToggle />
          <Link
            href="/contact#quote"
            className="hidden sm:inline-flex items-center rounded-full bg-brass-500 px-5 py-2.5 text-sm font-semibold text-ink shadow-brass transition hover:bg-brass-400 hover:-translate-y-0.5"
          >
            Get a Quote
          </Link>
          <button
            aria-label="Open menu"
            onClick={() => setOpen((s) => !s)}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 dark:border-paper/15 lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-ink/10 dark:border-paper/10 bg-paper dark:bg-ink">
          <form onSubmit={submitSearch} className="mx-auto max-w-7xl container-px py-3 flex gap-2">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search inverters, panels, batteries..."
              className="flex-1 rounded-full border border-ink/15 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-brass-400 dark:border-paper/20"
            />
            <button className="rounded-full bg-ink px-5 text-sm font-semibold text-paper dark:bg-paper dark:text-ink">
              Search
            </button>
          </form>
        </div>
      )}

      {open && (
        <div className="lg:hidden border-t border-ink/10 dark:border-paper/10 bg-paper dark:bg-ink">
          <nav className="flex flex-col p-4 gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-xl px-4 py-3 text-sm font-medium ${
                  pathname === l.href
                    ? "bg-brass-50 text-brass-700 dark:bg-brass-500/10 dark:text-brass-300"
                    : "text-ink/75 dark:text-paper/75"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={`tel:${site.phone}`}
              className="mt-2 rounded-xl bg-volt-500 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Call {site.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
