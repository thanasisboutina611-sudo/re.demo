"use client";

import { useState } from "react";
import { AdminShell, AdmPanel, AdmTable, ErrorState, LoadingState } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";

export default function AdminNftsPage() {
  const { store, loading, error, patchResource, deleteResource, addResource } = useAdminStore();
  const [form, setForm] = useState({ name: "", category: "道具", price: "1", image: "/assets/generated/nft-land.png" });

  if (loading) return <AdminShell title="NFT 市场"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="NFT 市场"><ErrorState message={error || "无数据"} /></AdminShell>;

  const add = async () => {
    await addResource("nfts", { ...form, price: Number(form.price), listed: true });
    setForm({ name: "", category: "道具", price: "1", image: "/assets/generated/nft-land.png" });
  };

  return (
    <AdminShell title="NFT 市场">
      <AdmPanel title="添加上架 NFT">
        <div className="adm-form-row">
          <input placeholder="名称" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {["土地", "房屋", "道具", "坐骑"].map((c) => <option key={c}>{c}</option>)}
          </select>
          <input placeholder="价格 REL" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input placeholder="图片路径" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <button type="button" className="adm-btn adm-btn-primary" onClick={add}>添加</button>
        </div>
      </AdmPanel>
      <AdmPanel title={`NFT 列表 (${store.nfts.length})`}>
        <AdmTable
          headers={["名称", "分类", "价格", "上架", "操作"]}
          rows={store.nfts.map((n) => [
            n.name,
            n.category,
            `${n.price} REL`,
            n.listed ? "是" : "否",
            <span key={n.id} className="adm-actions">
              <button type="button" className="adm-btn adm-btn-sm" onClick={() => patchResource("nfts", { ...n, listed: !n.listed })}>
                {n.listed ? "下架" : "上架"}
              </button>
              <button type="button" className="adm-btn adm-btn-sm adm-btn-danger" onClick={() => deleteResource("nfts", n.id)}>删除</button>
            </span>,
          ])}
        />
      </AdmPanel>
    </AdminShell>
  );
}
