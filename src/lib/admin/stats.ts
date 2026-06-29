import type { AdminStore } from "./types";

export function getDashboardStats(store: AdminStore) {
  return {
    totalUsers: store.users.length,
    activeUsers: store.users.filter((u) => u.status === "active").length,
    listedNfts: store.nfts.filter((n) => n.listed).length,
    pendingNodes: store.nodeApplications.filter((n) => n.status === "pending").length,
    trainingProfiles: store.reappearProfiles.filter((r) => r.status === "training").length,
    tokenPrice: store.token.price,
    activeNodes: store.nodeStats.activeNodes,
  };
}
