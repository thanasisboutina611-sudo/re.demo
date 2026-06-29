"use client";

import { useState } from "react";
import { AdminShell, AdmPanel, ErrorState, LoadingState } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";

import type { AdminStore } from "@/lib/admin/types";

export default function AdminSettingsPage() {
  const { store, loading, error, saveStore } = useAdminStore();
  const [site, setSite] = useState<AdminStore["site"] | null>(null);
  const [saved, setSaved] = useState(false);

  if (loading) return <AdminShell title="站点设置"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="站点设置"><ErrorState message={error || "无数据"} /></AdminShell>;

  const data = site ?? store.site;

  const save = async () => {
    await saveStore({ site: data });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AdminShell title="站点设置">
      <AdmPanel title="基础信息" actions={saved ? <span className="adm-up">已保存</span> : null}>
        <div className="adm-form-grid">
          <label>站点名称<input value={data.siteName} onChange={(e) => setSite({ ...data, siteName: e.target.value })} /></label>
          <label>标语<input value={data.tagline} onChange={(e) => setSite({ ...data, tagline: e.target.value })} /></label>
          <label className="adm-check">
            <input type="checkbox" checked={data.maintenance} onChange={(e) => setSite({ ...data, maintenance: e.target.checked })} />
            维护模式（开启后前台可显示维护页）
          </label>
        </div>
        <button type="button" className="adm-btn adm-btn-primary" onClick={save}>保存设置</button>
      </AdmPanel>
    </AdminShell>
  );
}
