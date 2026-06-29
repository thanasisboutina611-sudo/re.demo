"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGSAP } from "@/lib/gsap";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ROADMAP } from "@/lib/constants";

export function RoadmapSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    gsap.to(shipRef.current, {
      y: "+=300",
      scrollTrigger: {
        trigger: lineRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
      },
    });

    const milestones = lineRef.current?.querySelectorAll(".milestone");
    milestones?.forEach((m) => {
      gsap.fromTo(
        m,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          scrollTrigger: { trigger: m, start: "top 85%" },
        }
      );
    });
  }, []);

  return (
    <SectionWrapper id="roadmap" label="07 · Roadmap">
      <div className="section-content py-20">
        <h2 className="font-display text-3xl md:text-5xl text-center text-white mb-16">
          路线图
        </h2>

        <div ref={lineRef} className="relative max-w-2xl mx-auto pl-12">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-[#7c4dff] via-[#e040fb] to-transparent" />

          {/* Flying ship indicator */}
          <div
            ref={shipRef}
            className="absolute left-3 top-0 w-5 h-5 z-10"
          >
            <div className="w-full h-full bg-[#7c4dff] rotate-45 shadow-[0_0_15px_#7c4dff]" />
          </div>

          {ROADMAP.map((phase) => (
            <div key={phase.year} className="milestone relative mb-12">
              <div className="absolute -left-7 top-1 w-3 h-3 rounded-full bg-[#e040fb] shadow-[0_0_10px_#e040fb]" />
              <p className="font-display text-[#7c4dff] text-sm tracking-wider mb-3">
                {phase.year}
              </p>
              <div className="space-y-2">
                {phase.items.map((item) => (
                  <div key={item} className="glass-neumorph rounded-xl px-5 py-3 text-white/80 text-sm">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
