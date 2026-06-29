"use client";

import dynamic from "next/dynamic";

const EarthCanvas = dynamic(
  () => import("@/components/three/EarthCanvas").then((m) => m.EarthCanvas),
  { ssr: false }
);

export function ParticleEarthMini() {
  return (
    <div className="absolute inset-0">
      <EarthCanvas phase={0} showCity={false} warpMode={false} />
    </div>
  );
}
