/**
 * @file StakingPage.tsx
 * @description 设计稿 Screen 06 — 质押挖矿（状态摘要 + 三档计划）
 */
"use client";

import { useState } from "react";
import { ScreenLayout } from "@/components/relife/ScreenLayout";
import { STAKING_STATUS, STAKING_TIERS } from "@/lib/relife-data";

export function StakingPage() {
  const [plan, setPlan] = useState(0);

  return (
    <ScreenLayout
      screenNo="06"
      title="质押挖矿"
      subtitle="质押 REL 代币，赚取丰厚奖励"
      heroImage="/assets/generated/env-snow.png"
    >
      <div className="rl-stake-summary" data-reveal="up">
        <div className="rl-stake-row">
          <span>已质押数量</span>
          <div>
            <strong>{STAKING_STATUS.staked} REL</strong>
            <small>{STAKING_STATUS.stakedCny}</small>
          </div>
        </div>
        <div className="rl-stake-row">
          <span>预计收益</span>
          <strong>{STAKING_STATUS.estimatedCny}</strong>
        </div>
        <div className="rl-stake-row">
          <span>APY</span>
          <strong className="rl-apy-badge">{STAKING_STATUS.apy}%</strong>
        </div>
        <div className="rl-stake-row">
          <span>锁定到期</span>
          <strong>{STAKING_STATUS.lockDays} 天</strong>
        </div>
      </div>

      <div className="rl-stake-actions" data-reveal="up">
        <button type="button" className="rl-btn-primary rl-btn-block">质押</button>
        <button type="button" className="rl-btn-outline rl-btn-block">赎回</button>
      </div>

      <div className="rl-section-label" data-reveal="up">质押计划</div>
      <div className="rl-plan-row">
        {STAKING_TIERS.map((tier, i) => (
          <button
            key={tier.days}
            type="button"
            className={`rl-plan-card hover-lift ${plan === i ? "is-active" : ""}`}
            data-reveal="scale"
            data-delay={i * 0.06}
            onClick={() => setPlan(i)}
          >
            <span>{tier.label}</span>
            <strong>{tier.apy}%</strong>
            <small>APY</small>
          </button>
        ))}
      </div>
    </ScreenLayout>
  );
}
