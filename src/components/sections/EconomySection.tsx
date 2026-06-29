"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, registerGSAP } from "@/lib/gsap";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ECONOMY_CYCLE, NFT_ITEMS } from "@/lib/constants";

export function EconomySection() {
  const floatRef = useRef<HTMLDivElement>(null);
  const cycleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    const items = floatRef.current?.querySelectorAll(".nft-float");
    items?.forEach((item, i) => {
      gsap.to(item, {
        y: "+=16",
        duration: 2 + (i % 3) * 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.15,
      });
    });

    const cycleItems = cycleRef.current?.querySelectorAll(".cycle-node");
    if (cycleItems) {
      gsap.fromTo(
        cycleItems,
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          duration: 0.6,
          scrollTrigger: { trigger: cycleRef.current, start: "top 75%" },
        }
      );
    }
  }, []);

  const positions = [
    { left: 15, top: 20 },
    { left: 75, top: 15 },
    { left: 50, top: 45 },
    { left: 25, top: 65 },
    { left: 70, top: 60 },
    { left: 40, top: 25 },
    { left: 85, top: 45 },
    { left: 10, top: 45 },
    { left: 60, top: 75 },
  ];

  return (
    <SectionWrapper id="economy" label="On-Chain Economy · 链上经济">
      <div className="section-content py-20">
        <div className="text-center mb-12">
          <span className="font-en text-xs text-[#448aff] tracking-[0.3em] uppercase">
            On-Chain Economy
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-white mt-2">链上经济</h2>
        </div>

        <div
          ref={floatRef}
          className="relative h-72 md:h-96 mb-16 overflow-hidden rounded-3xl glass-card max-w-4xl mx-auto"
        >
          {NFT_ITEMS.map((item, i) => (
            <div
              key={item.label}
              className="nft-float absolute flex flex-col items-center gap-1"
              style={{
                left: `${positions[i].left}%`,
                top: `${positions[i].top}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="glass-card rounded-xl p-2 w-20 h-20 flex items-center justify-center overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.label}
                  width={64}
                  height={64}
                  className="object-cover rounded-lg drop-shadow-lg"
                />
              </div>
              <span className="text-[10px] text-white/50">{item.label}</span>
            </div>
          ))}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <Image
                src="/assets/generated/feature-own.png"
                alt="NFT"
                width={120}
                height={120}
                className="object-contain mx-auto mb-2 drop-shadow-[0_0_30px_rgba(124,77,255,0.5)]"
              />
              <p className="font-display text-xl text-[#ffd54f]">NFT</p>
              <p className="text-white/40 text-xs mt-1">All Assets On-Chain</p>
            </div>
          </div>
        </div>

        <div ref={cycleRef} className="flex flex-wrap justify-center items-center gap-2 md:gap-3">
          {ECONOMY_CYCLE.map((node, i) => (
            <div key={node} className="flex items-center gap-2 md:gap-3">
              <div className="cycle-node glass-card px-5 py-3 rounded-xl text-sm text-white/80 font-medium min-w-[80px] text-center">
                {node}
              </div>
              {i < ECONOMY_CYCLE.length - 1 && (
                <span className="text-[#448aff]/50 text-lg">→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
