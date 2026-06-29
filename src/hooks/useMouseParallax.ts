"use client";

import { useEffect, useRef } from "react";

export function useMouseParallax(intensity = 0.02) {
  const ref = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      target.current.x = (e.clientX - cx) * intensity;
      target.current.y = (e.clientY - cy) * intensity;
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [intensity]);

  useEffect(() => {
    let raf: number;
    const tick = () => {
      ref.current.x += (target.current.x - ref.current.x) * 0.06;
      ref.current.y += (target.current.y - ref.current.y) * 0.06;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return ref;
}
