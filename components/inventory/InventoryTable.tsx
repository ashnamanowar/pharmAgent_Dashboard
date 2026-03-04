 "use client";

 import * as React from "react";
 import type { InventoryItem } from "@/types/inventory";
 import { Table, THead, TH, TBody, TR, TD } from "@/components/ui/Table";
 import { formatCurrency, formatShortDate, daysUntil } from "@/lib/utils";
 import { Pencil, Trash2 } from "lucide-react";

 export function InventoryTable(props: {
   items: InventoryItem[];
   onEdit: (partial: Partial<InventoryItem> & { id: string }) => void;
   onDelete: (id: string) => void;
 }) {
   const { items, onEdit, onDelete } = props;
   const [q, setQ] = React.useState("");

   const filtered = React.useMemo(() => {
     const query = q.trim().toLowerCase();
     if (!query) return items;
     return items.filter((i) => i.name.toLowerCase().includes(query) || (i.batchNo ?? "").toLowerCase().includes(query));
   }, [items, q]);

   return (
     <div className="space-y-3">
       <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
         <input
           value={q}
           onChange={(e) => setQ(e.target.value)}
           placeholder="Search medicines…"
          className="input w-full rounded-xl px-3 py-2 text-sm sm:max-w-sm"
         />
         <div className="text-xs text-black/60 dark:text-white/60">
           Showing <span className="font-medium">{filtered.length}</span> items
         </div>
       </div>

       <Table>
         <THead>
           <tr>
             <TH>Medicine</TH>
             <TH>Batch</TH>
             <TH>Expiry</TH>
             <TH className="text-right">MRP</TH>
             <TH className="text-right">Qty</TH>
             <TH className="text-right">Actions</TH>
           </tr>
         </THead>
         <TBody>
           {filtered.map((row) => {
             const d = row.expiryDate ? daysUntil(row.expiryDate) : null;
             const expiryTone =
               d == null ? "" : d <= 30 ? "text-red-600 dark:text-red-400" : d <= 90 ? "text-amber-600 dark:text-amber-400" : "";
             return (
               <TR key={row.id}>
                 <TD className="font-medium">{row.name}</TD>
                 <TD className="text-black/70 dark:text-white/70">{row.batchNo ?? "-"}</TD>
                 <TD className={expiryTone}>{row.expiryDate ? formatShortDate(row.expiryDate) : "-"}</TD>
                 <TD className="text-right">{formatCurrency(row.mrp)}</TD>
                 <TD className="text-right">{row.quantity}</TD>
                 <TD className="text-right">
                   <div className="inline-flex items-center gap-2">
                     <button
                       className="rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/5"
                       onClick={() => onEdit({ ...row })}
                       aria-label="Edit"
                     >
                       <Pencil className="h-4 w-4" />
                     </button>
                     <button
                       className="rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/5"
                       onClick={() => onDelete(row.id)}
                       aria-label="Delete"
                     >
                       <Trash2 className="h-4 w-4" />
                     </button>
                   </div>
                 </TD>
               </TR>
             );
           })}
           {filtered.length === 0 ? (
             <tr>
               <TD colSpan={6} className="py-8 text-center text-black/60 dark:text-white/60">
                 No medicines found.
               </TD>
             </tr>
           ) : null}
         </TBody>
       </Table>
     </div>
   );
 }
