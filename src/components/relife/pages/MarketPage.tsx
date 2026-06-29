/**
 * @file MarketPage.tsx
 * @description 设计稿 Screen 04 — NFT 市场（分类 Tab + 2×4 网格）
 */
"use client";

import Image from "next/image";
import { useState } from "react";
import { ScreenLayout } from "@/components/relife/ScreenLayout";
import { NFT_CATEGORIES, NFT_MARKET } from "@/lib/relife-data";

export function MarketPage() {
  const [category, setCategory] = useState<(typeof NFT_CATEGORIES)[number]>("全部");
  const filtered =
    category === "全部" ? NFT_MARKET : NFT_MARKET.filter((n) => n.category === category);

  return (
    <ScreenLayout
      screenNo="04"
      title="NFT 市场"
      subtitle="交易土地、房屋、道具等 NFT 资产"
      heroImage="/assets/generated/env-farm.png"
    >
      <div className="rl-filter-tabs" data-reveal="up">
        {NFT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={category === cat ? "is-active" : ""}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="rl-market-grid-2x4">
        {filtered.map((item, i) => (
          <article key={item.name} className="rl-market-item hover-lift" data-reveal="up" data-delay={i * 0.04}>
            <div className="rl-market-item-img">
              <Image src={item.image} alt={item.name} fill sizes="160px" />
            </div>
            <b>{item.name}</b>
            <span>{item.price} REL</span>
          </article>
        ))}
      </div>
    </ScreenLayout>
  );
}
