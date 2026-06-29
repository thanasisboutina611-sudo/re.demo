"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TiltCard } from "@/components/ui/TiltCard";
import { WORLD_REGIONS, PLAYER_CREATES } from "@/lib/constants";
import { DigitalScan } from "@/components/effects/DigitalScan";

export function OpenWorldSection() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <SectionWrapper id="open-world" label="World · 开放世界">
      <div className="section-content py-20">
        <div className="text-center mb-12">
          <span className="font-en text-xs text-[#448aff] tracking-[0.3em] uppercase">
            Open World
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-white mt-2">开放世界</h2>
          <p className="text-white/50 mt-4 max-w-2xl mx-auto">
            探索生态、城市与职业区域 — 每个地点都是现实世界的数字镜像
          </p>
        </div>

        <div className="mb-12 max-w-4xl mx-auto">
          <DigitalScan />
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {WORLD_REGIONS.map((region, i) => (
            <button
              key={region.category}
              type="button"
              onClick={() => setActiveCategory(i)}
              className={`px-5 py-2 rounded-full text-sm transition-all ${
                activeCategory === i
                  ? "bg-[#448aff]/20 text-[#448aff] border border-[#448aff]/40"
                  : "glass-card text-white/50 hover:text-white/80"
              }`}
            >
              {region.category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {WORLD_REGIONS[activeCategory].locations.map((loc) => (
            <TiltCard key={loc.name}>
              <div className="glass-card rounded-2xl overflow-hidden cursor-pointer">
                <div className="relative aspect-[16/10] bg-black/40 flex items-center justify-center p-4">
                  <Image
                    src={loc.image}
                    alt={loc.name}
                    width={180}
                    height={120}
                    className="object-contain max-h-full w-auto drop-shadow-lg"
                  />
                  <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="font-en text-[10px] text-white/40">{loc.nameEn}</p>
                    <p className="text-white font-medium">{loc.name}</p>
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        <div className="text-center mb-8">
          <p className="text-white/50 mb-4">玩家创造</p>
          <div className="flex flex-wrap justify-center gap-3">
            {PLAYER_CREATES.map((item) => (
              <span key={item} className="glass-card px-5 py-2 rounded-full text-sm text-white/70">
                {item}
              </span>
            ))}
          </div>
        </div>

        <p className="text-center text-xl md:text-2xl text-white/80 font-light max-w-3xl mx-auto">
          世界不会由我们建成。
          <span className="block mt-2 bg-gradient-to-r from-[#448aff] to-[#7c4dff] bg-clip-text text-transparent font-medium">
            世界将由所有玩家共同创造。
          </span>
        </p>
      </div>
    </SectionWrapper>
  );
}
