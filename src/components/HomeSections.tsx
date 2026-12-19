// Sections in the style of the first homepage design (used only on "/").
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import CertGrid from "./CertGrid";
import { brochure, company, products, testimonials, type Product } from "@/lib/data";

export function HomeTitle({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-muted">{intro}</p>}
    </Reveal>
  );
}

export function ProductCard({ p, delay = 0 }: { p: Product; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <Link
        href={`/catalogue/${p.slug}`}
        className="group block overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-xl"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-brand-600">{p.category}</p>
          <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
          <p className="mt-2 text-sm text-muted">{p.summary}</p>
          <p className="mt-4 text-sm font-semibold text-brand-700">View specification →</p>
        </div>
      </Link>
    </Reveal>
  );
}

export function HomeTestimonials() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="container-x">
        <HomeTitle eyebrow="Buyer feedback" title="Trusted by importers on four continents." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-7">
                <blockquote className="flex-1 text-slate-700">“{t.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-slate-100 pt-4 text-sm">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-muted">
                    {t.role} · {t.country}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeCertifications() {
  return (
    <section className="py-20">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <HomeTitle eyebrow="Verified & registered" title="Certifications & registrations." />
          <p className="max-w-[52ch] text-muted lg:justify-self-end">
            Registered with India's coir and coconut boards, and for food safety, export trade and tax.
          </p>
        </div>
        <Reveal className="mt-10">
          <CertGrid cols="sm:grid-cols-3 lg:grid-cols-6" />
        </Reveal>
      </div>
    </section>
  );
}

export function HomeCta() {
  return (
    <section className="py-20">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-900 px-8 py-12 text-white sm:px-12 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">Ready to price your next container?</h2>
              <p className="mt-2 text-brand-100">Send product, volume and destination — we reply within one business day.</p>
            </div>
            <Link href="/enquire" className="btn bg-white text-brand-900 hover:bg-brand-50">
              Request a quote →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function BrochureBand() {
  return (
    <section className="py-20">
      <div className="container-x">
        <Reveal>
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-brand-50 px-8 py-12 sm:px-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="eyebrow">Product brochure</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Everything in one PDF.</h2>
              <p className="mt-4 max-w-[52ch] text-muted">
                Specs, packing and minimum orders for all six product lines. Easy to forward to your buying team.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={brochure} download className="btn-accent">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 15V3" />
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="m7 10 5 5 5-5" />
                  </svg>
                  Download brochure
                </a>
                <a href={brochure} target="_blank" rel="noopener" className="btn-line">
                  View online
                </a>
              </div>
            </div>
            {/* Paper-style preview of the brochure cover */}
            <div aria-hidden="true" className="mx-auto w-full max-w-xs rotate-2 rounded-xl bg-white shadow-xl ring-1 ring-line">
              <div className="rounded-t-xl bg-brand-700 px-6 py-5 text-white">
                <p className="font-display text-lg font-semibold">{company.name}</p>
                <p className="text-xs text-brand-100">Product brochure</p>
              </div>
              <div className="space-y-3 p-6">
                {products.slice(0, 4).map((p) => (
                  <div key={p.slug}>
                    <p className="text-sm font-semibold">{p.name}</p>
                    <div className="mt-1 h-1.5 w-4/5 rounded-full bg-slate-100" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
