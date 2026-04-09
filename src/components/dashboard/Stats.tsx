import React from 'react';
import { prisma } from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function Stats() {
  const session = await getServerSession(authOptions);
  const userPharmacyId = (session?.user as any)?.pharmacyId;

  const threeMonthsFromNow = new Date();
  threeMonthsFromNow.setMonth(threeMonthsFromNow.getMonth() + 3);

  const [totalCount, lowStockCount, expiringCount] = await Promise.all([
    prisma.inventory.count({
      where: userPharmacyId ? { pharmacy_id: userPharmacyId } : { id: 'none' },
    }),
    prisma.inventory.count({
      where: {
        ...(userPharmacyId ? { pharmacy_id: userPharmacyId } : { id: 'none' }),
        status: 'LOW_STOCK',
      },
    }),
    prisma.inventory.count({
      where: {
        ...(userPharmacyId ? { pharmacy_id: userPharmacyId } : { id: 'none' }),
        expiry_date: { lt: threeMonthsFromNow, not: null },
      },
    }),
  ]);

  return (
    <div className="grid grid-cols-12 gap-6 mb-10">
      {/* Total Stock */}
      <div className="col-span-12 md:col-span-4 bg-surface-container-low rounded-xl p-6 relative overflow-hidden group">
        <div className="relative z-10">
          <p className="text-xs font-bold text-outline uppercase tracking-widest mb-4">Total Stock Records</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-white tracking-tighter">{totalCount.toLocaleString()}</span>
            <span className="text-secondary text-xs font-bold">registered items</span>
          </div>
          <div className="mt-6 flex items-end gap-1 h-8">
            <div className="flex-1 bg-primary/20 rounded-t h-[40%]"></div>
            <div className="flex-1 bg-primary/20 rounded-t h-[60%]"></div>
            <div className="flex-1 bg-primary/20 rounded-t h-[55%]"></div>
            <div className="flex-1 bg-primary/20 rounded-t h-[80%]"></div>
            <div className="flex-1 bg-primary/20 rounded-t h-[95%]"></div>
            <div className="flex-1 bg-primary/20 rounded-t h-[70%]"></div>
            <div className="flex-1 bg-primary rounded-t h-[90%]"></div>
          </div>
        </div>
        <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-[120px]">inventory_2</span>
        </div>
      </div>
      {/* Low Stock */}
      <div className="col-span-12 md:col-span-4 bg-surface-container-low rounded-xl p-6 relative overflow-hidden border-l-4 border-tertiary">
        <div className="relative z-10">
          <p className="text-xs font-bold text-outline uppercase tracking-widest mb-4">Low Stock Alerts</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-tertiary tracking-tighter">{lowStockCount.toLocaleString()}</span>
            <span className="text-outline text-xs">Items below threshold</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-tertiary-container/30 text-tertiary text-[10px] font-bold rounded uppercase">Reorder Essential</span>
            <span className="px-2 py-1 bg-surface-container-high text-outline text-[10px] font-bold rounded uppercase">Urgent</span>
          </div>
        </div>
        <div className="absolute right-4 top-4">
          <span className="material-symbols-outlined text-tertiary opacity-30 animate-pulse">warning</span>
        </div>
      </div>
      {/* Expiry Risk */}
      <div className="col-span-12 md:col-span-4 bg-surface-container-low rounded-xl p-6 relative overflow-hidden border-l-4 border-error">
        <div className="relative z-10">
          <p className="text-xs font-bold text-outline uppercase tracking-widest mb-4">Expiring Soon</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-error tracking-tighter">{expiringCount.toLocaleString()}</span>
            <span className="text-outline text-xs">&lt; 3 Months</span>
          </div>
          <div className="mt-6 w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
            <div className="bg-error h-full transition-all duration-1000" style={{ width: expiringCount > 0 ? "75%" : "0%" }}></div>
          </div>
          <p className="text-[10px] text-error/80 mt-2 font-medium italic">
            {expiringCount > 0 ? "Action required: Prioritize sell-through" : "All stock is currently safe"}
          </p>
        </div>
      </div>
    </div>
  );
}
