import Image from "next/image";
import { certifications } from "@/lib/data";

// Logo tiles: logo image on top, name in small caps below.
export default function CertGrid({ cols = "sm:grid-cols-3" }: { cols?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line ${cols}`}>
      {certifications.map((c) => (
        <li key={c.name} className="flex min-h-40 flex-col items-center justify-center gap-5 bg-white px-4 py-8 text-center">
          <Image src={c.logo} alt={`${c.name} logo`} width={180} height={72} unoptimized className="h-16 w-auto max-w-[180px] object-contain" />
          <span className="font-mono text-xs uppercase tracking-wider text-slate-600">{c.name}</span>
        </li>
      ))}
    </ul>
  );
}
