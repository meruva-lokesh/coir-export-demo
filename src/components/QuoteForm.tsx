"use client";

import { useEffect, useState } from "react";
import { incoterms, units } from "@/lib/quote";
import { products } from "@/lib/data";

const field = "mt-1 w-full min-h-12 rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100";

function Field({ label, name, type = "text", required = true, ...rest }: { label: string; name: string; type?: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block text-sm font-medium">
      {label} {required ? <span className="text-accent">*</span> : <span className="font-normal text-muted">(optional)</span>}
      <input name={name} type={type} required={required} className={field} {...rest} />
    </label>
  );
}

export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [product, setProduct] = useState(products[0].name);

  // Pre-select the product when arriving from a product page (?product=slug).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    const p = products.find((x) => x.slug === slug);
    if (p) setProduct(p.name);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-brand-100 bg-brand-50 p-10">
        <p className="text-xl font-semibold text-ink font-display text-3xl">Thank you — request received.</p>
        <p className="mt-2 text-muted">Our export desk will reply with a written quotation within one business day.</p>
        <button type="button" className="btn-line mt-6" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border border-line bg-white p-6 sm:grid-cols-2 sm:p-10">
      <Field label="Your name" name="name" autoComplete="name" />
      <Field label="Company" name="company" autoComplete="organization" />
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" />
      <Field label="Destination country" name="country" autoComplete="country-name" />
      <label className="block text-sm font-medium">
        Product <span className="text-accent">*</span>
        <select name="product" className={field} value={product} onChange={(e) => setProduct(e.target.value)}>
          {products.map((p) => (
            <option key={p.slug}>{p.name}</option>
          ))}
        </select>
      </label>
      <Field label="Estimated quantity" name="quantity" type="number" min="0.1" step="any" placeholder="e.g. 24" />
      <label className="block text-sm font-medium">
        Unit <span className="text-accent">*</span>
        <select name="unit" className={field}>
          {units.map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Preferred Incoterm <span className="font-normal text-muted">(optional)</span>
        <select name="incoterm" className={field}>
          {incoterms.map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium sm:col-span-2">
        Notes <span className="font-normal text-muted">(optional)</span>
        <textarea name="notes" rows={4} maxLength={2000} className={field} placeholder="Grade, EC, packing, target timeline…" />
      </label>

      {status === "error" && (
        <p role="alert" className="border-l-4 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">
          {error}
        </p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-accent disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Request a quote"}
        </button>
      </div>
    </form>
  );
}
