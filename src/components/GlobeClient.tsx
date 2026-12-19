"use client";

import dynamic from "next/dynamic";

// WebGL needs the browser, so the globe is never server-rendered.
const GlobeInner = dynamic(() => import("./GlobeInner"), {
  ssr: false,
  loading: () => <div className="h-[360px] w-full sm:h-[440px]" />,
});

export default function GlobeClient() {
  return <GlobeInner />;
}
