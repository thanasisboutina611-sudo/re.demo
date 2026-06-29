"use client";

import { AdminShell, AdmBadge, AdmPanel, AdmTable, ErrorState, LoadingState } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";

export default function AdminReappearPage() {
  const { store, loading, error, patchResource } = useAdminStore();

  if (loading) return <AdminShell title="Reappear"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="Reappear"><ErrorState message={error || "无数据"} /></AdminShell>;

  return (
    <AdminShell title="Reappear 数字人">
      <AdmPanel title={`档案列表 (${store.reappearProfiles.length})`}>
        <AdmTable
          headers={["名称", "所有者", "语气", "状态", "创建", "操作"]}
          rows={store.reappearProfiles.map((r) => [
            r.name,
            r.owner,
            r.tone,
            <AdmBadge key={r.id} status={r.status} />,
            r.createdAt,
            <select
              key={`s-${r.id}`}
              value={r.status}
              onChange={(e) =>
                patchResource("reappearProfiles", {
                  ...r,
                  status: e.target.value as "training" | "ready" | "paused",
                })
              }
              className="adm-select-sm"
            >
              <option value="training">training</option>
              <option value="ready">ready</option>
              <option value="paused">paused</option>
            </select>,
          ])}
        />
      </AdmPanel>
    </AdminShell>
  );
}
