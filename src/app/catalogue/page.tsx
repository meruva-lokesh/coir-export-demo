import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHeader } from "@/components/Sections";
import { brochure, company, families, getProduct, orderIncludes, type Product } from "@/lib/data";

export const metadata: Metadata = {
  title: "Products",
  description: "Cocopeat blocks, grow bags, husk chips, coir fibre, yarn, rope and doormats with published specs, packing and minimum orders.",
};

const check = (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12l5 5L20 7" />
  </svg>
);

function ProductCard({ p }: { p: Product }) {
  const rows: [string, string][] = [...p.specs.slice(0, 3), ["Minimum order", p.moq]];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow duration-300 hover:shadow-xl">
      <Link href={`/catalogue/${p.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100" tabIndex={-1} aria-hidden="true">
        <Image
          src={p.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-800 backdrop-blur">
          {p.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="text-2xl font-semibold">
          <Link href={`/catalogue/${p.slug}`} className="hover:text-brand-700">
            {p.name}
          </Link>
        </h3>
        <p className="mt-3 text-muted">{p.description}</p>
        <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 py-3">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Link href={`/enquire?product=${p.slug}`} className="btn-accent">
            Enquire
          </Link>
          <Link href={`/catalogue/${p.slug}`} className="btn-line">
            Full specification
            <span className="sr-only"> for {p.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Six lines from one husk."
        intro="Coco growing media, coir fibre and rope, and coir home products. Every line has its specification published, so you can price it before you ask for a sample."
      >
        <a href={brochure} download className="btn-line mt-6 w-fit">
          Download brochure (PDF)
        </a>
      </PageHeader>

      {/* Jump links to each family */}
      <nav aria-label="Product families" className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur md:top-20">
        <div className="container-x flex gap-2 overflow-x-auto py-3">
          {families.map((f) => (
            <a
              key={f.id}
              href={`#${f.id}`}
              className="min-h-11 shrink-0 content-center rounded-full border border-slate-300 px-5 text-sm font-semibold transition-colors duration-300 hover:border-brand-700 hover:bg-brand-50"
            >
              {f.name}
              <span className="ml-2 text-muted">{f.slugs.length}</span>
            </a>
          ))}
        </div>
      </nav>

      {families.map((f) => (
        <section key={f.id} id={f.id} className="scroll-mt-36 py-16 sm:py-20 md:scroll-mt-40">
          <div className="container-x">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">{f.name}</p>
              <p className="mt-3 text-lg text-muted">{f.intro}</p>
            </Reveal>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {f.slugs.map((s, i) => {
                const p = getProduct(s)!;
                return (
                  <Reveal key={s} delay={i * 100}>
                    <ProductCard p={p} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-surface py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">What every order includes</h2>
            <p className="mt-4 text-muted">The same six things on every container, whatever the product.</p>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {orderIncludes.map((t, i) => (
              <li key={t}>
                <Reveal delay={i * 60} className="flex h-full gap-4 rounded-2xl border border-line bg-white p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">{check}</span>
                  <span className="font-medium">{t}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <div className="grid gap-10 rounded-3xl bg-brand-900 px-8 py-12 text-white sm:px-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Not sure which grade you need?</h2>
                <p className="mt-4 max-w-[52ch] text-brand-100">
                  Tell us the crop, the climate and the volume. We will recommend a grade and send samples so you can test before
                  committing.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/enquire" className="btn bg-white text-brand-900 hover:bg-brand-50">
                    Request a quote
                  </Link>
                  <a href={brochure} download className="btn border border-white/40 text-white hover:bg-white/10">
                    Download brochure
                  </a>
                </div>
              </div>
              <dl className="space-y-4 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <div>
                  <dt className="text-sm text-brand-100">Phone / WhatsApp</dt>
                  <dd className="text-lg font-semibold">
                    <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="hover:underline">
                      {company.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-brand-100">Email</dt>
                  <dd className="text-lg font-semibold">
                    <a href={`mailto:${company.email}`} className="hover:underline">
                      {company.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
