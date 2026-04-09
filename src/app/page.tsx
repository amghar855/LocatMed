import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { LandingNav } from "@/components/landing/LandingNav";
import { Hero } from "@/components/landing/Hero";
import { SimulationSection } from "@/components/landing/SimulationSection";
import { Footer } from "@/components/landing/Footer";
import { LandingDataSections } from "@/components/landing/LandingDataSections";
import { MetricsSkeleton } from "@/components/landing/MetricsSkeleton";
import { LandingShell } from "@/components/landing/LandingShell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const dynamic = "force-dynamic";

export const metadata = {
  title: "LocatMed | La santé de vos proches n'attend pas",
  description:
    "Recherche de médicaments et pharmacies à Tanger. Espace professionnels pour le stock.",
};

export default function Home() {
  return (
    <LandingShell>
      <div
        className={`${plusJakarta.className} bg-surface text-on-surface selection:bg-brand-sky/30 overflow-x-hidden`}
      >
        <LandingNav />
        <main>
          <Hero />
          <Suspense fallback={<MetricsSkeleton />}>
            <LandingDataSections />
          </Suspense>
          <SimulationSection />
          <Footer />
        </main>
      </div>
    </LandingShell>
  );
}
