import { Resend } from "resend";
import { products } from "@/lib/data";
import { parseQuote } from "@/lib/quote";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const q = parseQuote(body, products.map((p) => p.name));
  if (typeof q === "string") return Response.json({ error: q }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  if (!key || !to) {
    console.error("Quote email not sent: RESEND_API_KEY or QUOTE_TO_EMAIL missing in .env.local");
    return Response.json({ error: "Email is not configured on the server yet." }, { status: 500 });
  }

  const text = [
    `New quote request`,
    ``,
    `Name:        ${q.name}`,
    `Company:     ${q.company}`,
    `Email:       ${q.email}`,
    `Phone:       ${q.phone}`,
    `Destination: ${q.country}`,
    `Product:     ${q.product}`,
    `Quantity:    ${q.quantity} ${q.unit}`,
    `Incoterm:    ${q.incoterm || "No preference"}`,
    ``,
    `Notes:`,
    q.notes || "-",
  ].join("\n");

  // Plain text only, so buyer input can't inject HTML into the email.
  const { error } = await new Resend(key).emails.send({
    from: process.env.QUOTE_FROM_EMAIL || "Quote form <onboarding@resend.dev>",
    to,
    replyTo: q.email,
    subject: `Quote request: ${q.product} — ${q.company} (${q.country})`,
    text,
  });

  if (error) {
    console.error("Resend error:", error);
    return Response.json({ error: "Could not send your request. Please try again or email us." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
