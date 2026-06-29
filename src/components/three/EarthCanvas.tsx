"use client";

import { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ParticleEarth } from "./ParticleEarth";
import { Starfield } from "./Starfield";
import { MirrorCity } from "./MirrorCity";

function Scene({
  mouse,
  phase,
  showCity,
}: {
  mouse: { x: number; y: number };
  phase: number;
  showCity: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#050510", 8, 30]} />
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#7c4dff" />
      <pointLight position={[-10, -5, -10]} intensity={0.3} color="#e040fb" />
      <Starfield />
      <ParticleEarth mouseX={mouse.x} mouseY={mouse.y} phase={phase} />
      {showCity && (
        <group rotation={[Math.PI, 0, 0]} scale={0.6}>
          <MirrorCity />
        </group>
      )}
    </>
  );
}

function WarpSpeed({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!ref.current || !active) return;
    ref.current.position.z += delta * 8;
    if (ref.current.position.z > 50) ref.current.position.z = 0;
  });
  return (
    <group ref={ref}>
      {Array.from({ length: 80 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            ((((i * 9301 + 49297) % 233280) / 233280) - 0.5) * 20,
            ((((i * 7919 + 104729) % 233280) / 233280) - 0.5) * 20,
            -(((i * 6271 + 74131) % 233280) / 233280) * 50,
          ]}
        >
          <sphereGeometry args={[0.02, 4, 4]} />
          <meshBasicMaterial color="#7c4dff" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

interface EarthCanvasProps {
  phase: number;
  showCity: boolean;
  warpMode?: boolean;
}

export function EarthCanvas({ phase, showCity, warpMode = false }: EarthCanvasProps) {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const [m, setM] = useState({ x: 0, y: 0 });
  useEffect(() => {
    let raf: number;
    const tick = () => {
      setM((prev) => ({
        x: prev.x + (mouse.current.x - prev.x) * 0.05,
        y: prev.y + (mouse.current.y - prev.y) * 0.05,
      }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        {warpMode ? (
          <>
            <color attach="background" args={["#000005"]} />
            <Starfield count={5000} speed={2} />
            <WarpSpeed active={warpMode} />
          </>
        ) : (
          <Scene mouse={m} phase={phase} showCity={showCity} />
        )}
      </Suspense>
    </Canvas>
  );
}
