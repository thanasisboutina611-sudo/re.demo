"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQSection() {
  const [activeQ, setActiveQ] = useState<number | null>(null);
  const [typing, setTyping] = useState(false);
  const [displayAnswer, setDisplayAnswer] = useState("");

  const handleAsk = (index: number) => {
    setActiveQ(index);
    setTyping(true);
    setDisplayAnswer("");

    const answer = FAQ_ITEMS[index].a;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayAnswer(answer.slice(0, i));
      if (i >= answer.length) {
        clearInterval(interval);
        setTyping(false);
      }
    }, 20);
  };

  return (
    <SectionWrapper id="faq" label="FAQ">
      <div className="section-content py-20">
        <h2 className="font-display text-3xl md:text-5xl text-center text-white mb-16">
          常见问题
        </h2>

        <div className="grid lg:grid-cols-[180px_1fr] gap-8 max-w-5xl mx-auto items-start">
          <div className="hidden lg:flex flex-col items-center sticky top-32">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-[#448aff]/10 blur-xl" />
              <Image
                src="/assets/generated/nft-pet.png"
                alt="Mirror AI Bot"
                width={120}
                height={120}
                className="object-cover rounded-full drop-shadow-[0_0_20px_rgba(68,138,255,0.5)]"
              />
            </div>
            <p className="text-center text-white/40 text-xs mt-3 font-en">Mirror AI Bot</p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => handleAsk(i)}
                  className={`w-full text-left glass-card rounded-xl px-5 py-4 transition-all duration-300 cursor-pointer ${
                    activeQ === i
                      ? "border-[#448aff]/50 shadow-[0_0_15px_rgba(68,138,255,0.2)]"
                      : "hover:border-white/20"
                  }`}
                >
                  <span className="text-white/80 text-sm">{item.q}</span>
                </button>
                {activeQ === i && (
                  <div className="mt-2 ml-4 pl-4 border-l-2 border-[#448aff]/30 py-2">
                    <p className="text-white/60 text-sm leading-relaxed">
                      {displayAnswer}
                      {typing && (
                        <span className="inline-block w-2 h-4 bg-[#448aff] ml-1 animate-pulse" />
                      )}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
