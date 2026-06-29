"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGSAP } from "@/lib/gsap";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { VISION_PIPELINE, VISION_KEYWORDS } from "@/lib/constants";

export function VisionSection() {
  const pipelineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    const items = pipelineRef.current?.querySelectorAll(".pipeline-item");
    if (!items) return;

    gsap.fromTo(
      items,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.3,
        duration: 0.8,
        scrollTrigger: {
          trigger: pipelineRef.current,
          start: "top 70%",
        },
      }
    );

    gsap.fromTo(
      headlineRef.current,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <SectionWrapper id="vision" label="01 · Vision">
      <div className="section-content text-center py-20">
        <h2 className="font-display text-3xl md:text-5xl text-white/90 mb-16">
          我们的愿景
        </h2>

        <div ref={pipelineRef} className="flex flex-col items-center gap-2 mb-20">
          {VISION_PIPELINE.map((step, i) => (
            <div key={step} className="pipeline-item flex flex-col items-center">
              <div className="glass-neumorph px-8 py-3 rounded-full text-sm md:text-base text-white/80">
                {step}
              </div>
              {i < VISION_PIPELINE.length - 1 && (
                <div className="text-[#7c4dff]/60 text-xl my-1">↓</div>
              )}
            </div>
          ))}
        </div>

        <div ref={headlineRef} className="mb-12">
          <p className="text-lg md:text-xl text-white/50 mb-4">
            我们并不是创造一个游戏。
          </p>
          <p className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-[#7c4dff] via-[#e040fb] to-[#ffd54f] bg-clip-text text-transparent">
            我们创造的是一个新的文明。
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {VISION_KEYWORDS.map((kw) => (
            <span
              key={kw}
              className="glass px-5 py-2 rounded-full text-sm text-white/70 glow-hover"
            >
              {kw}
            </span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
