"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Primitives";

const productOptions = [
  "5.5kW Hybrid Inverter",
  "6.2kW Hybrid Inverter",
  "Solar Panels",
  "Solar Battery",
  "Full System (Inverter + Panels + Battery)",
  "Not sure — need advice",
];

type Status = "idle" | "submitting" | "success" | "error";

export function QuoteRequestForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(formData)),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl2 border border-volt-300 bg-volt-50 p-8 text-center dark:border-volt-700 dark:bg-volt-900/30">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-volt-500 text-white">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="m5 13 4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold">Quote request received</h3>
        <p className="mt-2 text-sm text-ink/60 dark:text-paper/60">
          Our team will reach out within 24 hours. For a faster response, message us on WhatsApp.
        </p>
        <Button variant="secondary" className="mt-5" onClick={() => setStatus("idle")}>
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" required placeholder="Your name" />
        <Field label="Phone number" name="phone" type="tel" required placeholder="10-digit mobile number" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" placeholder="you@email.com" />
        <Field label="City / Pincode" name="location" required placeholder="e.g. Deoria, 274405" />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="product" className="text-xs font-medium text-ink/70 dark:text-paper/70">
          Interested in
        </label>
        <select
          id="product"
          name="product"
          required
          className="rounded-xl border border-ink/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-brass-400 dark:border-paper/20"
        >
          <option value="">Select a product</option>
          {productOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
      {!compact && (
        <div className="grid gap-1.5">
          <label htmlFor="message" className="text-xs font-medium text-ink/70 dark:text-paper/70">
            Anything else we should know?
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="Monthly bill, roof type, current backup — anything helps us quote accurately."
            className="rounded-xl border border-ink/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-brass-400 dark:border-paper/20"
          />
        </div>
      )}
      <Button type="submit" variant="primary" className="mt-1 w-full sm:w-auto">
        {status === "submitting" ? "Sending..." : "Request Free Quote"}
      </Button>
      {status === "error" && (
        <p className="text-xs text-red-500">
          Something went wrong. Please try again, or WhatsApp us directly.
        </p>
      )}
      <p className="text-[11px] leading-relaxed text-ink/45 dark:text-paper/45">
        By submitting, you agree to be contacted by Luxmo Hub about your enquiry via call, SMS or WhatsApp.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={name} className="text-xs font-medium text-ink/70 dark:text-paper/70">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="rounded-xl border border-ink/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-brass-400 dark:border-paper/20"
      />
    </div>
  );
}
