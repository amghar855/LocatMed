"use client";

import { useState, useTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { searchMedicationsCatalog, addInventoryRow } from "@/app/actions/inventory";
import { useDebounce } from "@/hooks/use-debounce";

export function AddMedicationModal() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [results, setResults] = useState<any[]>([]);

  const [selectedMed, setSelectedMed] = useState<any | null>(null);

  const [quantity, setQuantity] = useState("0");
  const [price, setPrice] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  useEffect(() => {
    if (debouncedQuery.length >= 2 && !selectedMed) {
      searchMedicationsCatalog(debouncedQuery).then(setResults);
    } else if (debouncedQuery.length < 2) {
      setResults([]);
    }
  }, [debouncedQuery, selectedMed]);

  const handleSelectMed = (med: any) => {
    setSelectedMed(med);
    setQuery(med.name_fr);
    setResults([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMed) return;

    startTransition(async () => {
      try {
        await addInventoryRow({
          medication_id: selectedMed.id,
          quantity: parseInt(quantity, 10),
          price: price ? parseFloat(price) : undefined,
          expiry_date: expiryDate || null,
        });
        toast.success("Medication added to your inventory.");
        setIsOpen(false);
        resetForm();
        router.refresh();
      } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : String(error);
        if (msg === "DUPLICATE_INVENTORY") {
          toast.error("This medication is already in your inventory.");
        } else if (msg === "Unauthorized") {
          toast.error("Session expired. Please sign in again.");
        } else {
          toast.error("Could not add medication.");
        }
        console.error(error);
      }
    });
  };

  const resetForm = () => {
    setQuery("");
    setResults([]);
    setSelectedMed(null);
    setQuantity("0");
    setPrice("");
    setExpiryDate("");
  };

  const handleClose = () => {
    setIsOpen(false);
    resetForm();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-br from-primary-container to-primary px-6 py-2.5 text-sm font-bold text-white shadow-xl shadow-primary/20 transition-transform hover:scale-[1.02] active:scale-95"
      >
        <span
          className="material-symbols-outlined"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          add_circle
        </span>
        + Add New Medication
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm duration-200 animate-in fade-in"
          onClick={handleClose}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-outline-variant/20 bg-surface-container-low shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant/10 bg-surface-container-lowest/50 px-6 py-5">
              <div>
                <h3 className="font-headline text-xl font-bold text-white">
                  Add to inventory
                </h3>
                <p className="mt-1 text-xs text-outline">
                  Search the catalog (2,839 medications) and add a line to your
                  stock.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full bg-surface-container p-2 text-outline transition-colors hover:bg-surface-container-high hover:text-white active:scale-95"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="custom-scrollbar flex flex-1 flex-col overflow-y-auto p-6"
            >
              <div className="relative space-y-2">
                <label className="block text-xs font-bold tracking-widest text-outline uppercase">
                  Search medication catalog
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute top-1/2 left-3 -translate-y-1/2 text-outline">
                    search
                  </span>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (selectedMed) setSelectedMed(null);
                    }}
                    placeholder="Name, barcode, or DCI (min. 2 characters)…"
                    className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-highest py-3 pr-4 pl-10 text-on-surface transition-all focus:ring-2 focus:ring-primary/50 focus:outline-none"
                  />
                  {selectedMed && (
                    <span className="material-symbols-outlined absolute top-1/2 right-3 -translate-y-1/2 text-secondary">
                      check_circle
                    </span>
                  )}
                </div>

                {results.length > 0 && !selectedMed && (
                  <div className="absolute top-full right-0 left-0 z-50 mt-1 max-h-60 overflow-y-auto rounded-xl border border-outline-variant/20 bg-surface-container-high shadow-2xl custom-scrollbar animate-in slide-in-from-top-2">
                    {results.map((med) => (
                      <button
                        key={med.id}
                        type="button"
                        onClick={() => handleSelectMed(med)}
                        className="w-full cursor-pointer border-b border-outline-variant/10 px-4 py-3 text-left transition-colors last:border-0 hover:bg-surface-container-highest"
                      >
                        <div className="truncate text-sm font-bold text-white">
                          {med.name_fr}
                        </div>
                        <div className="mt-1 flex gap-2 text-xs font-medium text-outline">
                          <span>{med.form}</span>
                          {med.barcode && <span>• {med.barcode}</span>}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div
                className={`mt-6 space-y-4 transition-opacity duration-300 ${selectedMed ? "opacity-100" : "pointer-events-none opacity-40"}`}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold tracking-widest text-outline uppercase">
                      Initial quantity
                    </label>
                    <input
                      type="number"
                      required={!!selectedMed}
                      min="0"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-highest px-4 py-3 font-bold text-white focus:ring-2 focus:ring-primary/50 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold tracking-widest text-outline uppercase">
                      Price (MAD)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-highest px-4 py-3 font-bold text-white focus:ring-2 focus:ring-primary/50 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold tracking-widest text-outline uppercase">
                    Expiry date
                  </label>
                  <input
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full rounded-xl border border-outline-variant/30 bg-surface-container-highest px-4 py-3 font-bold text-white focus:ring-2 focus:ring-primary/50 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-8 flex justify-end gap-3 border-t border-outline-variant/10 pt-6">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-xl px-5 py-2.5 text-sm font-bold text-outline transition-colors hover:bg-surface-container-high hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!selectedMed || isPending}
                  className="flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-on-primary shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                >
                  {isPending && (
                    <span className="material-symbols-outlined animate-spin text-[16px]">
                      progress_activity
                    </span>
                  )}
                  Confirm addition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
