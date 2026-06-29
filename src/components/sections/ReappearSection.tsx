"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, registerGSAP } from "@/lib/gsap";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { REAPPEAR_STEPS, REAPPEAR_FEATURES } from "@/lib/constants";

export function ReappearSection() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    gsap.to(glowRef.current, {
      scale: 1.15,
      opacity: 0.7,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <SectionWrapper
      id="reappear"
      label="Reappear · 重现"
      className="!bg-gradient-to-b from-[#050510] via-[#0a0a20] to-[#050510]"
    >
      <div className="section-content py-20">
        <div className="text-center mb-12">
          <span className="font-en text-xs text-[#448aff] tracking-[0.3em] uppercase">
            Reappear
          </span>
          <h2 className="text-3xl md:text-4xl text-white/95 mt-2 font-bold">重现</h2>
          <p className="text-white/50 mt-3 max-w-xl mx-auto text-sm">
            数字化重现、纪念与陪伴 — 基于合法授权，遵守隐私与伦理规范
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div className="relative aspect-square max-w-md mx-auto w-full">
            <div
              ref={glowRef}
              className="absolute inset-12 rounded-full bg-[#448aff]/15 blur-3xl"
            />
            <div className="absolute inset-8 rounded-full border border-[#448aff]/30 animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src="/assets/generated/team-priestess.png"
                alt="数字人"
                width={280}
                height={280}
                className="object-cover rounded-full drop-shadow-[0_0_40px_rgba(68,138,255,0.5)]"
              />
            </div>
          </div>

          <div className="space-y-4">
            {REAPPEAR_STEPS.map((step) => (
              <div
                key={step.step}
                className="glass-card rounded-xl p-5 flex gap-4 items-start hover:border-[#448aff]/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#448aff]/20 border border-[#448aff]/40 flex items-center justify-center shrink-0">
                  <span className="font-display text-[#448aff] text-sm">{step.step}</span>
                </div>
                <div>
                  <p className="text-white font-medium mb-1">{step.title}</p>
                  <p className="text-white/40 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-2 pt-4">
              {REAPPEAR_FEATURES.map((f) => (
                <span
                  key={f}
                  className="px-3 py-1 rounded-full text-xs text-white/50 border border-white/10"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
