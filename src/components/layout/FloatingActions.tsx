"use client";

import { useState } from "react";
import { site, waLink } from "@/data/site";

export function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="mb-1 flex flex-col items-end gap-2 animate-rise-in">
          <a
            href={`tel:${site.phone}`}
            className="flex items-center gap-2 rounded-full bg-ink text-paper px-4 py-2.5 text-sm font-medium shadow-lg dark:bg-paper dark:text-ink"
          >
            Call Now
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brass-500 text-ink">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.6a1 1 0 0 1-.25 1L6.6 10.8Z" />
              </svg>
            </span>
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-2 rounded-full bg-ink text-paper px-4 py-2.5 text-sm font-medium shadow-lg dark:bg-paper dark:text-ink"
          >
            Email Us
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink/80 text-paper dark:bg-paper/20 dark:text-ink">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3.5 6 8.5 6.5L20.5 6" />
              </svg>
            </span>
          </a>
          <a
            href={waLink(site.whatsapp[0], "Hi Luxmo Hub, I'd like to know more about your solar inverters.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-volt-500 text-white px-4 py-2.5 text-sm font-medium shadow-lg"
          >
            WhatsApp
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2c-5.5 0-10 4.5-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.28A10 10 0 0 0 12.04 22c5.5 0 10-4.5 10-10s-4.5-10-10-10Zm5.85 14.3c-.25.7-1.24 1.28-2.02 1.44-.55.11-1.26.2-3.66-.78-3.07-1.27-5.05-4.36-5.2-4.56-.15-.2-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.53c.28-.3.6-.37.8-.37.2 0 .4.002.58.01.19.01.44-.07.68.53.25.6.85 2.1.92 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.44.53-.15.15-.3.31-.13.6.17.3.77 1.28 1.66 2.08 1.14 1.02 2.1 1.34 2.4 1.49.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.24.68-.14.28.1 1.76.83 2.06.98.3.15.5.22.57.35.08.13.08.7-.17 1.4Z" />
              </svg>
            </span>
          </a>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Contact options"
        className="grid h-14 w-14 place-items-center rounded-full bg-volt-500 text-white shadow-xl transition hover:scale-105 active:scale-95"
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2c-5.5 0-10 4.5-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.28A10 10 0 0 0 12.04 22c5.5 0 10-4.5 10-10s-4.5-10-10-10Zm5.85 14.3c-.25.7-1.24 1.28-2.02 1.44-.55.11-1.26.2-3.66-.78-3.07-1.27-5.05-4.36-5.2-4.56-.15-.2-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.53c.28-.3.6-.37.8-.37.2 0 .4.002.58.01.19.01.44-.07.68.53.25.6.85 2.1.92 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.44.53-.15.15-.3.31-.13.6.17.3.77 1.28 1.66 2.08 1.14 1.02 2.1 1.34 2.4 1.49.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.24.68-.14.28.1 1.76.83 2.06.98.3.15.5.22.57.35.08.13.08.7-.17 1.4Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
