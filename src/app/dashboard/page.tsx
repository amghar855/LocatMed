import React from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardToaster } from "@/components/dashboard/DashboardToaster";
import { TopNavBar } from "@/components/dashboard/TopNavBar";
import { Stats } from "@/components/dashboard/Stats";
import { Analytics } from "@/components/dashboard/Analytics";
import { ReservationsWidget } from "@/components/dashboard/ReservationsWidget";
import { Table } from "@/components/dashboard/Table";
import { ExpiryAlertWidget } from "@/components/dashboard/ExpiryAlertWidget";
import { AddMedicationModal } from "@/components/dashboard/AddMedicationModal";

export const metadata = {
  title: "LocatMed | Inventory Management",
  description:
    "Manage medications, track stock levels, and monitor expiration cycles.",
};

export default function DashboardPage() {
  return (
    <>
      <DashboardToaster />
      <Sidebar />
      <main className="ml-64 min-h-screen">
        <TopNavBar />

        <div className="pt-24 px-8 pb-12 w-full max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white font-headline">
                Inventory Repository
              </h2>
              <p className="text-on-surface-variant mt-1 text-sm">
                Manage medications, track stock levels, and monitor expiration
                cycles.
              </p>
            </div>
            <AddMedicationModal />
          </div>

          <Stats />

          <ReservationsWidget />

          <Analytics />

          <div className="bg-surface-container-high rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative max-w-sm w-full">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                  barcode_scanner
                </span>
                <input
                  className="w-full bg-surface-container-lowest border-none rounded-lg pl-10 pr-4 py-2.5 text-sm text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 font-body"
                  placeholder="Scan Barcode or Search..."
                  type="text"
                />
              </div>
              <button
                type="button"
                className="px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface-variant text-sm font-medium hover:bg-surface-container-highest transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">
                  filter_list
                </span>
                Category
              </button>
              <button
                type="button"
                className="px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface-variant text-sm font-medium hover:bg-surface-container-highest transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">
                  calendar_month
                </span>
                Expiry Range
              </button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-outline">
                Sorted by:{" "}
                <span className="text-on-surface font-bold">Newest First</span>
              </span>
              <button
                type="button"
                className="p-2 hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-outline">
                  sort
                </span>
              </button>
            </div>
          </div>

          <Table />

          <ExpiryAlertWidget />
        </div>
      </main>
    </>
  );
}
