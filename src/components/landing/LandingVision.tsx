"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { VISION_PILLARS } from "@/lib/constants";

const ParticleEarthMini = dynamic(
  () => import("@/components/effects/ParticleEarthMini").then((m) => m.ParticleEarthMini),
  { ssr: false }
);

export function LandingVision() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [digitalTwin, setDigitalTwin] = useState(true);

  return (
    <section className="relative px-6 py-10 max-w-[1400px] mx-auto w-full">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <div className="flex items-baseline gap-3 mb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white">我们的愿景</h2>
            <span className="font-en text-sm text-[#448aff] tracking-widest uppercase">
              Our Vision
            </span>
          </div>
          <p className="text-white/55 leading-relaxed mb-8 text-sm md:text-base">
            我们并不是在创造一个游戏，而是在构建一个由玩家共同创造的平行世界。
            基于数字孪生、AI 与区块链技术，让现实世界的万物在镜相世界中拥有数字镜像。
          </p>

          <div className="flex flex-wrap gap-4 md:gap-6">
            {VISION_PILLARS.map((pillar) => (
              <div key={pillar.label} className="flex flex-col items-center gap-2 group">
                <div
                  className="w-14 h-14 rounded-full glass-card flex items-center justify-center text-xl group-hover:scale-110 transition-transform"
                  style={{
                    boxShadow: `0 0 20px ${pillar.color}33`,
                    borderColor: `${pillar.color}44`,
                  }}
                >
                  {pillar.icon}
                </div>
                <span className="text-xs text-white/60 whitespace-nowrap">{pillar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Video / Particle Earth */}
        <div className="relative">
          <div className="absolute -top-3 right-4 z-10 flex items-center gap-2 glass-card rounded-full px-3 py-1.5">
            <span className="text-[10px] text-white/50">Digital Twin</span>
            <button
              type="button"
              onClick={() => setDigitalTwin(!digitalTwin)}
              className={`w-10 h-5 rounded-full transition-colors relative ${
                digitalTwin ? "bg-[#448aff]" : "bg-white/20"
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                  digitalTwin ? "left-5" : "left-0.5"
                }`}
              />
            </button>
          </div>

          <div
            className="relative rounded-2xl overflow-hidden glass-card aspect-video cursor-pointer group"
            onClick={() => setVideoOpen(true)}
            onKeyDown={(e) => e.key === "Enter" && setVideoOpen(true)}
            role="button"
            tabIndex={0}
          >
            {digitalTwin ? (
              <ParticleEarthMini />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a3a2a] via-[#2d5016] to-[#1a237e]" />
            )}

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
              <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-all mb-4">
                <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7 ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-white/80 text-sm font-medium">什么是镜相世界？</p>
              <p className="text-white/40 text-xs mt-1">2:45 了解我们的世界观</p>
            </div>
          </div>
        </div>
      </div>

      {videoOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-6"
          onClick={() => setVideoOpen(false)}
          role="dialog"
        >
          <div className="glass-card rounded-2xl p-8 max-w-lg text-center">
            <p className="text-white/80 mb-4">预告片即将上线</p>
            <p className="text-white/40 text-sm mb-6">请提供视频 URL 以接入播放器</p>
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className="px-6 py-2 rounded-full bg-[#448aff] text-white text-sm"
            >
              关闭
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
