import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { EnquireBand, PageHeader, SectionTitle } from "@/components/Sections";
import { images } from "@/lib/data";

export const metadata: Metadata = { title: "Process" };

const stages = [
  ["Sourcing", "Husks arrive from farms within 60 km, as a by-product of coconut harvests for food and oil.", images.husks],
  ["Washing & buffering", "Pith is washed in fresh water until EC drops below 0.5 mS/cm, then buffered with calcium nitrate on request.", images.planting],
  ["Sun drying", "Material is spread across open yards for 3–5 days. Moisture is checked before it moves on.", images.farm],
  ["Pressing & lab check", "Hydraulic presses form blocks and bales. Every batch is sampled for EC, pH, moisture and impurities.", images.port],
] as const;

const footprint = [
  ["Waste into value", "Husk that would be burned or dumped becomes a growing medium and fibre."],
  ["Peat replacement", "Cocopeat replaces sphagnum peat, whose harvest drains carbon-rich bogs."],
  ["No fuel for drying", "Sun-yards instead of fuel-fired dryers."],
  ["Water reused", "Wash water is settled and reused across batches before release."],
  ["Plastic-free options", "Coir twine and netting biodegrade where plastic would persist."],
  ["Local jobs", "Most of our team lives within 10 km of the facility."],
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        title="How a husk becomes a block."
        intro="Four stages, one site. Keeping everything under one roof is how the specs stay the same from one container to the next."
      />

      <section className="py-24">
        <ol className="container-x space-y-20">
          {stages.map(([t, d, img], i) => (
            <li key={t} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                  <Image src={img} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
              <div>
                <p className="font-display text-7xl font-semibold text-accent" aria-hidden="true">
                  {i + 1}
                </p>
                <h2 className="mt-4 text-4xl font-semibold">
                  <span className="sr-only">Stage {i + 1}: </span>
                  {t}
                </h2>
                <p className="mt-4 max-w-[50ch] text-lg text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-surface py-24">
        <div className="container-x">
          <SectionTitle title="The footprint." intro="Coir starts as agricultural waste and ends as compost. We try to keep the middle clean too." />
          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {footprint.map(([t, d]) => (
              <div key={t} className="bg-white p-7">
                <dt className="font-display text-xl font-semibold">{t}</dt>
                <dd className="mt-2 text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <EnquireBand />
    </>
  );
}
