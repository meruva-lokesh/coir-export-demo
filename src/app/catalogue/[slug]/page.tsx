import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireBand, ProductRow } from "@/components/Sections";
import { getProduct, products } from "@/lib/data";

// The whole page depends on the slug, so there is no shared shell worth prefetching.
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/catalogue/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return { title: p?.name ?? "Product", description: p?.summary };
}

export default async function ProductPage({ params }: PageProps<"/catalogue/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x grid gap-10 pt-10 lg:grid-cols-2 lg:gap-16">
          <div className="pb-10 lg:pb-20">
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <Link href="/catalogue" className="hover:text-ink">
                Catalogue
              </Link>{" "}
              / {p.category}
            </nav>
            <h1 className="mt-10 text-5xl font-semibold leading-[1.05] sm:text-7xl">{p.name}</h1>
            <p className="mt-6 max-w-[52ch] text-lg text-muted">{p.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/enquire?product=${p.slug}`} className="btn-accent">
                Enquire about {p.name}
              </Link>
            </div>
          </div>
          <div className="relative mb-10 aspect-[4/3] self-end overflow-hidden rounded-3xl lg:aspect-auto lg:h-full lg:min-h-[28rem]">
            <Image src={p.image} alt={p.name} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold">Specification</h2>
            <table className="mt-6 w-full text-left">
              <tbody>
                {[...p.specs, ["Packing", p.packing], ["Minimum order", p.moq]].map(([k, v]) => (
                  <tr key={k} className="border-b border-line">
                    <th scope="row" className="w-1/3 py-4 pr-6 align-top font-medium text-muted">
                      {k}
                    </th>
                    <td className="py-4 font-medium">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Used for</h2>
            <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {p.uses.map((u) => (
                <li key={u} className="bg-white px-4 py-4 font-medium">
                  {u}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">Need a different grade, size or mix? Mention it in your enquiry.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="container-x">
          <h2 className="text-3xl font-semibold">More from the catalogue</h2>
          <ul className="mt-6 border-t border-line">
            {products
              .filter((o) => o.slug !== p.slug)
              .slice(0, 3)
              .map((o) => (
                <ProductRow key={o.slug} p={o} />
              ))}
          </ul>
        </div>
      </section>
      <EnquireBand />
    </>
  );
}
