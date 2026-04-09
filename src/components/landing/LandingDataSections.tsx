import { getLandingMetrics } from "@/lib/landing-stats";
import { Features } from "./Features";
import { Stats } from "./Stats";

export async function LandingDataSections() {
  const metrics = await getLandingMetrics();
  return (
    <>
      <Features metrics={metrics} />
      <Stats metrics={metrics} />
    </>
  );
}
