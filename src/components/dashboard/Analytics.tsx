import React from 'react';
import { prisma } from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { AnalyticsClient } from './AnalyticsClient';

export async function Analytics() {
  const session = await getServerSession(authOptions);
  const userPharmacyId = (session?.user as any)?.pharmacyId;

  if (!userPharmacyId) return null;

  // 1. Calculate Stock Distribution
  const [availableCount, lowStockCount, outOfStockCount] = await Promise.all([
    prisma.inventory.count({
      where: { pharmacy_id: userPharmacyId, status: 'AVAILABLE' }
    }),
    prisma.inventory.count({
      where: { pharmacy_id: userPharmacyId, status: 'LOW_STOCK' }
    }),
    prisma.inventory.count({
      where: { pharmacy_id: userPharmacyId, status: 'OUT_OF_STOCK' }
    }),
  ]);

  const stockDistribution = [
    { name: 'Available', value: availableCount, color: '#b4c5ff' }, // primary
    { name: 'Low Stock', value: lowStockCount, color: '#fcdb5d' }, // tertiary
    { name: 'Out of Stock', value: outOfStockCount, color: '#ffb4ab' }, // error
  ];

  // 2. Financial Summary Calculation
  const inventories = await prisma.inventory.findMany({
    where: { pharmacy_id: userPharmacyId },
    select: { quantity: true, price: true }
  });

  let totalValueMAD = 0;
  for (const item of inventories) {
    if (item.price && item.quantity > 0) {
      totalValueMAD += (item.quantity * item.price);
    }
  }

  // 3. Simulated Top Searched Data (since we don't have search logs yet)
  const topSearchedData = [
    { name: 'Paracetamol 500mg', searches: 342 },
    { name: 'Amoxicilline 1g', searches: 289 },
    { name: 'Ibuprofene 400mg', searches: 210 },
    { name: 'Doliprane 1000mg', searches: 195 },
    { name: 'Smecta', searches: 154 },
  ];

  return (
    <div className="mb-10">
      <div className="mb-6 flex items-baseline justify-between">
        <h3 className="text-xl font-extrabold text-white font-headline">Intelligence & Analytics</h3>
        <span className="text-xs text-outline font-bold uppercase tracking-widest">Real-time Metrics</span>
      </div>
      <AnalyticsClient 
        stockDistribution={stockDistribution}
        topSearchedData={topSearchedData}
        totalValueMAD={totalValueMAD}
      />
    </div>
  );
}
