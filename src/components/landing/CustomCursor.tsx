"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);
    const root = document.documentElement;
    root.classList.add("landing-custom-cursor");

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = document.elementFromPoint(e.clientX, e.clientY);
      setHover(!!el?.closest("[data-cursor-hover]"));
    };

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      root.classList.remove("landing-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  const size = hover ? 48 : 14;
  const border = hover ? "border-brand-sky/50 bg-brand-sky/10" : "border-white/30 bg-white/5";

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      style={{
        transform: `translate(${pos.x - size / 2}px, ${pos.y - size / 2}px)`,
      }}
    >
      <div
        className={`rounded-full border-2 transition-all duration-300 ease-out ${border}`}
        style={{
          width: size,
          height: size,
        }}
      />
    </div>
  );
}
