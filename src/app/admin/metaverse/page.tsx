"use client";

import { AdminShell, AdmPanel, AdmTable, ErrorState, LoadingState } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";

export default function AdminMetaversePage() {
  const { store, loading, error, patchResource } = useAdminStore();

  if (loading) return <AdminShell title="元宇宙职业"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="元宇宙职业"><ErrorState message={error || "无数据"} /></AdminShell>;

  return (
    <AdminShell title="元宇宙职业">
      <AdmPanel title="职业配置">
        <AdmTable
          headers={["职业", "价格 (REL)", "图片", "启用", "操作"]}
          rows={store.classes.map((c) => [
            c.name,
            c.price,
            c.image,
            c.enabled ? "✓" : "✗",
            <button key={c.id} type="button" className="adm-btn adm-btn-sm" onClick={() => patchResource("classes", { ...c, enabled: !c.enabled })}>
              {c.enabled ? "禁用" : "启用"}
            </button>,
          ])}
        />
      </AdmPanel>
    </AdminShell>
  );
}
