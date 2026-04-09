import { ScrollReveal } from "./ScrollReveal";

export function SimulationSection() {
  return (
    <section id="simulation" className="overflow-hidden py-24">
      <div className="container mx-auto px-6">
        <ScrollReveal className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-extrabold md:text-5xl">
            Simulation clinique
          </h2>
          <p className="mx-auto max-w-2xl text-on-surface-variant">
            Deux interfaces : recherche citoyenne et pilotage officinal.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div
            className="group relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl"
            data-cursor-hover
          >
            <div className="flex h-[600px] flex-col md:flex-row">
              <div className="relative flex flex-1 flex-col bg-surface-container-lowest p-8 transition-all duration-700 md:group-hover:flex-[1.5]">
                <div className="mb-10 flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-brand-sky" />
                  <span className="text-xs font-bold tracking-widest text-brand-sky">
                    CITIZEN SEARCH
                  </span>
                </div>
                <div className="space-y-6">
                  <div className="h-14 w-full animate-pulse rounded-xl bg-surface-container-high" />
                  <div className="space-y-3">
                    <div className="h-20 w-full rounded-xl border border-brand-sky/10 bg-surface-container" />
                    <div className="h-20 w-full rounded-xl border border-brand-sky/10 bg-surface-container" />
                    <div className="h-20 w-full rounded-xl border border-brand-sky/10 bg-surface-container" />
                  </div>
                </div>
                <div className="absolute right-8 bottom-8">
                  <span className="material-symbols-outlined text-6xl text-brand-sky/20">
                    person_search
                  </span>
                </div>
              </div>

              <div className="hidden w-px bg-white/5 md:block" />

              <div className="relative flex flex-1 flex-col bg-surface-container-high p-8 transition-all duration-700 md:group-hover:flex-[1.5]">
                <div className="mb-10 flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-brand-leaf" />
                  <span className="text-xs font-bold tracking-widest text-brand-leaf">
                    PHARMACIST DASHBOARD
                  </span>
                </div>
                <div className="mb-8 grid grid-cols-2 gap-4">
                  <div className="h-32 rounded-2xl bg-surface-container-highest p-4">
                    <div className="mb-4 h-8 w-8 rounded-lg bg-brand-leaf/10" />
                    <div className="mb-2 h-2 w-12 rounded bg-white/10" />
                    <div className="h-4 w-20 rounded bg-white/20" />
                  </div>
                  <div className="h-32 rounded-2xl bg-surface-container-highest p-4">
                    <div className="mb-4 h-8 w-8 rounded-lg bg-brand-sky/10" />
                    <div className="mb-2 h-2 w-12 rounded bg-white/10" />
                    <div className="h-4 w-20 rounded bg-white/20" />
                  </div>
                </div>
                <div className="h-48 w-full rounded-2xl border border-white/5 bg-surface-container-lowest" />
                <div className="absolute bottom-8 left-8">
                  <span className="material-symbols-outlined text-6xl text-brand-leaf/20">
                    dashboard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
