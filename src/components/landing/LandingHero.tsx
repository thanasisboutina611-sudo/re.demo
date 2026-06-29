"use client";

import Image from "next/image";
import { SITE, FEATURE_CARDS, HERO_TAGS } from "@/lib/constants";
import { TiltCard } from "@/components/ui/TiltCard";
import { PulseButton } from "@/components/ui/PulseButton";
import { TypewriterText } from "@/components/ui/TypewriterText";

export function LandingHero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/50 via-[#0a1628]/25 to-[#0a0e1a]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/70 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center pt-28 pb-8 px-6 max-w-[1400px] mx-auto w-full">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-2">
            {SITE.tagline}
          </h1>
          <p
            className="font-en text-4xl md:text-5xl text-white/80 italic mb-4"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {SITE.taglineEn}
          </p>
          <p className="text-base md:text-lg text-white/60 mb-4 max-w-lg leading-relaxed">
            {SITE.subtitle}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {HERO_TAGS.map((tag, i) => (
              <span key={tag} className="text-white/40 text-xs md:text-sm">
                {i > 0 && <span className="mr-2 opacity-30">×</span>}
                {tag}
              </span>
            ))}
          </div>

          <div className="mb-6">
            <TypewriterText text={SITE.typewriter} className="text-[#448aff]/90" />
          </div>

          <div className="flex flex-wrap gap-4">
            <PulseButton href="#mirror-world">进入镜相世界</PulseButton>
            <PulseButton variant="ghost">
              <span className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 ml-0.5">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                观看预告片
              </span>
            </PulseButton>
          </div>
        </div>
      </div>

      <div className="relative z-10 px-6 pb-6 max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {FEATURE_CARDS.map((card) => (
            <TiltCard key={card.titleEn}>
              <div className="glass-card rounded-2xl p-4 md:p-5 cursor-pointer h-full">
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-3">
                  <Image
                    src={card.image}
                    alt={card.titleCn}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 50vw, 20vw"
                  />
                </div>
                <p className="font-en text-[11px] text-white/40 tracking-wide mb-0.5">
                  {card.titleEn}
                </p>
                <p className="text-sm font-medium text-white/90">{card.titleCn}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
