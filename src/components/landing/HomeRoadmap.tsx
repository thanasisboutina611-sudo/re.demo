"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGSAP } from "@/lib/gsap";
import { ROADMAP } from "@/lib/constants";

export function HomeRoadmap() {
  const sectionRef = useRef<HTMLElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    gsap.to(shipRef.current, {
      x: "+=200",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
      },
    });
  }, []);

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="relative px-6 py-16 overflow-hidden"
    >
      {/* Nebula background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628] via-[#1a237e]/30 to-[#0a0520]" />
      <div className="absolute inset-0 opacity-40">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white"
            style={{
              left: `${(i * 17 + 5) % 100}%`,
              top: `${(i * 23 + 10) % 100}%`,
              opacity: 0.2 + (i % 5) * 0.1,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-[1400px] mx-auto">
        <div className="mb-10">
          <span className="font-en text-xs text-[#448aff] tracking-[0.3em] uppercase">
            Roadmap
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">发展路线图</h2>
        </div>

        {/* Spaceship */}
        <div
          ref={shipRef}
          className="absolute top-1/2 left-8 w-8 h-8 z-10 hidden md:block"
        >
          <div
            className="w-full h-full bg-gradient-to-r from-[#448aff] to-[#7c4dff] rotate-45 shadow-[0_0_20px_#448aff]"
            style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
          />
        </div>

        {/* Horizontal timeline */}
        <div className="relative">
          <div className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#448aff]/50 to-transparent hidden md:block" />

          <div className="flex flex-col md:flex-row gap-4 md:gap-0 md:justify-between overflow-x-auto pb-4">
            {ROADMAP.map((phase, i) => (
              <div
                key={phase.year}
                className="flex-shrink-0 md:flex-1 md:max-w-[200px] relative"
              >
                <div className="hidden md:flex justify-center mb-4">
                  <div
                    className="w-4 h-4 rounded-full border-2 border-[#448aff] bg-[#0a1628] z-10"
                    style={{
                      boxShadow: "0 0 12px rgba(68,138,255,0.6)",
                    }}
                  />
                </div>
                <div className="glass-card rounded-xl p-4 md:mx-2">
                  <p className="font-display text-[#448aff] text-xs tracking-wider mb-1">
                    {phase.year}
                  </p>
                  <p className="text-white font-medium text-sm mb-2">{phase.label}</p>
                  <ul className="space-y-1">
                    {phase.items.map((item) => (
                      <li key={item} className="text-white/40 text-xs">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {i < ROADMAP.length - 1 && (
                  <span className="md:hidden text-[#448aff]/30 text-center block py-1">↓</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
