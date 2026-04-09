"use server";
import { prisma } from "@/lib/prisma";

export async function searchMedications(query: string) {
  if (!query || query.trim() === '') {
    return [];
  }

  const results = await prisma.medication.findMany({
    where: {
      OR: [
        { name_fr: { contains: query } },
        { dci: { contains: query } }
      ]
    },
    take: 20
  });

  return results;
}

export async function getMedicationPharmacies(medicationId: string) {
  const inventory = await prisma.inventory.findMany({
    where: { medication_id: medicationId },
    include: { pharmacy: true }
  });
  return inventory;
}
