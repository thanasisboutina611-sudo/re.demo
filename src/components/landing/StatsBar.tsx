"use client";

import { useEffect, useRef, useState } from "react";
import { LIVE_STATS } from "@/lib/constants";

function formatValue(value: number, format: "number" | "currency") {
  if (format === "currency") {
    return `$${value.toLocaleString("en-US")}`;
  }
  return value.toLocaleString("en-US");
}

function AnimatedNumber({
  target,
  format,
}: {
  target: number;
  format: "number" | "currency";
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.floor(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-en text-xl md:text-2xl font-semibold text-white tabular-nums">
      {formatValue(display, format)}
    </span>
  );
}

export function StatsBar() {
  return (
    <section className="relative px-6 pb-10 max-w-[1400px] mx-auto w-full">
      <div className="glass-dark rounded-2xl px-4 md:px-8 py-5 md:py-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4">
          {LIVE_STATS.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="text-[11px] md:text-xs text-white/40 mb-1 flex items-center justify-center md:justify-start gap-1.5">
                {stat.label}
                {"live" in stat && stat.live && (
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                )}
              </p>
              <AnimatedNumber target={stat.value} format={stat.format} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
