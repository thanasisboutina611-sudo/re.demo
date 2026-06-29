import { NFT_ASSETS } from "@/lib/constants";

export const NFT_FLOAT_POSITIONS = NFT_ASSETS.map((_, i) => {
  const angle = (i / NFT_ASSETS.length) * Math.PI * 2;
  const r = 35 + (i % 3) * 8;
  return {
    left: Math.round((50 + Math.cos(angle) * r) * 10) / 10,
    top: Math.round((50 + Math.sin(angle) * (r * 0.6)) * 10) / 10,
  };
});

export const REAPPEAR_STARS = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 37 + 13) % 100,
  top: (i * 23 + 7) % 50,
  opacity: 0.3 + ((i * 17) % 70) / 100,
}));

export const FOOTER_STARS = Array.from({ length: 60 }, (_, i) => ({
  left: (i * 41 + 11) % 100,
  top: (i * 29 + 5) % 100,
  opacity: 0.1 + ((i * 13) % 40) / 100,
}));
