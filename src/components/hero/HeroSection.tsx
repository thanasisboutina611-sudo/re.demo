"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap, registerGSAP } from "@/lib/gsap";
import { SITE } from "@/lib/constants";
import { NeonButton } from "@/components/ui/NeonButton";

const EarthCanvas = dynamic(
  () => import("@/components/three/EarthCanvas").then((m) => m.EarthCanvas),
  { ssr: false }
);

interface HeroSectionProps {
  onEnter: () => void;
}

export function HeroSection({ onEnter }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [showCity, setShowCity] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    registerGSAP();
    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(
      scanRef.current,
      { scaleY: 0, opacity: 0 },
      { scaleY: 1, opacity: 1, duration: 1.5, ease: "power2.inOut" }
    )
      .to(scanRef.current, {
        y: "100%",
        duration: 2,
        ease: "power1.inOut",
        onComplete: () => setShowCity(true),
      })
      .to({}, {
        duration: 1,
        onStart: () => setPhase(1),
      })
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 60, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" },
        "-=0.5"
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6"
      )
      .fromTo(
        buttonsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4"
      )
      .call(() => setRevealed(true));

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative h-screen w-full overflow-hidden"
    >
      <EarthCanvas phase={phase} showCity={showCity} />

      {/* Scan line overlay */}
      <div
        ref={scanRef}
        className="absolute inset-x-0 top-0 h-full origin-top z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(124,77,255,0.3) 45%, rgba(0,229,255,0.2) 50%, rgba(124,77,255,0.3) 55%, transparent 100%)",
        }}
      />

      {/* Mirror flip gradient */}
      <div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, transparent 50%, rgba(18,8,40,0.8) 50%)",
          opacity: showCity ? 0.6 : 0,
          transition: "opacity 2s ease",
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-24 md:pb-32 px-6">
        <h1
          ref={titleRef}
          className="font-display text-4xl md:text-6xl lg:text-7xl text-center text-white neon-text opacity-0 mb-6"
        >
          {SITE.tagline}
        </h1>
        <p
          ref={subtitleRef}
          className="text-base md:text-xl text-white/70 text-center max-w-2xl mb-10 opacity-0 leading-relaxed"
        >
          {SITE.subtitle}
        </p>
        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 opacity-0">
          <NeonButton onClick={onEnter}>进入镜相世界</NeonButton>
          <NeonButton
            variant="secondary"
            onClick={() => {
              onEnter();
              setTimeout(() => {
                document.getElementById("mirror-world")?.scrollIntoView({ behavior: "smooth" });
              }, 500);
            }}
          >
            观看世界预告
          </NeonButton>
        </div>
      </div>

      {/* Scroll hint */}
      {revealed && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-[#7c4dff] rounded-full animate-pulse" />
          </div>
        </div>
      )}
    </section>
  );
}
