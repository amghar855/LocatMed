import React from 'react';
import { prisma } from '@/lib/prisma';
import { InventoryRow } from './InventoryRow';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function Table() {
  const session = await getServerSession(authOptions);
  const userPharmacyId = (session?.user as any)?.pharmacyId;

  if (!userPharmacyId) {
    return <div className="p-6 text-center text-error">Access Restricted. No pharmacy linked.</div>;
  }

  const inventoryItems = await prisma.inventory.findMany({
    where: { pharmacy_id: userPharmacyId },
    take: 10,
    orderBy: { last_confirmed_at: 'desc' },
    include: {
      medication: true,
      pharmacy: true,
    }
  });

  const totalCount = await prisma.inventory.count({
    where: { pharmacy_id: userPharmacyId },
  });

  return (
    <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-xl overflow-x-auto">
      <table className="w-full border-collapse min-w-[800px]">
        <thead>
          <tr className="bg-surface-container-highest/30">
            <th className="px-6 py-4 text-left text-[10px] font-bold text-outline uppercase tracking-widest whitespace-nowrap">Medication Name</th>
            <th className="px-6 py-4 text-left text-[10px] font-bold text-outline uppercase tracking-widest">Barcode</th>
            <th className="px-6 py-4 text-left text-[10px] font-bold text-outline uppercase tracking-widest">Form</th>
            <th className="px-6 py-4 text-left text-[10px] font-bold text-outline uppercase tracking-widest whitespace-nowrap">Expiry Date</th>
            <th className="px-6 py-4 text-center text-[10px] font-bold text-outline uppercase tracking-widest whitespace-nowrap">Stock Level</th>
            <th className="px-6 py-4 text-right text-[10px] font-bold text-outline uppercase tracking-widest whitespace-nowrap">Price (MAD)</th>
            <th className="px-6 py-4 text-center text-[10px] font-bold text-outline uppercase tracking-widest">Status</th>
            <th className="px-6 py-4 text-right text-[10px] font-bold text-outline uppercase tracking-widest">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/10">
          {inventoryItems.map((item: any) => (
            <InventoryRow key={item.id} item={item} />
          ))}
        </tbody>
      </table>
      {/* Pagination/Table Footer */}
      <div className="px-6 py-4 flex items-center justify-between bg-surface-container-highest/20">
        <p className="text-xs text-outline font-medium">Showing <span className="text-on-surface">1-10</span> of <span className="text-on-surface">{totalCount.toLocaleString()}</span> items</p>
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-surface-container-high rounded text-outline disabled:opacity-30">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="w-8 h-8 rounded bg-primary text-on-primary text-xs font-bold">1</button>
          <button className="w-8 h-8 rounded hover:bg-surface-container-high text-outline text-xs font-bold">2</button>
          <button className="w-8 h-8 rounded hover:bg-surface-container-high text-outline text-xs font-bold">3</button>
          <span className="text-outline">...</span>
          <button className="p-1.5 hover:bg-surface-container-high rounded text-outline">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
