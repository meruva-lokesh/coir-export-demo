import Link from "next/link";
import { brochure, company, nav, products } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink text-gray-300">
      <div className="container-x py-16">
        <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
          {company.short}
          <span className="text-brand-600">.</span>
        </p>
        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-semibold text-white">Facility</p>
            <p className="mt-3 text-sm">{company.location}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Export desk</p>
            <p className="mt-3 text-sm">{company.email}</p>
            <p className="text-sm">{company.phone}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Site</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {[...nav, { href: "/enquire", label: "Enquire" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={brochure} download className="hover:text-white">
                  Brochure (PDF)
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Catalogue</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/catalogue/${p.slug}`} className="hover:text-white">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-12 text-xs text-gray-400">
          Demo website. Company, testimonials and certifications are sample content. Photos from Unsplash.
        </p>
      </div>
    </footer>
  );
}
