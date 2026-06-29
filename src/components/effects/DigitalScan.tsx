"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, registerGSAP } from "@/lib/gsap";

export function DigitalScan() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    registerGSAP();
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        once: true,
      },
    });

    tl.fromTo(
      scanLineRef.current,
      { top: "0%" },
      {
        top: "100%",
        duration: 2.5,
        ease: "power1.inOut",
        onComplete: () => setScanned(true),
      }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/7] rounded-2xl overflow-hidden glass-card"
    >
      {/* Real world layer */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{
          backgroundImage: "linear-gradient(135deg, #1a3a2a 0%, #2d5016 50%, #1a237e 100%)",
          opacity: scanned ? 0 : 1,
        }}
      />
      {/* Digital layer */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background:
            "linear-gradient(135deg, #0a1628 0%, #1a237e 50%, #0a0520 100%)",
          opacity: scanned ? 1 : 0,
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(68,138,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(68,138,255,0.4) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      {/* Scan line */}
      <div
        ref={scanLineRef}
        className="absolute inset-x-0 h-1 z-10 pointer-events-none"
        style={{
          top: "0%",
          background:
            "linear-gradient(90deg, transparent, #448aff, #00e5ff, #448aff, transparent)",
          boxShadow: "0 0 30px #448aff, 0 0 60px #00e5ff",
        }}
      />

      <div className="absolute inset-0 flex items-center justify-center z-20">
        <div className="text-center">
          <p className="font-display text-xs text-[#448aff] tracking-[0.4em] uppercase mb-2">
            Digital Scan
          </p>
          <p className="text-white/80 text-sm">
            {scanned ? "数字镜像已生成" : "现实世界 → 数字世界"}
          </p>
        </div>
      </div>
    </div>
  );
}
