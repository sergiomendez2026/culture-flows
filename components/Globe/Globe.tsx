"use client";

import dynamic from "next/dynamic";

const GlobeScene = dynamic(() => import("./GlobeScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-bone-dim">
      initializing globe…
    </div>
  ),
});

export default function Globe() {
  return (
    <div className="h-full w-full">
      <GlobeScene />
    </div>
  );
}
