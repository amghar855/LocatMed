"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [logoOk, setLogoOk] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 z-50 w-full transition-[background,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#060e20]/55 shadow-[0_20px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl"
          : "border-b border-transparent bg-slate-950/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          data-cursor-hover
        >
          {logoOk ? (
            <Image
              src="/logo.png"
              alt="LocatMed"
              width={160}
              height={40}
              className="h-9 w-auto"
              priority
              onError={() => setLogoOk(false)}
            />
          ) : (
            <span className="text-2xl font-bold tracking-tighter text-brand-sky">
              LocatMed
            </span>
          )}
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-xs font-medium uppercase tracking-wide text-brand-sky border-b-2 border-brand-sky pb-1"
            data-cursor-hover
          >
            Produit
          </Link>
          <Link
            href="#stats"
            className="text-xs font-medium uppercase tracking-wide text-slate-300 transition-all hover:scale-105 hover:text-brand-sky"
            data-cursor-hover
          >
            Solutions
          </Link>
          <Link
            href="#simulation"
            className="text-xs font-medium uppercase tracking-wide text-slate-300 transition-all hover:scale-105 hover:text-brand-sky"
            data-cursor-hover
          >
            Écosystème
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/search"
            className="hidden rounded-lg border border-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-on-surface transition-colors hover:border-brand-sky/40 hover:text-brand-sky sm:inline-flex"
            data-cursor-hover
          >
            Recherche
          </Link>
          <Link
            href="/login"
            className="rounded-lg bg-brand-sky px-5 py-2 text-xs font-bold uppercase tracking-widest text-slate-950 transition-transform hover:scale-105"
            data-cursor-hover
          >
            Espace Pro
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
