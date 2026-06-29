"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleEarthProps {
  mouseX?: number;
  mouseY?: number;
  phase?: number;
}

export function ParticleEarth({ mouseX = 0, mouseY = 0, phase = 0 }: ParticleEarthProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 8000;

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorA = new THREE.Color("#7c4dff");
    const colorB = new THREE.Color("#e040fb");
    const colorC = new THREE.Color("#00e5ff");

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 2.2 + (((i * 9301 + 49297) % 233280) / 233280) * 0.08;

      positions[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const mix = ((i * 7919 + 104729) % 233280) / 233280;
      const c = mix < 0.5 ? colorA.clone().lerp(colorB, mix * 2) : colorB.clone().lerp(colorC, (mix - 0.5) * 2);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.08 + mouseX * 0.5;
    pointsRef.current.rotation.x = mouseY * 0.3 + phase * 0.2;

    const scale = 1 + Math.sin(t * 0.5) * 0.02;
    pointsRef.current.scale.setScalar(scale);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
