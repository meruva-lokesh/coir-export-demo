import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Certifications, EnquireBand, PageHeader, SectionTitle, Testimonials } from "@/components/Sections";
import { images } from "@/lib/data";

export const metadata: Metadata = { title: "Company" };

const timeline = [
  ["2010", "Started as a fibre trader supplying local rope makers."],
  ["2014", "Opened our own washing and pressing facility."],
  ["2017", "First container of cocopeat blocks to the Netherlands."],
  ["2021", "Added grow bags and a second hydraulic press line."],
  ["2025", "Shipping to 12 countries with in-house lab testing."],
];

export default function CompanyPage() {
  return (
    <>
      <PageHeader
        title="Three generations of coir."
        intro="A family business that grew from trading fibre to running its own processing site and export desk."
      />
      <section className="py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle
              title="Close to the source."
              intro="We sit in the middle of Kerala's coconut belt, so husks reach us fresh. That short supply chain is why EC, moisture and fibre length stay steady, container after container."
            />
          </div>
          <Reveal>
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl">
              <Image src={images.farm} alt="Palm trees and fields in Kerala" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-900 py-24 text-white">
        <div className="container-x">
          <SectionTitle light title="Milestones." />
          <ol className="mt-12 border-t border-white/15">
            {timeline.map(([y, d]) => (
              <li key={y} className="grid gap-2 border-b border-white/15 py-6 sm:grid-cols-[10rem_1fr] sm:items-baseline">
                <span className="font-display text-4xl font-semibold tabular-nums text-brand-100">{y}</span>
                <span className="text-lg text-brand-100">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />
      <Certifications />
      <EnquireBand />
    </>
  );
}
