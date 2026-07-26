"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryImages } from "@/data/gallery";

const cats = ["All", "Products", "Installations", "Team"] as const;

export function GalleryGrid() {
  const [active, setActive] = useState<(typeof cats)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = galleryImages.filter((g) => active === "All" || g.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
              active === c
                ? "border-brass-500 bg-brass-500 text-ink"
                : "border-ink/15 text-ink/60 hover:border-brass-300 dark:border-paper/15 dark:text-paper/60"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
        {filtered.map((img, i) => (
          <button
            key={img.src + i}
            onClick={() => setLightbox(i)}
            className="group relative block w-full overflow-hidden rounded-xl2 border border-ink/10 bg-paper-dim dark:border-paper/10 dark:bg-ink/40"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={480}
              height={480}
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/20" />
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-6 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <div className="relative max-h-[80vh] w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              width={800}
              height={800}
              className="mx-auto h-auto max-h-[80vh] w-auto rounded-xl2 object-contain"
            />
            <p className="mt-3 text-center text-sm text-paper/70">{filtered[lightbox].alt}</p>
          </div>
        </div>
      )}
    </div>
  );
}
