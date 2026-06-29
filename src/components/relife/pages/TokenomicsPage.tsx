/**
 * @file TokenomicsPage.tsx
 * @description 设计稿 Screen 05 — 代币经济（ECharts 折线 + 饼图）
 */
"use client";

import ReactECharts from "echarts-for-react";
import { ScreenLayout } from "@/components/relife/ScreenLayout";
import {
  RELIFE,
  TOKEN_ALLOCATION,
  TOKEN_CHART,
  TOKEN_STATS,
  TOKEN_USES_UI,
} from "@/lib/relife-data";

export function TokenomicsPage() {
  const lineOption = {
    backgroundColor: "transparent",
    grid: { left: 8, right: 8, top: 8, bottom: 8 },
    xAxis: { type: "category", show: false, data: TOKEN_CHART.map((_, i) => i) },
    yAxis: { type: "value", show: false },
    series: [{
      data: [...TOKEN_CHART],
      type: "line",
      smooth: true,
      symbol: "none",
      areaStyle: { color: "rgba(107,70,254,0.12)" },
      lineStyle: { color: "#6B46FE", width: 2.5 },
    }],
  };

  const pieOption = {
    backgroundColor: "transparent",
    tooltip: { trigger: "item" as const },
    legend: { orient: "vertical" as const, right: 0, top: "center", textStyle: { fontSize: 11, color: "#666" } },
    series: [{
      type: "pie" as const,
      radius: ["48%", "72%"],
      center: ["35%", "50%"],
      padAngle: 2,
      label: { show: false },
      data: TOKEN_ALLOCATION.map((d) => ({ name: `${d.name} ${d.value}%`, value: d.value })),
      color: TOKEN_ALLOCATION.map((d) => d.color),
    }],
  };

  return (
    <ScreenLayout
      screenNo="05"
      title="代币经济"
      subtitle="合理的代币经济模型，保障生态健康发展"
      heroImage="/assets/generated/env-harbor.png"
    >
      <div className="rl-token-box" data-reveal="up">
        <div className="rl-token-price-row">
          <span>{RELIFE.token} 代币</span>
          <div>
            <strong>${RELIFE.tokenPrice}</strong>
            <em className="rl-up">+{RELIFE.tokenChange}%</em>
          </div>
        </div>
        <ReactECharts option={lineOption} style={{ height: 120 }} opts={{ renderer: "canvas" }} />
        <div className="rl-token-stats-row">
          <div><small>市值</small><b>{TOKEN_STATS.marketCap}</b></div>
          <div><small>流通量</small><b>{TOKEN_STATS.circulating}</b></div>
          <div><small>总量</small><b>{TOKEN_STATS.totalSupply}</b></div>
        </div>
      </div>

      <div className="rl-section-label" data-reveal="up">代币用途</div>
      <div className="rl-use-row" data-reveal="up">
        {TOKEN_USES_UI.map((use) => (
          <div key={use.label} className="rl-use-icon hover-lift">
            <span>{use.icon}</span>
            <small>{use.label}</small>
          </div>
        ))}
      </div>

      <div className="rl-section-label" data-reveal="up">代币分配</div>
      <div className="rl-panel rl-panel-flat" data-reveal="scale">
        <ReactECharts option={pieOption} style={{ height: 220 }} opts={{ renderer: "canvas" }} />
      </div>
    </ScreenLayout>
  );
}
