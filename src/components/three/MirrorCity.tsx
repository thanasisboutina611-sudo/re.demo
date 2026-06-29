"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function MirrorCity() {
  const groupRef = useRef<THREE.Group>(null);

  const buildings = useMemo(() => {
    const items: { pos: [number, number, number]; h: number; w: number }[] = [];
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI * 2;
      const r = 3.5 + (((i * 9301 + 49297) % 233280) / 233280) * 0.8;
      items.push({
        pos: [Math.cos(angle) * r, -2.5, Math.sin(angle) * r],
        h: 0.3 + (((i * 7919 + 104729) % 233280) / 233280) * 1.2,
        w: 0.08 + (((i * 6271 + 74131) % 233280) / 233280) * 0.12,
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {buildings.map((b, i) => (
        <mesh key={i} position={b.pos}>
          <boxGeometry args={[b.w, b.h, b.w]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? "#7c4dff" : i % 3 === 1 ? "#e040fb" : "#00e5ff"}
            transparent
            opacity={0.4 + (((i * 3571 + 25391) % 233280) / 233280) * 0.3}
          />
        </mesh>
      ))}
    </group>
  );
}
