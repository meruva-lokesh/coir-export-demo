"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { company, nav } from "@/lib/data";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => path.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 shadow-sm backdrop-blur">
      <div className="container-x flex h-16 items-center md:h-20 justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight md:text-xl" onClick={() => setOpen(false)}>
          <svg aria-hidden="true" width="38" height="38" viewBox="0 0 32 32" className="text-brand-700"><circle cx="16" cy="16" r="15" fill="currentColor" /><circle cx="11.5" cy="13" r="2.2" fill="#fff" /><circle cx="20.5" cy="13" r="2.2" fill="#fff" /><circle cx="16" cy="20.5" r="2.2" fill="#fff" /></svg>
          {company.name}
        </Link>

        <nav aria-label="Main" className="hidden h-full items-stretch gap-6 md:flex lg:gap-10">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`flex items-center border-b-[3px] pt-[3px] text-lg font-medium transition-colors duration-300 ${
                active(n.href) ? "border-brand-700 text-brand-800" : "border-transparent text-ink/80 hover:border-brand-100 hover:text-ink"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/enquire" className="btn-accent hidden text-base sm:inline-flex md:px-7">
            Enquire
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-line bg-white md:hidden">
          <div className="container-x flex flex-col py-2">
            {[...nav, { href: "/enquire", label: "Enquire" }].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`border-b border-line py-4 font-display text-2xl font-semibold last:border-0 ${
                  active(n.href) ? "text-accent" : ""
                }`}
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
