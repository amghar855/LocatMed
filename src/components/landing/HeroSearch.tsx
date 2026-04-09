"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { motion } from "framer-motion";

export function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const btnRef = useRef<HTMLButtonElement>(null);
  const frame = useRef<number | undefined>(undefined);

  const goSearch = () => {
    const query = q.trim();
    const url = query ? `/search?q=${encodeURIComponent(query)}` : "/search";
    router.push(url);
  };

  const onMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const max = 12;
    const tx = Math.max(-max, Math.min(max, dx * 0.25));
    const ty = Math.max(-max, Math.min(max, dy * 0.25));
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      btn.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  };

  const onMagneticLeave = () => {
    const btn = btnRef.current;
    if (!btn) return;
    btn.style.transform = "translate(0, 0)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card mx-auto max-w-3xl rounded-2xl border border-white/10 p-2 shadow-2xl transition-all duration-300 focus-within:ring-2 focus-within:ring-brand-sky/50"
    >
      <form
        className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center"
        onSubmit={(e) => {
          e.preventDefault();
          goSearch();
        }}
      >
        <span className="material-symbols-outlined mr-2 hidden text-3xl text-brand-sky sm:inline">
          search
        </span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full border-none bg-transparent text-lg text-on-surface placeholder:text-outline/50 focus:ring-0"
          placeholder="Rechercher un médicament ou une pharmacie..."
          type="search"
          name="q"
          autoComplete="off"
        />
        <button
          ref={btnRef}
          type="submit"
          onMouseMove={onMagneticMove}
          onMouseLeave={onMagneticLeave}
          className="rounded-xl bg-brand-sky px-8 py-3 text-sm font-bold uppercase tracking-wider text-slate-950 transition-colors hover:bg-brand-sky/90"
          data-cursor-hover
        >
          Rechercher
        </button>
      </form>
    </motion.div>
  );
}
