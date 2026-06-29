"use client";

import { useEffect, useState } from "react";

interface TypewriterTextProps {
  text: string;
  className?: string;
  speed?: number;
}

export function TypewriterText({ text, className = "", speed = 40 }: TypewriterTextProps) {
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplay(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <p
      className={`font-en text-sm md:text-base tracking-wide ${className}`}
      style={{ textShadow: "0 0 20px rgba(68,138,255,0.6)" }}
    >
      {display}
      {!done && <span className="inline-block w-0.5 h-4 bg-[#448aff] ml-1 animate-pulse" />}
    </p>
  );
}
