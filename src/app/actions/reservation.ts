"use server";
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function createReservation({ 
  medicationId, pharmacyId, citizenName, citizenPhone 
}: { 
  medicationId: string, pharmacyId: string, citizenName: string, citizenPhone: string 
}) {
  const session = await getServerSession(authOptions);
  
  const reservation = await prisma.reservation.create({
    data: {
      medicationId,
      pharmacyId,
      citizenName,
      citizenPhone,
      userId: (session?.user as any)?.id || undefined, // Map if securely logged in
      status: "PENDING"
    }
  });

  revalidatePath('/');
  return reservation;
}

export async function updateReservationStatus(reservationId: string, status: string) {
  const session = await getServerSession(authOptions);
  const pharmacyId = (session?.user as any)?.pharmacyId;

  if (!pharmacyId) throw new Error("Unauthorized access. Pharmacy ID missing.");

  const reservation = await prisma.reservation.findUnique({
    where: { id: reservationId }
  });

  if (!reservation || reservation.pharmacyId !== pharmacyId) {
    throw new Error("Unauthorized to access this reservation");
  }

  const updated = await prisma.reservation.update({
    where: { id: reservationId },
    data: { status }
  });

  revalidatePath('/');
  return updated;
}
