"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";

function RotatingWeapon({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.8;
  });

  return (
    <group ref={ref} position={position}>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.15, 1.2, 0.08]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[0.3, 0.08, 0.15]} />
        <meshStandardMaterial color="#ffd54f" metalness={0.9} roughness={0.1} />
      </mesh>
      <pointLight position={[0, 0, 0.5]} intensity={0.5} color={color} distance={2} />
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <RotatingWeapon position={[-0.8, 0, 0]} color="#448aff" />
      <RotatingWeapon position={[0.8, 0.2, 0]} color="#e040fb" />
      <mesh position={[0, -0.8, 0]}>
        <boxGeometry args={[0.6, 0.4, 0.5]} />
        <meshStandardMaterial color="#ffd54f" emissive="#ff8f00" emissiveIntensity={0.2} metalness={0.7} roughness={0.3} />
      </mesh>
    </>
  );
}

export function NFTShowcase() {
  return (
    <div className="relative w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden glass-card">
      <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
        <Scene />
      </Canvas>
      <div className="absolute bottom-3 inset-x-0 text-center">
        <p className="text-[10px] text-white/40 font-en tracking-wider">NFT ITEM DISPLAY</p>
      </div>
    </div>
  );
}
