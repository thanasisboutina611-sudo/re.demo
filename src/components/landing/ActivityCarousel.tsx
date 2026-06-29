"use client";

import { useRef } from "react";
import Image from "next/image";
import { ACTIVITY_CAROUSEL } from "@/lib/constants";
import { TiltCard } from "@/components/ui/TiltCard";

export function ActivityCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative px-6 py-16 max-w-[1400px] mx-auto w-full">
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="font-en text-xs text-[#448aff] tracking-[0.3em] uppercase">
            Immersive Open World
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
            沉浸式开放世界
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/60 hover:text-white transition-colors"
            aria-label="Previous"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/60 hover:text-white transition-colors"
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
      >
        {ACTIVITY_CAROUSEL.map((item) => (
          <TiltCard key={item.id} className="snap-start shrink-0 w-[200px] md:w-[240px]">
            <div className="glass-card rounded-2xl overflow-hidden h-full">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={item.scene}
                  alt={item.label}
                  fill
                  className="object-cover"
                  sizes="240px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-en text-[10px] text-white/50 tracking-wider">{item.labelEn}</p>
                  <p className="text-white font-medium">{item.label}</p>
                </div>
              </div>
              <div className="p-3">
                <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
