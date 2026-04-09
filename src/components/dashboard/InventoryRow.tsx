"use client";

import { useState } from "react";
import { EditInventoryModal } from "./EditInventoryModal";

export function InventoryRow({ item }: { item: any }) {
  const [editOpen, setEditOpen] = useState(false);

  const currentStatus = item.status || "AVAILABLE";
  const isLowStock = currentStatus === "LOW_STOCK";
  const isOutOfStock = currentStatus === "OUT_OF_STOCK";
  const isComingSoon = currentStatus === "COMING_SOON";

  let isExpiringSoon = false;
  if (item.expiry_date) {
    const today = new Date();
    const expireDate = new Date(item.expiry_date);
    const monthsDiff =
      (expireDate.getFullYear() - today.getFullYear()) * 12 +
      (expireDate.getMonth() - today.getMonth());
    if (monthsDiff < 3) {
      isExpiringSoon = true;
    }
  }

  let statusColor = "secondary";
  if (isLowStock) statusColor = "tertiary";
  if (isOutOfStock) statusColor = "error";
  if (isComingSoon) statusColor = "outline";

  let rowClassName =
    "hover:bg-surface-container-high/40 transition-colors group";
  if (isExpiringSoon || isOutOfStock) {
    rowClassName += " bg-error/10 border-l-4 border-error";
  } else if (isLowStock) {
    rowClassName += " bg-tertiary/10 border-l-4 border-tertiary";
  }

  return (
    <>
      <EditInventoryModal
        item={item}
        open={editOpen}
        onClose={() => setEditOpen(false)}
      />
      <tr className={rowClassName}>
        <td className="px-6 py-5">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-${statusColor}/10 text-${statusColor}`}
            >
              <span className="material-symbols-outlined text-sm">pill</span>
            </div>
            <div>
              <p
                className="max-w-[200px] truncate text-sm font-bold whitespace-nowrap text-white"
                title={item.medication.name_fr}
              >
                {item.medication.name_fr}
              </p>
              <p className="max-w-[200px] truncate text-[10px] text-outline">
                {item.medication.dci || item.medication.form}
              </p>
            </div>
          </div>
        </td>
        <td
          className="max-w-[150px] truncate px-6 py-5 font-mono text-xs text-on-surface-variant"
          title={item.medication.barcode || "N/A"}
        >
          {item.medication.barcode || "N/A"}
        </td>
        <td className="px-6 py-5">
          <span
            className="inline-block max-w-[120px] truncate rounded bg-surface-container-highest px-2 py-1 text-[10px] font-bold text-on-surface-variant uppercase"
            title={item.medication.form || "Generic"}
          >
            {item.medication.form || "Generic"}
          </span>
        </td>
        <td className="px-6 py-5">
          {item.expiry_date ? (
            <div className="flex flex-col">
              <span
                className={`text-sm font-medium ${isExpiringSoon ? "font-bold text-error" : "text-white"}`}
              >
                {new Date(item.expiry_date).toLocaleDateString()}
              </span>
              {isExpiringSoon && (
                <span className="mt-0.5 text-[10px] font-bold text-error uppercase">
                  Expiring Soon
                </span>
              )}
            </div>
          ) : (
            <span className="text-sm text-on-surface-variant">-</span>
          )}
        </td>
        <td className="px-6 py-5 text-center">
          <div className="flex flex-col items-center gap-1">
            <span className={`text-sm font-bold text-${statusColor}`}>
              {isOutOfStock ? 0 : item.quantity}
            </span>
            <div className="h-1 w-12 overflow-hidden rounded-full bg-surface-container-highest">
              <div
                className={`bg-${statusColor} h-full`}
                style={{
                  width: isOutOfStock
                    ? "0%"
                    : isLowStock
                      ? "15%"
                      : "80%",
                }}
              />
            </div>
          </div>
        </td>
        <td className="px-6 py-5 text-right text-sm font-bold text-white">
          {item.price ? Number(item.price).toFixed(2) : "-"}
        </td>
        <td className="px-6 py-5 text-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-${statusColor}/20 bg-${statusColor}/10 px-3 py-1 text-[10px] font-extrabold text-${statusColor} uppercase`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full bg-${statusColor} ${isLowStock ? "animate-pulse" : ""}`}
            />
            {currentStatus.replace(/_/g, " ")}
          </span>
        </td>
        <td className="px-6 py-5 text-right">
          <button
            type="button"
            onClick={() => setEditOpen(true)}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-primary/10 p-2 text-primary transition-all hover:bg-primary hover:text-white"
            title="Edit quantity & expiry"
          >
            <span className="material-symbols-outlined text-[18px]">edit</span>
          </button>
        </td>
      </tr>
    </>
  );
}
