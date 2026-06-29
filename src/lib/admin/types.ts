export type AdminUser = {
  id: string;
  name: string;
  wallet: string;
  relBalance: number;
  nftCount: number;
  nodeCount: number;
  status: "active" | "banned";
  joinedAt: string;
};

export type AdminNft = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  listed: boolean;
  owner?: string;
};

export type AdminTask = {
  id: string;
  label: string;
  reward: string;
  enabled: boolean;
};

export type AdminClass = {
  id: string;
  name: string;
  price: number;
  image: string;
  enabled: boolean;
};

export type AdminStakingTier = {
  id: string;
  days: number;
  apy: number;
  label: string;
};

export type AdminNodeApplication = {
  id: string;
  user: string;
  wallet: string;
  stake: number;
  status: "pending" | "approved" | "rejected";
  appliedAt: string;
};

export type AdminReappear = {
  id: string;
  name: string;
  owner: string;
  tone: string;
  status: "training" | "ready" | "paused";
  createdAt: string;
};

export type AdminStore = {
  token: {
    symbol: string;
    price: number;
    change24h: number;
    marketCap: string;
    circulating: string;
    totalSupply: string;
  };
  nodeStats: {
    apy: number;
    activeNodes: number;
    totalStaked: string;
  };
  users: AdminUser[];
  nfts: AdminNft[];
  tasks: AdminTask[];
  classes: AdminClass[];
  stakingTiers: AdminStakingTier[];
  nodeApplications: AdminNodeApplication[];
  reappearProfiles: AdminReappear[];
  site: {
    siteName: string;
    tagline: string;
    maintenance: boolean;
  };
};
