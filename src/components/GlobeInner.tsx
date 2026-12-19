"use client";

import { useEffect, useRef, useState } from "react";
import Globe, { type GlobeMethods } from "react-globe.gl";
import { countries, origin } from "@/lib/data";

// NASA Blue Marble texture, served with the three-globe package.
const IMG = "https://unpkg.com/three-globe@2.45.7/example/img/";

const arcs = countries.map((c) => ({ startLat: origin.lat, startLng: origin.lng, endLat: c.lat, endLng: c.lng, name: c.name }));
const points = [
  { lat: origin.lat, lng: origin.lng, name: "Our facility — Alappuzha, Kerala", color: "#f59e0b", r: 0.55 },
  ...countries.map((c) => ({ lat: c.lat, lng: c.lng, name: c.name, color: "#0b6b4c", r: 0.35 })),
];

export default function GlobeInner() {
  const wrap = useRef<HTMLDivElement>(null);
  const globe = useRef<GlobeMethods | undefined>(undefined);
  const [width, setWidth] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = wrap.current!;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const height = Math.min(width, 440);

  return (
    <div ref={wrap} className="w-full" style={{ height: height || 360 }}>
      {width > 0 && (
        <Globe
          ref={globe}
          width={width}
          height={height}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl={`${IMG}earth-blue-marble.jpg`}
          atmosphereColor="#cfe8ff"
          atmosphereAltitude={0.12}
          arcsData={arcs}
          arcColor={() => "rgba(11,107,76,0.75)"}
          arcStroke={0.35}
          arcAltitudeAutoScale={0.35}
          arcDashLength={1}
          arcDashGap={0}
          arcDashAnimateTime={0}
          arcLabel="name"
          pointsData={points}
          pointColor="color"
          pointRadius="r"
          pointAltitude={0.012}
          pointLabel="name"
          onGlobeReady={() => {
            const g = globe.current;
            if (!g) return;
            g.pointOfView({ lat: 22, lng: 45, altitude: 2.1 });
            const c = g.controls();
            c.enableZoom = false;
            c.autoRotate = !reduce;
            c.autoRotateSpeed = 0.3;
          }}
        />
      )}
    </div>
  );
}
