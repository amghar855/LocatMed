import Link from "next/link";
import type { LandingMetrics } from "@/lib/landing-stats";
import { ScrollReveal } from "./ScrollReveal";

type FeaturesProps = {
  metrics: LandingMetrics;
};

function formatFr(n: number) {
  return n.toLocaleString("fr-FR");
}

export function Features({ metrics }: FeaturesProps) {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-6 py-24">
      <ScrollReveal>
        <div className="mb-16">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-on-surface">
            L&apos;écosystème médical réinventé
          </h2>
          <div className="h-1.5 w-20 rounded-full bg-gradient-to-r from-brand-sky to-brand-leaf" />
        </div>
      </ScrollReveal>

      <div className="grid auto-rows-[250px] grid-cols-1 gap-6 md:grid-cols-12">
        <ScrollReveal
          data-cursor-hover
          className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/5 glass-card p-10 transition-all duration-500 glow-border md:col-span-8 md:row-span-2"
        >
          <div
            className="absolute top-0 right-0 p-8 opacity-20 transition-opacity group-hover:opacity-40"
            data-cursor-hover
          >
            <span className="material-symbols-outlined text-9xl text-brand-sky/80">
              inventory_2
            </span>
          </div>
          <div>
            <h3 className="mb-4 text-3xl font-bold">Stock en temps réel</h3>
            <p className="max-w-md text-lg leading-relaxed text-on-surface-variant">
              Accédez instantanément à la disponibilité des médicaments dans le
              réseau officinal à Tanger.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="rounded-2xl bg-surface-container-high px-6 py-4">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-brand-leaf">
                Disponibilité
              </span>
              <span className="text-2xl font-bold">99.8%</span>
            </div>
            <div className="rounded-2xl bg-surface-container-high px-6 py-4">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-brand-sky">
                Réseau
              </span>
              <span className="text-2xl font-bold">
                {formatFr(metrics.pharmacies)}+
              </span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          data-cursor-hover
          delay={0.06}
          className="flex flex-col rounded-[2rem] border border-white/5 glass-card p-8 transition-all duration-500 glow-border md:col-span-4 md:row-span-3"
        >
          <h3 className="mb-6 text-xl font-bold">Tanger</h3>
          <div className="relative mb-6 flex-grow overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="h-full w-full object-cover contrast-125 grayscale opacity-50"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbcLEZf0RQ2B69DosPMrqPBLY6PD6y09CPDu9WoRwPTX11g3tDu9y-YR9gA8It1J0X3bWf5Cb4MDVWgwHSjvlyV1O_27yJbUsltvDx9DY5xV7QNfo_cNaak4McFs7L86ira4ZTIHInw5n6CTP6Inz3Yjl4CXAUhIZcv_dOn5Gv7Lygyss2jPFd4K7_izSQmmQdOMiLrsTdAEJ_kggvSbHheeYH5rNWcfT3k-kR_t5vZSaW1VfcqyFPhWz0iLDT4kvIflrmhYMWbAo"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
            <div className="glass-card absolute bottom-4 left-4 right-4 rounded-xl p-4">
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-brand-sky">
                Pharmacies proches
              </p>
              <p className="text-sm">
                {metrics.gardePharmacies} pharmacies de garde répertoriées.
              </p>
            </div>
          </div>
          <Link
            href="/search"
            className="w-full rounded-xl border border-brand-sky/20 bg-surface-container-highest py-4 text-center font-bold transition-colors hover:bg-brand-sky/10"
            data-cursor-hover
          >
            Ouvrir la carte
          </Link>
        </ScrollReveal>

        <ScrollReveal
          data-cursor-hover
          delay={0.1}
          className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/5 glass-card p-8 glow-border md:col-span-8 md:row-span-1 md:flex-row"
        >
          <div className="flex items-center gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-error-container/20">
              <span className="material-symbols-outlined text-3xl text-error">
                notification_important
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold">Alertes d&apos;expiration</h3>
              <p className="text-on-surface-variant">
                Suivez les dates de péremption et anticipez les renouvellements.
              </p>
            </div>
          </div>
          <div className="flex -space-x-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-surface bg-slate-800">
              <span className="material-symbols-outlined text-sm">pill</span>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-surface bg-slate-700">
              <span className="material-symbols-outlined text-sm">vaccines</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
