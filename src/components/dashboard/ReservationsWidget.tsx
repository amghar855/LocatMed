import React from 'react';
import { prisma } from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { ReservationsWidgetClient } from './ReservationsWidgetClient';

export async function ReservationsWidget() {
  const session = await getServerSession(authOptions);
  const userPharmacyId = (session?.user as any)?.pharmacyId;

  if (!userPharmacyId) return null;

  const reservations = await prisma.reservation.findMany({
    where: { 
      pharmacyId: userPharmacyId,
      status: { in: ['PENDING', 'CONFIRMED'] }
    },
    include: {
      medication: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  if (reservations.length === 0) return null;

  return (
    <div className="mb-10">
      <div className="mb-6 flex items-baseline justify-between">
        <div className="flex items-center gap-3">
           <h3 className="text-xl font-extrabold text-white font-headline">Active Reservations</h3>
           <span className="bg-error text-white text-xs font-bold px-2 py-0.5 rounded-full">{reservations.length}</span>
        </div>
      </div>
      <ReservationsWidgetClient initialReservations={reservations} />
    </div>
  );
}
