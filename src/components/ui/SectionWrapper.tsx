"use client";

import { ReactNode, useRef } from "react";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  label?: string;
}

export function SectionWrapper({ id, children, className = "", label }: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      id={id}
      ref={ref}
      className={`section-full relative flex items-center justify-center overflow-hidden ${className}`}
    >
      {label && (
        <div className="absolute top-8 left-8 z-20">
          <span className="font-display text-xs tracking-[0.3em] text-[#7c4dff]/60 uppercase">
            {label}
          </span>
        </div>
      )}
      <div className="absolute inset-0 volumetric-beam opacity-30" />
      <div className="absolute inset-0 scan-overlay opacity-50" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        {children}
      </div>
    </section>
  );
}
