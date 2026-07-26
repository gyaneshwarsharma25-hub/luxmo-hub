"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Primitives";

type Status = "idle" | "submitting" | "success" | "error";

export function InquiryForm({ productName }: { productName: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/inquiry", {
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
      <div className="rounded-xl border border-volt-300 bg-volt-50 p-5 text-sm dark:border-volt-700 dark:bg-volt-900/30">
        Thanks — we've received your enquiry about <strong>{productName}</strong> and will reply shortly.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3">
      <input type="hidden" name="product" value={productName} />
      <input
        name="name"
        required
        placeholder="Your name"
        className="rounded-xl border border-ink/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-brass-400 dark:border-paper/20"
      />
      <input
        name="phone"
        type="tel"
        required
        placeholder="Phone number"
        className="rounded-xl border border-ink/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-brass-400 dark:border-paper/20"
      />
      <textarea
        name="message"
        rows={3}
        placeholder={`I'd like to know more about ${productName}...`}
        className="rounded-xl border border-ink/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-brass-400 dark:border-paper/20"
      />
      <Button type="submit" variant="secondary" className="w-full">
        {status === "submitting" ? "Sending..." : `Enquire about this product`}
      </Button>
      {status === "error" && <p className="text-xs text-red-500">Something went wrong — please try again.</p>}
    </form>
  );
}
