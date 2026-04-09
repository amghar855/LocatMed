"use server";
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { fulfillPendingStockNotifications } from "@/lib/notification-fulfillment";

export async function updateInventoryRow(id: string, updates: { quantity?: number, price?: number, expiry_date?: string | null }) {
  const session = await getServerSession(authOptions);
  if (!session || !(session.user as any)?.pharmacyId) {
    throw new Error("Unauthorized");
  }

  // Optional: enforce that the user actually owns this row
  const current = await prisma.inventory.findUnique({ where: { id } });
  if (!current) throw new Error("Inventory not found");
  if (current.pharmacy_id !== (session.user as any).pharmacyId) throw new Error("Unauthorized access to inventory");

  const previousQty = current.quantity;

  let newStatus = current.status;
  if (updates.quantity !== undefined) {
    if (updates.quantity <= 0) {
      newStatus = 'OUT_OF_STOCK';
    } else if (updates.quantity < current.min_threshold) {
      newStatus = 'LOW_STOCK';
    } else {
      newStatus = 'AVAILABLE';
    }
  }

  const result = await prisma.inventory.update({
    where: { id },
    data: {
      quantity: updates.quantity,
      price: updates.price,
      status: newStatus,
      expiry_date: updates.expiry_date ? new Date(updates.expiry_date) : null
    }
  });

  const newQty =
    updates.quantity !== undefined ? updates.quantity : previousQty;

  let waitlistNotified = false;
  let waitlistMedicationName: string | undefined;

  if (previousQty === 0 && newQty > 0) {
    const fulfill = await fulfillPendingStockNotifications(
      current.pharmacy_id,
      current.medication_id
    );
    waitlistNotified = fulfill.notifiedCount > 0;
    if (waitlistNotified) {
      waitlistMedicationName = fulfill.medicationName;
    }
    fulfill.logLines.forEach((line) => console.log(line));
  }

  revalidatePath('/');
  revalidatePath('/dashboard');
  revalidatePath('/search');
  return {
    inventory: result,
    waitlistNotified,
    waitlistMedicationName,
  };
}

export async function searchMedicationsCatalog(query: string) {
  if (!query || query.length < 2) return [];
  return await prisma.medication.findMany({
    where: {
      OR: [
        { name_fr: { contains: query } },
        { dci: { contains: query } },
        { barcode: { contains: query } }
      ]
    },
    take: 40,
    orderBy: { name_fr: "asc" },
  });
}

export async function addInventoryRow({ medication_id, quantity, price, expiry_date }: { medication_id: string, quantity: number, price?: number, expiry_date?: string | null }) {
  const session = await getServerSession(authOptions);
  if (!session || !(session.user as any)?.pharmacyId) {
    throw new Error("Unauthorized");
  }
  const activePharmacyId = (session.user as any).pharmacyId;

  const existing = await prisma.inventory.findFirst({
    where: {
      pharmacy_id: activePharmacyId,
      medication_id,
    },
  });

  if (existing) {
    throw new Error("DUPLICATE_INVENTORY");
  }

  let newStatus = 'AVAILABLE';
  if (quantity <= 0) newStatus = 'OUT_OF_STOCK';
  else if (quantity < 5) newStatus = 'LOW_STOCK'; // Default threshold

  const result = await prisma.inventory.create({
    data: {
      pharmacy_id: activePharmacyId,
      medication_id,
      quantity,
      price,
      status: newStatus,
      expiry_date: expiry_date ? new Date(expiry_date) : null
    }
  });

  revalidatePath('/');
  revalidatePath('/dashboard');
  revalidatePath('/search');
  return result;
}
