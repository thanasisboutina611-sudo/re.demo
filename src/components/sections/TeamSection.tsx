"use client";

import Image from "next/image";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TiltCard } from "@/components/ui/TiltCard";
import { TEAM } from "@/lib/constants";

export function TeamSection() {
  return (
    <SectionWrapper id="team" label="Team · 核心团队">
      <div className="section-content py-20">
        <div className="text-center mb-16">
          <span className="font-en text-xs text-[#448aff] tracking-[0.3em] uppercase">
            Core Team
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-white mt-2">核心团队</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {TEAM.map((member) => (
            <TiltCard key={member.name}>
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="relative w-28 h-28 mx-auto mb-4 rounded-full bg-black/40 flex items-end justify-center overflow-hidden border border-white/10">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    width={100}
                    height={120}
                    className="object-contain object-bottom drop-shadow-lg"
                  />
                </div>
                <h3 className="font-en text-white font-medium">{member.name}</h3>
                <p className="text-[#448aff]/80 text-sm mb-3">{member.role}</p>
                <p className="text-white/40 text-xs leading-relaxed mb-4">{member.bio}</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-[#448aff]/10 text-[#448aff]/70 border border-[#448aff]/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
