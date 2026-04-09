import { prisma } from "@/lib/prisma";

export type LandingMetrics = {
  pharmacies: number;
  medications: number;
  inventory: number;
  gardePharmacies: number;
};

export async function getLandingMetrics(): Promise<LandingMetrics> {
  const [pharmacies, medications, inventory, gardePharmacies] =
    await Promise.all([
      prisma.pharmacy.count(),
      prisma.medication.count(),
      prisma.inventory.count(),
      prisma.pharmacy.count({ where: { is_garde: true } }),
    ]);

  return { pharmacies, medications, inventory, gardePharmacies };
}
