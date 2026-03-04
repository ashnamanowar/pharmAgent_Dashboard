 "use client";

 import type { Invoice } from "@/types/invoice";
 import { Table, THead, TH, TBody, TR, TD } from "@/components/ui/Table";
 import { formatShortDate } from "@/lib/utils";
 import { Trash2, Plus } from "lucide-react";

 export function InvoiceTable(props: {
   invoices: Invoice[];
   onSelect: (invoice: Invoice) => void;
   onDelete: (id: string) => void;
   onQuickAdd: () => void;
 }) {
   const { invoices, onSelect, onDelete, onQuickAdd } = props;

   return (
     <div className="space-y-3">
       <div className="flex items-center justify-end">
         <button
           onClick={onQuickAdd}
           className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white/60 px-3 py-2 text-sm font-medium hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
         >
           <Plus className="h-4 w-4" />
           Add demo invoice
         </button>
       </div>

       <Table>
         <THead>
           <tr>
             <TH>Vendor</TH>
             <TH>Invoice #</TH>
             <TH>Date</TH>
             <TH className="text-right">Items</TH>
             <TH className="text-right">Actions</TH>
           </tr>
         </THead>
         <TBody>
           {invoices.map((inv) => (
             <TR key={inv.id}>
               <TD className="font-medium">
                 <button className="text-left hover:underline" onClick={() => onSelect(inv)}>
                   {inv.vendorName}
                 </button>
               </TD>
               <TD className="text-black/70 dark:text-white/70">{inv.invoiceNumber ?? "-"}</TD>
               <TD className="text-black/70 dark:text-white/70">{formatShortDate(inv.invoiceDate)}</TD>
               <TD className="text-right">{inv.lineItems.length}</TD>
               <TD className="text-right">
                 <button
                   className="rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/5"
                   onClick={() => onDelete(inv.id)}
                   aria-label="Delete invoice"
                 >
                   <Trash2 className="h-4 w-4" />
                 </button>
               </TD>
             </TR>
           ))}
           {invoices.length === 0 ? (
             <tr>
               <TD colSpan={5} className="py-8 text-center text-black/60 dark:text-white/60">
                 No invoices yet. Add a demo invoice to test stock-in.
               </TD>
             </tr>
           ) : null}
         </TBody>
       </Table>
     </div>
   );
 }
