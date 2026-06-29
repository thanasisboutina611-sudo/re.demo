/**
 * @file MetaversePage.tsx
 * @description 设计稿 Screen 03 — 元宇宙职业选择
 */
"use client";

import Image from "next/image";
import { useState } from "react";
import { ScreenLayout } from "@/components/relife/ScreenLayout";
import { METAVERSE_CLASSES, METAVERSE_FEATURES } from "@/lib/relife-data";

export function MetaversePage() {
  const [selected, setSelected] = useState<(typeof METAVERSE_CLASSES)[number]["id"]>(METAVERSE_CLASSES[0].id);

  return (
    <ScreenLayout
      screenNo="03"
      title="元宇宙"
      subtitle="在开放世界中自由探索与建设，创造属于你的独特生活"
      heroImage="/assets/generated/env-castle.png"
    >
      <div className="rl-feature-row" data-reveal="up">
        {METAVERSE_FEATURES.map((f) => (
          <div key={f.label} className="rl-feature-pill">
            <span>{f.icon}</span>
            <small>{f.label}</small>
          </div>
        ))}
      </div>

      <div className="rl-section-label" data-reveal="up">选择职业</div>
      <div className="rl-class-scroll">
        {METAVERSE_CLASSES.map((cls, i) => (
          <button
            key={cls.id}
            type="button"
            className={`rl-class-pick hover-lift ${selected === cls.id ? "is-active" : ""}`}
            data-reveal="scale"
            data-delay={i * 0.05}
            onClick={() => setSelected(cls.id)}
          >
            <div className="rl-class-pick-img">
              <Image src={cls.image} alt={cls.name} fill sizes="100px" />
            </div>
            <b>{cls.name}</b>
            <small>{cls.price.toFixed(2)} REL</small>
          </button>
        ))}
      </div>

      <button type="button" className="rl-btn-primary rl-btn-block" data-reveal="up">
        进入世界
      </button>
    </ScreenLayout>
  );
}
