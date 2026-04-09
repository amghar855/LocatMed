"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeroSearch } from "./HeroSearch";

const MARQUEE =
  "La santé de vos proches n'attend pas • La santé de vos proches n'attend pas • La santé de vos proches n'attend pas • La santé de vos proches n'attend pas • ";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 -z-10 mesh-gradient" />

      <div className="pointer-events-none absolute top-1/4 w-full -rotate-3 select-none opacity-[0.06]">
        <div className="landing-marquee text-[min(18vw,12rem)] font-extrabold uppercase tracking-tighter text-on-surface">
          {MARQUEE}
          {MARQUEE}
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-4xl font-extrabold tracking-tighter md:text-7xl lg:text-8xl"
        >
          <span className="bg-gradient-to-r from-brand-sky to-brand-leaf bg-clip-text text-transparent">
            La santé de vos proches n&apos;attend pas
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-2xl text-lg text-on-surface-variant md:text-xl"
        >
          Trouvez vos médicaments et les pharmacies partenaires à Tanger — en un
          clic.
        </motion.p>

        <HeroSearch />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {[
            { label: "Paracétamol", q: "Paracétamol" },
            { label: "Pharmacie de garde", q: "garde" },
            { label: "Stock Tanger", q: "Tanger" },
          ].map((chip) => (
            <Link
              key={chip.label}
              href={`/search?q=${encodeURIComponent(chip.q)}`}
              className="glass-card cursor-pointer rounded-full border border-brand-sky/20 px-4 py-1.5 text-sm font-medium text-brand-sky transition-all hover:bg-brand-sky/10"
              data-cursor-hover
            >
              {chip.label}
            </Link>
          ))}
        </motion.div>
      </div>

      <div className="absolute top-1/4 left-6 w-24 animate-bounce opacity-40 md:left-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="h-full w-full"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmcVvzY9DtyEcS9sDrMrJ1iPqmc5C5D1QRmyP1ZZGYgbV5ohu4VXR7XY8yLQDaQgUjdBTAaju4nmi7RU5tbOWxhZk9jb_m6CzDjN5cb5PE3tL2bpk43YXjC99fhMqGCYuDoIPw0ThOlZNJQnVFpvLlbMU1nEdDdCLcYsq4nR6so0KXKstH8gYFiXUrTf4mHB2Krk3IWy7KbEowwKVNSN0LAzfwnOThZHcZY7nOTqzMn6SnQq6r4jyOfEJhoQcdhOaZtZOAvEnw2ec"
        />
      </div>
      <div className="absolute right-8 bottom-16 w-28 animate-pulse opacity-30 md:right-20 md:bottom-20 md:w-32">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="h-full w-full"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuApt2gRNjL18cWeX2Bht-V7znOcrw9YOEYIV_N4enU5Q-qGlaxaJpaMIyZHLjzqikX2p4XaMFLHtRyrlKgwRj6AenvIEh6ZGibhxQ01mSY1TWGvEa_wbJMItNvElyFeQ_tPNlVG932PTXzkymJDMpvsMecQpy5RRFV8lmWW35qlbm2wY4JY_rahy02yalPr_zdZDshqqD_rS33qpj17Bvoumc4t3gLsB2djZSvDyBH-_qlztmV2Kp3GIA6YgCvN0MwedmVLtvr6T6w"
        />
      </div>
    </section>
  );
}
