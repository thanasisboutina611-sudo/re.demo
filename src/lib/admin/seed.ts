import type { AdminStore } from "./types";
import {
  METAVERSE_CLASSES,
  NFT_MARKET,
  DAILY_TASKS,
  NODE_INFO,
  RELIFE,
  STAKING_TIERS,
  TOKEN_STATS,
} from "@/lib/relife-data";

export function createSeedStore(): AdminStore {
  return {
    token: {
      symbol: RELIFE.token,
      price: RELIFE.tokenPrice,
      change24h: RELIFE.tokenChange,
      marketCap: TOKEN_STATS.marketCap,
      circulating: TOKEN_STATS.circulating,
      totalSupply: TOKEN_STATS.totalSupply,
    },
    nodeStats: {
      apy: NODE_INFO.apy,
      activeNodes: NODE_INFO.activeNodes,
      totalStaked: NODE_INFO.totalStaked,
    },
    site: {
      siteName: RELIFE.name,
      tagline: RELIFE.tagline,
      maintenance: false,
    },
    users: [
      { id: "u1", name: "Player", wallet: "0x7a3f...f92e", relBalance: 12345.678, nftCount: 3, nodeCount: 2, status: "active", joinedAt: "2025-11-12" },
      { id: "u2", name: "Alice", wallet: "0x2b1c...8a4d", relBalance: 8420.5, nftCount: 5, nodeCount: 0, status: "active", joinedAt: "2025-12-03" },
      { id: "u3", name: "Bob", wallet: "0x9e4f...1c7b", relBalance: 320.0, nftCount: 1, nodeCount: 1, status: "active", joinedAt: "2026-01-18" },
      { id: "u4", name: "SpamBot", wallet: "0x0000...0001", relBalance: 0, nftCount: 0, nodeCount: 0, status: "banned", joinedAt: "2026-02-01" },
    ],
    nfts: NFT_MARKET.map((item, i) => ({
      id: `nft-${i + 1}`,
      name: item.name,
      category: item.category,
      price: item.price,
      image: item.image,
      listed: true,
    })),
    tasks: DAILY_TASKS.map((t) => ({
      id: t.id,
      label: t.label,
      reward: t.reward,
      enabled: true,
    })),
    classes: METAVERSE_CLASSES.map((c) => ({
      id: c.id,
      name: c.name,
      price: c.price,
      image: c.image,
      enabled: true,
    })),
    stakingTiers: STAKING_TIERS.map((t, i) => ({
      id: `tier-${i + 1}`,
      days: t.days,
      apy: t.apy,
      label: t.label,
    })),
    nodeApplications: [
      { id: "na1", user: "Alice", wallet: "0x2b1c...8a4d", stake: 10000, status: "approved", appliedAt: "2026-01-05" },
      { id: "na2", user: "Bob", wallet: "0x9e4f...1c7b", stake: 10000, status: "pending", appliedAt: "2026-02-20" },
      { id: "na3", user: "Charlie", wallet: "0xabcd...1234", stake: 8000, status: "rejected", appliedAt: "2026-02-18" },
    ],
    reappearProfiles: [
      { id: "rp1", name: "奶奶", owner: "Player", tone: "温柔", status: "ready", createdAt: "2026-01-10" },
      { id: "rp2", name: "导师", owner: "Alice", tone: "沉稳", status: "training", createdAt: "2026-02-15" },
    ],
  };
}
