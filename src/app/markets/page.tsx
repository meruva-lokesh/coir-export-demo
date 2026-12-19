import type { Metadata } from "next";
import WorldMap from "@/components/WorldMap";
import { EnquireBand, PageHeader, SectionTitle } from "@/components/Sections";
import { company, countries } from "@/lib/data";

export const metadata: Metadata = { title: "Markets" };

const logistics = [
  ["Ports of loading", company.ports],
  ["Container", "40′ HC full container load"],
  ["Incoterms", "FOB, CFR, CIF, DAP"],
  ["Lead time", "2–3 weeks from confirmed order to loading"],
  ["Documents", "Commercial invoice, packing list, certificate of origin, phytosanitary, fumigation"],
  ["Payment", "Advance + balance against documents, or LC at sight"],
];

export default function MarketsPage() {
  return (
    <>
      <PageHeader
        title="Where it goes."
        intro={`Full containers to ${countries.length} countries, from Rotterdam greenhouses to Gulf landscapers and Japanese nurseries.`}
      />
      <section className="py-20">
        <div className="container-x">
          <WorldMap />
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
            {countries.map((c) => (
              <li key={c.name} className="bg-white px-4 py-4 font-medium">
                {c.name}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-surface py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionTitle title="Shipping terms." intro="We book the freight and prepare every document. You receive scans before the vessel sails." />
          <table className="w-full text-left">
            <tbody>
              {logistics.map(([k, v]) => (
                <tr key={k} className="border-b border-line">
                  <th scope="row" className="w-2/5 py-5 pr-6 align-top font-display text-lg font-semibold">
                    {k}
                  </th>
                  <td className="py-5 text-muted">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <EnquireBand />
    </>
  );
}
