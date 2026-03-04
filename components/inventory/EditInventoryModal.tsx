 "use client";

 import * as React from "react";
 import type { InventoryItem } from "@/types/inventory";
 import { Modal } from "@/components/ui/Modal";

 export function EditInventoryModal(props: {
   open: boolean;
   onClose: () => void;
   onSave: (item: Partial<InventoryItem>) => void;
   initial?: Partial<InventoryItem>;
 }) {
   const { open, onClose, onSave, initial } = props;
   const [form, setForm] = React.useState<Partial<InventoryItem>>(initial ?? {});

   React.useEffect(() => {
     setForm(initial ?? {});
   }, [initial, open]);

   return (
     <Modal
       open={open}
       onClose={onClose}
       title="Add medicine"
       description="Add or update medicine information. Data is stored locally in your browser for this MVP."
     >
       <form
         className="grid gap-3 md:grid-cols-2"
         onSubmit={(e) => {
           e.preventDefault();
           onSave(form);
         }}
       >
         <label className="grid gap-1 md:col-span-2">
           <span className="text-xs font-medium text-black/70 dark:text-white/70">Medicine name</span>
           <input
             required
             value={form.name ?? ""}
             onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
             className="input rounded-xl px-3 py-2 text-sm"
             placeholder="e.g. Dolo 650"
           />
         </label>

         <label className="grid gap-1">
           <span className="text-xs font-medium text-black/70 dark:text-white/70">Batch no</span>
           <input
             value={form.batchNo ?? ""}
             onChange={(e) => setForm((s) => ({ ...s, batchNo: e.target.value }))}
             className="input rounded-xl px-3 py-2 text-sm"
             placeholder="Optional"
           />
         </label>

         <label className="grid gap-1">
           <span className="text-xs font-medium text-black/70 dark:text-white/70">Expiry date</span>
           <input
             type="date"
             value={form.expiryDate ? new Date(form.expiryDate).toISOString().slice(0, 10) : ""}
             onChange={(e) =>
               setForm((s) => ({
                 ...s,
                 expiryDate: e.target.value ? new Date(`${e.target.value}T00:00:00`).toISOString() : undefined,
               }))
             }
             className="input rounded-xl px-3 py-2 text-sm"
           />
         </label>

         <label className="grid gap-1">
           <span className="text-xs font-medium text-black/70 dark:text-white/70">MRP (per unit)</span>
           <input
             type="number"
             min={0}
             step="0.01"
             value={form.mrp ?? 0}
             onChange={(e) => setForm((s) => ({ ...s, mrp: Number(e.target.value) }))}
             className="input rounded-xl px-3 py-2 text-sm"
           />
         </label>

         <label className="grid gap-1">
           <span className="text-xs font-medium text-black/70 dark:text-white/70">GST %</span>
           <input
             type="number"
             min={0}
             step="0.1"
             value={form.gstPercent ?? 5}
             onChange={(e) => setForm((s) => ({ ...s, gstPercent: Number(e.target.value) }))}
             className="input rounded-xl px-3 py-2 text-sm"
           />
         </label>

         <label className="grid gap-1 md:col-span-2">
           <span className="text-xs font-medium text-black/70 dark:text-white/70">Quantity</span>
           <input
             type="number"
             min={0}
             step="1"
             value={form.quantity ?? 0}
             onChange={(e) => setForm((s) => ({ ...s, quantity: Number(e.target.value) }))}
             className="input rounded-xl px-3 py-2 text-sm"
           />
         </label>

         <div className="mt-2 flex items-center justify-end gap-2 md:col-span-2">
           <button
             type="button"
             onClick={onClose}
             className="rounded-xl border border-black/10 bg-white/60 px-3 py-2 text-sm font-medium hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
           >
             Cancel
           </button>
           <button
             type="submit"
             className="rounded-xl bg-black px-3 py-2 text-sm font-medium text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
           >
             Save
           </button>
         </div>
       </form>
     </Modal>
   );
 }
