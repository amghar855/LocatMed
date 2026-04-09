"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export type CreateNotificationRequestInput = {
  medicationId: string;
  pharmacyId: string;
  email?: string;
  phoneNumber?: string;
};

export async function createNotificationRequest(input: CreateNotificationRequestInput) {
  const email = input.email?.trim().toLowerCase() || null;
  const phoneNumber = input.phoneNumber?.trim() || null;

  if (!email && !phoneNumber) {
    return { ok: false as const, error: "Email ou numéro requis." };
  }

  const duplicate = await prisma.notificationRequest.findFirst({
    where: {
      medicationId: input.medicationId,
      pharmacyId: input.pharmacyId,
      status: "PENDING",
      OR: [
        ...(email ? [{ email }] : []),
        ...(phoneNumber ? [{ phoneNumber }] : []),
      ],
    },
  });

  if (duplicate) {
    return {
      ok: false as const,
      error: "Vous êtes déjà inscrit pour cette alerte.",
    };
  }

  await prisma.notificationRequest.create({
    data: {
      medicationId: input.medicationId,
      pharmacyId: input.pharmacyId,
      email,
      phoneNumber,
    },
  });

  revalidatePath("/search");
  return { ok: true as const };
}
