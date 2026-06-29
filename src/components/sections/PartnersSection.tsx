"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TiltCard } from "@/components/ui/TiltCard";
import { PARTNERS } from "@/lib/constants";

const PARTNER_COLORS: Record<string, string> = {
  Polygon: "#8247e5",
  Binance: "#f0b90b",
  "Unreal Engine": "#0e1128",
  AWS: "#ff9900",
  Chainlink: "#375bd2",
  Ethereum: "#627eea",
};

export function PartnersSection() {
  return (
    <SectionWrapper id="partners" label="Partners">
      <div className="section-content py-20">
        <div className="text-center mb-16">
          <span className="font-en text-xs text-[#448aff] tracking-[0.3em] uppercase">
            Partners
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-white mt-2">合作伙伴</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
          {PARTNERS.map((partner) => (
            <TiltCard key={partner}>
              <div className="glass-card rounded-2xl p-6 flex items-center justify-center aspect-square glow-hover">
                <div className="text-center">
                  <div
                    className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm"
                    style={{
                      backgroundColor: `${PARTNER_COLORS[partner] || "#448aff"}33`,
                      color: PARTNER_COLORS[partner] || "#448aff",
                      boxShadow: `0 0 20px ${PARTNER_COLORS[partner] || "#448aff"}33`,
                    }}
                  >
                    {partner.charAt(0)}
                  </div>
                  <span className="font-en text-white/50 text-[11px] text-center leading-tight block">
                    {partner}
                  </span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
