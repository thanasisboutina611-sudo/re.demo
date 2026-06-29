/**
 * @file NodesPage.tsx
 * @description 设计稿 Screen 07 — 节点计划（收益统计 + 申请要求手风琴）
 */
"use client";

import { useState } from "react";
import Link from "next/link";
import { ScreenLayout } from "@/components/relife/ScreenLayout";
import { NODE_INFO } from "@/lib/relife-data";

export function NodesPage() {
  const [openReq, setOpenReq] = useState<number | null>(0);

  return (
    <ScreenLayout
      screenNo="07"
      title="节点计划"
      subtitle="运行节点，支持网络，获得持续收益"
      heroImage="/assets/buildings/pagoda.png"
    >
      <div className="rl-node-earnings" data-reveal="up">
        <div>
          <small>年化收益</small>
          <strong>{NODE_INFO.apy}%</strong>
        </div>
        <div>
          <small>活跃节点</small>
          <strong>{NODE_INFO.activeNodes.toLocaleString()}</strong>
        </div>
        <div>
          <small>总质押 REL</small>
          <strong>{NODE_INFO.totalStaked}</strong>
        </div>
      </div>

      <div className="rl-section-label" data-reveal="up">成为节点</div>
      <div className="rl-accordion" data-reveal="up">
        {NODE_INFO.requirements.map((req, i) => (
          <div key={req.title} className={`rl-acc-item ${openReq === i ? "is-open" : ""}`}>
            <button type="button" className="rl-acc-head" onClick={() => setOpenReq(openReq === i ? null : i)}>
              <span>{req.title}</span>
              <span className="rl-acc-val">{req.value}</span>
              <i>›</i>
            </button>
            {openReq === i && (
              <div className="rl-acc-body">
                满足 {req.title} 要求后，即可申请运行 Re:Life 网络节点并获得持续 REL 奖励。
              </div>
            )}
          </div>
        ))}
      </div>

      <button type="button" className="rl-btn-primary rl-btn-block" data-reveal="up">
        申请成为节点
      </button>
      <Link href="/tokenomics" className="rl-learn-more" data-reveal="up">
        了解更多 →
      </Link>
    </ScreenLayout>
  );
}
