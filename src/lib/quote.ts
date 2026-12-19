// Shared between the form (client) and the API route (server).
export const units = ["Metric tonnes (MT)", "40′ HC containers", "Pieces"] as const;
export const incoterms = ["No preference", "FOB", "CIF", "CFR", "DAP"] as const;

export type Quote = {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  product: string;
  quantity: string;
  unit: string;
  incoterm: string;
  notes: string;
};

const required: (keyof Quote)[] = ["name", "company", "email", "phone", "country", "product", "quantity", "unit"];

/** Returns a clean Quote, or an error message. Runs on the server for every request. */
export function parseQuote(input: unknown, productNames: string[]): Quote | string {
  if (!input || typeof input !== "object") return "Invalid request.";
  const raw = input as Record<string, unknown>;
  const q = {} as Quote;
  for (const k of [...required, "incoterm", "notes"] as (keyof Quote)[]) {
    const v = raw[k];
    q[k] = typeof v === "string" ? v.trim().slice(0, k === "notes" ? 2000 : 200) : "";
  }
  for (const k of required) if (!q[k]) return `Please fill in ${k}.`;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.email)) return "Please enter a valid email.";
  if (!(Number(q.quantity) > 0)) return "Quantity must be a positive number.";
  if (!productNames.includes(q.product)) return "Unknown product.";
  if (!(units as readonly string[]).includes(q.unit)) return "Unknown unit.";
  if (q.incoterm && !(incoterms as readonly string[]).includes(q.incoterm)) return "Unknown incoterm.";
  return q;
}
