import { prisma } from "@/lib/prisma";

export type FulfillStockNotificationsResult = {
  notifiedCount: number;
  medicationName: string;
  logLines: string[];
};

/**
 * Marks pending stock alerts as sent and returns demo log lines (no real email).
 */
export async function fulfillPendingStockNotifications(
  pharmacyId: string,
  medicationId: string
): Promise<FulfillStockNotificationsResult> {
  const pending = await prisma.notificationRequest.findMany({
    where: {
      pharmacyId,
      medicationId,
      status: "PENDING",
    },
    include: {
      medication: true,
      pharmacy: true,
    },
  });

  const logLines: string[] = [];
  const medicationName = pending[0]?.medication.name_fr ?? "";

  for (const req of pending) {
    const contact = req.email || req.phoneNumber || "user";
    const msg = `Notification email sent to ${contact}: ${req.medication.name_fr} is now available at ${req.pharmacy.name_fr}!`;
    console.log("[LocatMed notification demo]", msg);
    logLines.push(msg);

    await prisma.notificationRequest.update({
      where: { id: req.id },
      data: { status: "SENT" },
    });
  }

  return {
    notifiedCount: pending.length,
    medicationName,
    logLines,
  };
}
