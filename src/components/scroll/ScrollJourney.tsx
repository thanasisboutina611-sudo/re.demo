"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap, registerGSAP } from "@/lib/gsap";
import { VisionSection } from "@/components/sections/VisionSection";
import { MirrorWorldSection } from "@/components/sections/MirrorWorldSection";
import { EconomySection } from "@/components/sections/EconomySection";
import { ReappearSection } from "@/components/sections/ReappearSection";
import { TokenomicsSection } from "@/components/sections/TokenomicsSection";
import { OpenWorldSection } from "@/components/sections/OpenWorldSection";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { Footer } from "@/components/footer/Footer";
import { useLenis } from "@/hooks/useLenis";

const EarthCanvas = dynamic(
  () => import("@/components/three/EarthCanvas").then((m) => m.EarthCanvas),
  { ssr: false }
);

interface ScrollJourneyProps {
  active: boolean;
}

export function ScrollJourney({ active }: ScrollJourneyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const warpRef = useRef<HTMLDivElement>(null);
  useLenis(active);

  useEffect(() => {
    if (!active) return;
    registerGSAP();

    const ctx = gsap.context(() => {
      gsap.to(warpRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
        opacity: 1,
      });

      const sections = containerRef.current?.querySelectorAll(".journey-section");
      sections?.forEach((section) => {
        gsap.fromTo(
          section.querySelector(".section-content"),
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "top 25%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [active]);

  return (
    <div
      ref={containerRef}
      className="scroll-journey relative"
      aria-hidden={!active}
    >
      {active && (
        <>
          {/* Fixed warp-speed background — spaceship POV */}
          <div ref={warpRef} className="fixed inset-0 z-0 opacity-80 pointer-events-none">
            <EarthCanvas phase={0} showCity={false} warpMode />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.7) 70%)",
              }}
            />
          </div>

          {/* Cockpit HUD overlay */}
          <div className="fixed inset-0 z-[1] pointer-events-none">
            <div className="absolute inset-8 border border-white/5 rounded-3xl" />
            <div className="absolute top-1/2 left-8 w-16 h-px bg-gradient-to-r from-[#7c4dff]/50 to-transparent" />
            <div className="absolute top-1/2 right-8 w-16 h-px bg-gradient-to-l from-[#7c4dff]/50 to-transparent" />
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 font-display text-[10px] tracking-[0.5em] text-white/20 uppercase">
              Mirror World · Flight Mode
            </div>
          </div>
        </>
      )}

      <div className={`relative z-10 ${active ? "" : "invisible h-0 overflow-hidden"}`}>
        <div className="journey-section">
          <VisionSection />
        </div>
        <div className="journey-section">
          <MirrorWorldSection />
        </div>
        <div className="journey-section">
          <EconomySection />
        </div>
        <div className="journey-section">
          <ReappearSection />
        </div>
        <div className="journey-section">
          <TokenomicsSection />
        </div>
        <div className="journey-section">
          <OpenWorldSection />
        </div>
        <div className="journey-section">
          <RoadmapSection />
        </div>
        <div className="journey-section">
          <TeamSection />
        </div>
        <div className="journey-section">
          <PartnersSection />
        </div>
        <div className="journey-section">
          <FAQSection />
        </div>
        <Footer />
      </div>
    </div>
  );
}
