"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { products, categories, formatINR } from "@/data/products";

export function ProductsExplorer() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [activeCat, setActiveCat] = useState(searchParams.get("cat") ?? "All");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = activeCat === "All" || p.category === activeCat;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCat]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40 dark:text-paper/40">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-full border border-ink/15 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-brass-400 dark:border-paper/15 dark:bg-white/[0.04]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", ...categories.map((c) => c.slug)].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                activeCat === cat
                  ? "border-brass-500 bg-brass-500 text-ink"
                  : "border-ink/15 text-ink/60 hover:border-brass-300 dark:border-paper/15 dark:text-paper/60"
              }`}
            >
              {cat === "All" ? "All Products" : cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-xl2 border border-dashed border-ink/15 py-16 text-center dark:border-paper/15">
          <p className="font-display text-lg font-semibold">No products match your search</p>
          <p className="mt-2 text-sm text-ink/55 dark:text-paper/55">
            Try a different term, or message us on WhatsApp and we'll help you find the right fit.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl2 border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-brass dark:border-paper/10 dark:bg-white/[0.03]"
            >
              <div className="relative aspect-[4/3] bg-paper-dim dark:bg-ink/40">
                <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
                  {p.badges.map((b) => (
                    <span key={b} className="rounded-full bg-ink/85 px-2.5 py-1 text-[10px] font-medium text-paper dark:bg-white/10">
                      {b}
                    </span>
                  ))}
                </div>
                <Image src={p.image} alt={p.name} fill sizes="(max-width: 640px) 90vw, 380px" className="object-contain p-8 transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-brass-600 dark:text-brass-300">{p.category}</p>
                <h3 className="mt-1.5 font-display text-base font-semibold leading-snug">{p.name}</h3>
                <p className="mt-1 text-xs text-ink/55 dark:text-paper/55">{p.tagline}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <p className="font-mono text-base font-semibold">{formatINR(p.price)}</p>
                  <span className="text-xs font-medium text-brass-600 dark:text-brass-300">View details &rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
