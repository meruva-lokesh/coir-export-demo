import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import { PageHeader } from "@/components/Sections";
import { company } from "@/lib/data";

export const metadata: Metadata = { title: "Enquire" };

const details = [
  ["Export desk", company.email],
  ["Phone / WhatsApp", company.phone],
  ["Hours", "Mon–Sat, 9:00–18:00 IST"],
  ["Facility", company.location],
];

const next = [
  "We confirm availability and the closest matching spec.",
  "You get a written quotation: price, Incoterm, lead time.",
  "Samples are couriered on request before you commit.",
];

export default function EnquirePage() {
  return (
    <>
      <PageHeader
        title="Tell us the load."
        intro="Product, volume and destination. A written quotation comes back within one business day."
      />
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <QuoteForm />
          <aside className="space-y-12">
            <div>
              <h2 className="text-2xl font-semibold">What happens next</h2>
              <ol className="mt-5 space-y-4">
                {next.map((t, i) => (
                  <li key={t} className="flex gap-4">
                    <span className="font-display text-2xl font-semibold leading-none text-accent">{i + 1}</span>
                    <span className="text-muted">{t}</span>
                  </li>
                ))}
              </ol>
            </div>
            <dl className="border-t border-line">
              {details.map(([k, v]) => (
                <div key={k} className="border-b border-line py-4">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
