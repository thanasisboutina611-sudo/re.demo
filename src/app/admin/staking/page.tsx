"use client";

import { useState } from "react";
import { AdminShell, AdmPanel, ErrorState, LoadingState } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";

import type { AdminStore } from "@/lib/admin/types";

export default function AdminStakingPage() {
  const { store, loading, error, saveStore } = useAdminStore();
  const [tiers, setTiers] = useState<AdminStore["stakingTiers"] | null>(null);
  const [saved, setSaved] = useState(false);

  if (loading) return <AdminShell title="质押配置"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="质押配置"><ErrorState message={error || "无数据"} /></AdminShell>;

  const data = tiers ?? store.stakingTiers;

  const save = async () => {
    await saveStore({ stakingTiers: data });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AdminShell title="质押配置">
      <AdmPanel title="质押档位 APY" actions={saved ? <span className="adm-up">已保存</span> : null}>
        <div className="adm-tier-edit">
          {data.map((tier, i) => (
            <div key={tier.id} className="adm-tier-row">
              <span>{tier.label}</span>
              <label>
                APY %
                <input
                  type="number"
                  step="0.1"
                  value={tier.apy}
                  onChange={(e) => {
                    const next = [...data];
                    next[i] = { ...tier, apy: Number(e.target.value) };
                    setTiers(next);
                  }}
                />
              </label>
            </div>
          ))}
        </div>
        <button type="button" className="adm-btn adm-btn-primary" onClick={save}>保存配置</button>
      </AdmPanel>
    </AdminShell>
  );
}
