import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import CertGrid from "./CertGrid";
import { testimonials, type Product } from "@/lib/data";

export function PageHeader({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <section className="border-b border-line bg-gradient-to-b from-brand-50 to-white">
      <div className="container-x grid gap-8 pb-16 pt-20 sm:pb-20 sm:pt-28 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h1 className="text-5xl font-semibold leading-[1.05] sm:text-7xl">{title}</h1>
        <div>
          <p className="max-w-[48ch] text-lg text-muted">{intro}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ title, intro, light }: { title: string; intro?: string; light?: boolean }) {
  return (
    <Reveal className="max-w-2xl">
      <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{title}</h2>
      {intro && <p className={`mt-5 max-w-[56ch] ${light ? "text-brand-100" : "text-muted"}`}>{intro}</p>}
    </Reveal>
  );
}

/** A catalogue line: thumbnail, name, key spec and MOQ in one scannable row. */
export function ProductRow({ p }: { p: Product }) {
  return (
    <li>
      <Link
        href={`/catalogue/${p.slug}`}
        className="group grid grid-cols-[88px_1fr] items-center gap-5 border-b border-line py-5 sm:grid-cols-[120px_1.2fr_1fr_auto] sm:gap-8"
      >
        <div className="relative aspect-square overflow-hidden rounded-xl bg-surface">
          <Image src={p.image} alt="" fill sizes="120px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
        </div>
        <div>
          <p className="text-sm text-muted">{p.category}</p>
          <h3 className="mt-1 text-2xl font-semibold leading-tight group-hover:text-accent">{p.name}</h3>
          <p className="mt-1 text-muted sm:hidden">MOQ {p.moq}</p>
        </div>
        <dl className="hidden text-sm sm:block">
          <dt className="text-muted">{p.specs[0][0]}</dt>
          <dd className="font-medium">{p.specs[0][1]}</dd>
          <dt className="mt-2 text-muted">Minimum order</dt>
          <dd className="font-medium">{p.moq}</dd>
        </dl>
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="hidden text-ink transition-transform group-hover:translate-x-1 group-hover:text-accent sm:block"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </Link>
    </li>
  );
}

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="container-x">
        <SectionTitle title="What buyers say." />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col justify-between gap-8 bg-white p-8">
              <blockquote className="text-lg">{t.quote}</blockquote>
              <figcaption className="text-sm">
                <span className="font-semibold">{t.name}</span>
                <span className="block text-muted">
                  {t.role}, {t.country}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section className="bg-surface py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <SectionTitle title="Paperwork, sorted." intro="Copies of every registration are sent with the first quotation." />
        <div className="self-end">
          <CertGrid />
        </div>
      </div>
    </section>
  );
}

export function EnquireBand() {
  return (
    <section className="py-20">
      <div className="container-x">
      <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-brand-900 px-8 py-14 text-white sm:px-14 md:flex-row md:items-center">
        <h2 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">Tell us the load. We&rsquo;ll send the price.</h2>
        <Link href="/enquire" className="btn shrink-0 bg-white text-brand-900 hover:bg-brand-50">
          Start an enquiry
        </Link>
      </div>
      </div>
    </section>
  );
}
