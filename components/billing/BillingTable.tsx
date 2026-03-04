 "use client";

 import * as React from "react";
 import { createSaleTransaction, listInventory } from "@/lib/api";
 import { formatCurrency } from "@/lib/utils";
 import type { InventoryItem } from "@/types/inventory";
 import type { Transaction } from "@/types/transaction";
 import { Plus, Trash2 } from "lucide-react";
 import { Card } from "@/components/ui/Card";

 type DraftLine = { inventoryId: string; quantity: number };

 export function BillingTable(props: { onCreated: (t: Transaction) => void }) {
   const { onCreated } = props;
   const [customerName, setCustomerName] = React.useState("");
   const [draft, setDraft] = React.useState<DraftLine[]>([{ inventoryId: "", quantity: 1 }]);
   const [error, setError] = React.useState<string | null>(null);
   const [inventory, setInventory] = React.useState<InventoryItem[]>([]);

   React.useEffect(() => {
     setInventory(listInventory());
   }, []);

   const enriched = React.useMemo(() => {
     return draft
       .filter((d) => d.inventoryId && d.quantity > 0)
       .map((d) => {
         const inv = inventory.find((i) => i.id === d.inventoryId);
         return inv
           ? {
               id: d.inventoryId,
               name: inv.name,
               mrp: inv.mrp,
               gstPercent: inv.gstPercent ?? 0,
               max: inv.quantity,
               quantity: d.quantity,
             }
           : null;
       })
       .filter(Boolean) as Array<{
       id: string;
       name: string;
       mrp: number;
       gstPercent: number;
       max: number;
       quantity: number;
     }>;
   }, [draft, inventory]);

   const subtotal = enriched.reduce((s, it) => s + it.mrp * it.quantity, 0);
   const tax = enriched.reduce((s, it) => s + (it.mrp * it.quantity * it.gstPercent) / 100, 0);
   const total = subtotal + tax;

   return (
     <Card className="space-y-4">
       <div className="grid gap-3 md:grid-cols-2">
         <label className="grid gap-1 md:col-span-2">
           <span className="text-xs font-medium text-black/70 dark:text-white/70">Customer name (optional)</span>
           <input
             value={customerName}
             onChange={(e) => setCustomerName(e.target.value)}
             placeholder="Walk-in customer"
             className="input rounded-xl px-3 py-2 text-sm"
           />
         </label>
       </div>

       <div className="space-y-2">
         <div className="flex items-center justify-between">
           <div className="text-sm font-semibold">Line items</div>
           <button
             onClick={() => setDraft((d) => [...d, { inventoryId: "", quantity: 1 }])}
             className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white/60 px-3 py-2 text-sm font-medium hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
           >
             <Plus className="h-4 w-4" />
             Add line
           </button>
         </div>

         {draft.map((row, idx) => (
           <div key={idx} className="grid gap-2 md:grid-cols-[1fr_140px_40px]">
             <select
               value={row.inventoryId}
               onChange={(e) =>
                 setDraft((d) => d.map((x, i) => (i === idx ? { ...x, inventoryId: e.target.value } : x)))
               }
              className="input rounded-xl px-3 py-2 text-sm"
             >
               <option value="">Select medicine…</option>
               {inventory.map((i) => (
                 <option key={i.id} value={i.id}>
                   {i.name} (stock: {i.quantity})
                 </option>
               ))}
             </select>

             <input
               type="number"
               min={1}
               step={1}
               value={row.quantity}
               onChange={(e) =>
                 setDraft((d) => d.map((x, i) => (i === idx ? { ...x, quantity: Number(e.target.value) } : x)))
               }
              className="input rounded-xl px-3 py-2 text-sm"
               placeholder="Qty"
             />

             <button
               onClick={() => setDraft((d) => d.filter((_, i) => i !== idx))}
               className="rounded-xl border border-black/10 bg-white/60 p-2 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
               aria-label="Remove line"
               type="button"
             >
               <Trash2 className="h-4 w-4" />
             </button>
           </div>
         ))}
       </div>

      <div className="surface-soft rounded-xl p-3 text-sm">
         <div className="flex items-center justify-between">
           <span className="text-black/60 dark:text-white/60">Subtotal</span>
           <span className="font-medium">{formatCurrency(subtotal)}</span>
         </div>
         <div className="flex items-center justify-between">
           <span className="text-black/60 dark:text-white/60">Tax</span>
           <span className="font-medium">{formatCurrency(tax)}</span>
         </div>
         <div className="mt-1 flex items-center justify-between text-base">
           <span className="font-semibold">Total</span>
           <span className="font-semibold">{formatCurrency(total)}</span>
         </div>
       </div>

       {error ? <div className="text-sm text-red-600 dark:text-red-400">{error}</div> : null}

       <div className="flex items-center justify-end gap-2">
         <button
           type="button"
           className="rounded-xl border border-black/10 bg-white/60 px-3 py-2 text-sm font-medium hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
           onClick={() => {
             setDraft([{ inventoryId: "", quantity: 1 }]);
             setCustomerName("");
             setError(null);
           }}
         >
           Reset
         </button>
         <button
           type="button"
           className="rounded-xl bg-black px-3 py-2 text-sm font-medium text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
           onClick={() => {
             setError(null);
             try {
               const txn = createSaleTransaction({
                 customerName: customerName.trim() || undefined,
                 items: enriched.map((e) => ({ inventoryId: e.id, quantity: e.quantity })),
                 source: "dashboard",
               });
               onCreated(txn);
               setInventory(listInventory());
               setDraft([{ inventoryId: "", quantity: 1 }]);
               setCustomerName("");
             } catch (e) {
               setError(e instanceof Error ? e.message : "Failed to create bill");
             }
           }}
           disabled={enriched.length === 0}
         >
           Create bill
         </button>
       </div>
     </Card>
   );
 }
