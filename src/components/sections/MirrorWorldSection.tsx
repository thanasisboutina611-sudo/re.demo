"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, registerGSAP } from "@/lib/gsap";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { GlassCard } from "@/components/ui/GlassCard";
import { ACTIVITY_CAROUSEL } from "@/lib/constants";

const ENV_PANORAMA = [
  "/assets/generated/env-forest.png",
  "/assets/generated/env-farm.png",
  "/assets/generated/env-beach.png",
  "/assets/generated/env-snow.png",
  "/assets/generated/env-volcano.png",
  "/assets/generated/env-cyber.png",
];

export function MirrorWorldSection() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [activeActivity, setActiveActivity] = useState(0);

  useEffect(() => {
    registerGSAP();
    gsap.fromTo(
      sceneRef.current,
      { scale: 0.92, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        scrollTrigger: { trigger: sceneRef.current, start: "top 70%" },
      }
    );

    const interval = setInterval(() => {
      setActiveActivity((prev) => (prev + 1) % ACTIVITY_CAROUSEL.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = ACTIVITY_CAROUSEL[activeActivity];

  return (
    <SectionWrapper id="mirror-world" label="Mirror World">
      <div className="section-content py-20">
        <h2 className="font-display text-4xl md:text-6xl text-center text-white mb-4">
          Mirror World
        </h2>
        <p className="text-center text-white/60 text-lg mb-12 max-w-3xl mx-auto">
          现实世界的一切，都将在这里拥有数字镜像
        </p>

        <div
          ref={sceneRef}
          className="relative w-full aspect-[16/9] max-h-[60vh] rounded-3xl overflow-hidden glass-card mb-16"
        >
          <div className="absolute inset-0 bg-[#050510] flex items-end justify-center gap-1 px-2 pb-2">
            {ENV_PANORAMA.map((src) => (
              <div key={src} className="relative flex-1 h-[85%] min-w-0">
                <Image
                  src={src}
                  alt=""
                  fill
                  className="object-cover object-center opacity-90"
                  sizes="200px"
                />
              </div>
            ))}
          </div>

          <div className="absolute top-4 right-4">
            <Image
              src="/assets/generated/nft-airship.png"
              alt="飞艇"
              width={120}
              height={90}
              className="object-contain drop-shadow-lg animate-[partner-float_4s_ease-in-out_infinite]"
            />
          </div>

          <div className="absolute bottom-8 left-8 right-8">
            <GlassCard glow className="!p-4">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                  <Image
                    src={current.scene}
                    alt={current.label}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <p className="text-white font-medium">{current.label}</p>
                  <p className="text-white/50 text-sm">{current.desc}</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {ACTIVITY_CAROUSEL.map((act, i) => (
            <button
              key={act.id}
              type="button"
              onClick={() => setActiveActivity(i)}
              className={`glass-card rounded-xl p-3 text-center transition-all duration-300 cursor-pointer flex flex-col items-center gap-2 ${
                activeActivity === i
                  ? "border-[#448aff]/50 shadow-[0_0_20px_rgba(68,138,255,0.3)]"
                  : "hover:border-white/20"
              }`}
            >
              <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                <Image
                  src={act.scene}
                  alt={act.label}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <p className="text-white/90 text-sm font-medium">{act.label}</p>
            </button>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
