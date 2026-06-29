"use client";

import { useEffect, useRef } from "react";
import ReactECharts from "echarts-for-react";
import { gsap, registerGSAP } from "@/lib/gsap";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TOKEN_USES, TOKEN_DISTRIBUTION } from "@/lib/constants";

export function TokenomicsSection() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    gsap.fromTo(
      chartRef.current,
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        scrollTrigger: { trigger: chartRef.current, start: "top 75%" },
      }
    );
  }, []);

  const chartOption = {
    backgroundColor: "transparent",
    tooltip: { trigger: "item" as const },
    series: [
      {
        type: "pie" as const,
        radius: ["45%", "70%"],
        center: ["50%", "50%"],
        padAngle: 3,
        itemStyle: { borderRadius: 6 },
        label: {
          color: "rgba(255,255,255,0.7)",
          fontSize: 11,
        },
        data: TOKEN_DISTRIBUTION.map((d) => ({
          name: d.name,
          value: d.value,
        })),
        color: ["#448aff", "#7c4dff", "#e040fb", "#00e5ff", "#ffd54f", "#5c6bc0"],
      },
    ],
  };

  return (
    <SectionWrapper id="tokenomics" label="Tokenomics · 代币经济学">
      <div className="section-content py-20">
        <div className="text-center mb-16">
          <span className="font-en text-xs text-[#448aff] tracking-[0.3em] uppercase">
            Tokenomics
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-white mt-2">代币经济学</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div>
            <h3 className="font-display text-sm text-[#448aff]/80 mb-6 tracking-wider">
              TOKEN 用途
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {TOKEN_USES.map((use) => (
                <div
                  key={use}
                  className="glass-card rounded-xl px-4 py-3 text-sm text-white/70 hover:border-[#448aff]/30 transition-colors"
                >
                  {use}
                </div>
              ))}
            </div>
          </div>

          <div ref={chartRef}>
            <h3 className="font-display text-sm text-[#448aff]/80 mb-6 tracking-wider text-center">
              Token Distribution
            </h3>
            <ReactECharts
              option={chartOption}
              style={{ height: 320 }}
              opts={{ renderer: "canvas" }}
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
