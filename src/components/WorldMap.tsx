import GlobeClient from "./GlobeClient";
import { countries } from "@/lib/data";

export default function WorldMap() {
  return (
    <figure className="mx-auto max-w-3xl">
      <div role="img" aria-label={`Globe showing exports from Kerala, India to ${countries.map((c) => c.name).join(", ")}`}>
        <GlobeClient />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-5 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-amber-500" /> Our facility, Kerala
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-brand-700" /> Export destinations
        </span>
      </figcaption>
    </figure>
  );
}
