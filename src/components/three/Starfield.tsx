"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StarfieldProps {
  count?: number;
  speed?: number;
}

export function Starfield({ count = 3000, speed = 0.3 }: StarfieldProps) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = ((((i * 9301 + 49297) % 233280) / 233280) - 0.5) * 200;
      arr[i * 3 + 1] = ((((i * 7919 + 104729) % 233280) / 233280) - 0.5) * 200;
      arr[i * 3 + 2] = ((((i * 6271 + 74131) % 233280) / 233280) - 0.5) * 200;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * speed * 0.02;
    ref.current.rotation.x += delta * speed * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#ffffff"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
