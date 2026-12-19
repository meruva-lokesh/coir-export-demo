import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import WorldMap from "@/components/WorldMap";
import { BrochureBand, HomeCertifications, HomeCta, HomeTestimonials, HomeTitle, ProductCard } from "@/components/HomeSections";
import { company, images, products, stats } from "@/lib/data";

const steps = [
  ["Sourcing", "Mature husks collected from farms across Kerala and Tamil Nadu."],
  ["Washing & buffering", "Fresh-water washing brings EC below 0.5 mS/cm."],
  ["Drying", "Sun-dried on open yards — no fuel burned."],
  ["Pressing & testing", "Compressed, lab-tested and packed to your spec."],
];

const reasons = [
  ["Lab report with every container", "EC, pH, moisture and impurities tested per batch."],
  ["Own processing facility", "Washing, drying and pressing under one roof."],
  ["Export paperwork handled", "Phyto, COO, fumigation and B/L prepared by our team."],
  ["Private label & custom specs", "Your brand, your block size, your mix."],
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <Image src={images.hero} alt="Coconut palms in Kerala" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/20" />
        <div className="container-x py-28 text-white sm:py-40">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-100">{company.location}</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">Natural coir products, exported with care.</h1>
            <p className="mt-6 text-lg text-slate-200">
              Cocopeat, grow bags, fibre, yarn and mats — processed at our own facility and shipped from {company.ports} to
              growers and retailers worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/enquire" className="btn-accent">
                Request a quote
              </Link>
              <Link href="/catalogue" className="btn border border-white/40 text-white hover:bg-white/10">
                Browse products
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-line">
        <div className="container-x grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <p className="font-display text-4xl font-semibold text-brand-700">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <HomeTitle
              eyebrow="Our products"
              title="Six product lines, one raw material."
              intro="Every line ships with its specification so you can price it before asking for a sample."
            />
            <Link href="/catalogue" className="btn-line">
              All products →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((p, i) => (
              <ProductCard key={p.slug} p={p} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={images.husks} alt="Coconut husks" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <HomeTitle eyebrow="How it's made" title="From husk to container in four steps." />
            <ol className="mt-8 space-y-6">
              {steps.map(([t, d], i) => (
                <li key={t}>
                  <Reveal delay={i * 100} className="flex gap-5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-700 font-mono text-sm text-white">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{t}</p>
                      <p className="text-muted">{d}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <HomeTitle eyebrow="Why buyers choose us" title="Quality you can check, delivered on time." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="h-full rounded-2xl border border-line p-6">
                  <p className="font-mono text-sm text-brand-600">0{i + 1}</p>
                  <p className="mt-3 font-semibold">{t}</p>
                  <p className="mt-2 text-sm text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-line py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <HomeTitle eyebrow="Global reach" title="Shipping to 12 countries and counting." />
            <Link href="/markets" className="btn-line">
              Where we export →
            </Link>
          </div>
          <Reveal className="mt-10">
            <WorldMap />
          </Reveal>
        </div>
      </section>

      <HomeTestimonials />
      <HomeCertifications />
      <BrochureBand />
      <HomeCta />
    </>
  );
}
