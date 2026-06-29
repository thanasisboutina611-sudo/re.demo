"use client";

import { useState } from "react";
import { AdminShell, AdmPanel, ErrorState, LoadingState } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";

import type { AdminStore } from "@/lib/admin/types";

export default function AdminTokenPage() {
  const { store, loading, error, saveStore } = useAdminStore();
  const [token, setToken] = useState<AdminStore["token"] | null>(null);
  const [saved, setSaved] = useState(false);

  if (loading) return <AdminShell title="代币经济"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="代币经济"><ErrorState message={error || "无数据"} /></AdminShell>;

  const data = token ?? store.token;

  const save = async () => {
    await saveStore({ token: data });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AdminShell title="代币经济">
      <AdmPanel title="$REL 代币参数" actions={saved ? <span className="adm-up">已保存</span> : null}>
        <div className="adm-form-grid">
          <label>当前价格 ($)<input type="number" step="0.0001" value={data.price} onChange={(e) => setToken({ ...data, price: Number(e.target.value) })} /></label>
          <label>24H 涨跌 (%)<input type="number" step="0.01" value={data.change24h} onChange={(e) => setToken({ ...data, change24h: Number(e.target.value) })} /></label>
          <label>市值<input value={data.marketCap} onChange={(e) => setToken({ ...data, marketCap: e.target.value })} /></label>
          <label>流通量<input value={data.circulating} onChange={(e) => setToken({ ...data, circulating: e.target.value })} /></label>
          <label>总供应量<input value={data.totalSupply} onChange={(e) => setToken({ ...data, totalSupply: e.target.value })} /></label>
        </div>
        <button type="button" className="adm-btn adm-btn-primary" onClick={save}>保存代币配置</button>
      </AdmPanel>
    </AdminShell>
  );
}
