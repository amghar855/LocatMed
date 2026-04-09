import type { LandingMetrics } from "@/lib/landing-stats";
import { ScrollReveal } from "./ScrollReveal";

type StatsProps = {
  metrics: LandingMetrics;
};

function formatFr(n: number) {
  return n.toLocaleString("fr-FR");
}

export function Stats({ metrics }: StatsProps) {
  const items = [
    {
      label: "Pharmacies",
      value: metrics.pharmacies,
      hint: "Partenaires à Tanger",
      accent: "text-brand-sky",
    },
    {
      label: "Médicaments",
      value: metrics.medications,
      hint: "Référencés dans LocatMed",
      accent: "text-brand-leaf",
    },
    {
      label: "Lignes de stock",
      value: metrics.inventory,
      hint: "Simulations d'inventaire",
      accent: "text-brand-sky",
    },
  ];

  return (
    <section id="stats" className="border-y border-white/5 bg-surface-container-low/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal className="mb-14 text-center">
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-on-surface md:text-4xl">
            LocatMed en chiffres
          </h2>
          <p className="mx-auto max-w-2xl text-on-surface-variant">
            Données réelles issues de la base locale (SQLite / Prisma).
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <ScrollReveal key={item.label} delay={i * 0.08}>
              <div
                className="glass-card rounded-[2rem] border border-white/10 p-8 text-center transition-transform hover:-translate-y-1"
                data-cursor-hover
              >
                <p
                  className={`mb-2 text-sm font-semibold uppercase tracking-widest ${item.accent}`}
                >
                  {item.label}
                </p>
                <p className="mb-2 text-4xl font-extrabold tabular-nums text-on-surface md:text-5xl">
                  {formatFr(item.value)}
                </p>
                <p className="text-sm text-on-surface-variant">{item.hint}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
