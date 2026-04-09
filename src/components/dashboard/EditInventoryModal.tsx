"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { updateInventoryRow } from "@/app/actions/inventory";

type Item = {
  id: string;
  quantity: number;
  expiry_date: string | Date | null;
  medication: { name_fr: string };
};

export function EditInventoryModal({
  item,
  open,
  onClose,
}: {
  item: Item;
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [quantity, setQuantity] = useState(String(item.quantity ?? 0));
  const [expiry, setExpiry] = useState(
    item.expiry_date
      ? new Date(item.expiry_date).toISOString().split("T")[0]
      : ""
  );

  useEffect(() => {
    if (!open) return;
    setQuantity(String(item.quantity ?? 0));
    setExpiry(
      item.expiry_date
        ? new Date(item.expiry_date).toISOString().split("T")[0]
        : ""
    );
  }, [open, item]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const res = await updateInventoryRow(item.id, {
          quantity: Number(quantity),
          expiry_date: expiry || null,
        });

        if (res.waitlistNotified && res.waitlistMedicationName) {
          toast.success(
            `Alert: Users waiting for ${res.waitlistMedicationName} have been notified!`
          );
        } else {
          toast.success("Inventory updated.");
        }

        onClose();
        router.refresh();
      } catch (err) {
        console.error(err);
        toast.error("Could not update inventory.");
      }
    });
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-low w-full max-w-md rounded-3xl border border-outline-variant/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-inv-title"
      >
        <div className="flex items-center justify-between border-b border-outline-variant/10 bg-surface-container-lowest/50 px-6 py-4">
          <h3
            id="edit-inv-title"
            className="font-headline text-lg font-bold text-white"
          >
            Edit stock
          </h3>
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="rounded-full p-2 text-outline transition-colors hover:bg-surface-container-high hover:text-white disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div className="rounded-2xl bg-surface-container p-4">
            <p className="text-sm font-bold text-white">{item.medication.name_fr}</p>
            <p className="mt-1 text-xs text-outline">Quantity & expiry only</p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-widest text-outline">
              Quantity
            </label>
            <input
              type="number"
              min={0}
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-highest px-4 py-3 font-bold text-white focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-widest text-outline">
              Expiry date
            </label>
            <input
              type="date"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-highest px-4 py-3 font-bold text-white focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="rounded-xl px-5 py-2.5 text-sm font-bold text-outline transition-colors hover:bg-surface-container-high hover:text-white disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-on-primary shadow-lg transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-50"
            >
              {isPending ? "Saving…" : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
