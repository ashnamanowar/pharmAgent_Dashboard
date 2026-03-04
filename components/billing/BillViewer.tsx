 "use client";

 import * as React from "react";
 import type { Transaction } from "@/types/transaction";
 import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
 import { Table, THead, TH, TBody, TR, TD } from "@/components/ui/Table";
 import { formatCurrency, formatDate } from "@/lib/utils";
 import { Printer } from "lucide-react";

 export function BillViewer(props: { transaction: Transaction | null }) {
   const txn = props.transaction;
   const printableRef = React.useRef<HTMLDivElement | null>(null);

   if (!txn) {
     return (
       <Card>
         <CardHeader>
           <CardTitle>Bill preview</CardTitle>
         </CardHeader>
         <div className="text-sm text-black/60 dark:text-white/60">
           Create a bill to preview it here. (This is a frontend-only PDF/print mock.)
         </div>
       </Card>
     );
   }

   return (
     <Card>
       <CardHeader>
         <CardTitle>Bill</CardTitle>
         <button
           className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white/60 px-3 py-2 text-sm font-medium hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
           onClick={() => window.print()}
         >
           <Printer className="h-4 w-4" />
           Print / Save as PDF
         </button>
       </CardHeader>

       <div ref={printableRef} className="space-y-3">
         <div className="text-sm">
           <div className="font-semibold">Crescentia Pharmacy</div>
           <div className="text-black/60 dark:text-white/60">{formatDate(txn.createdAt)}</div>
           {txn.customerName ? (
             <div className="mt-1">
               <span className="text-black/60 dark:text-white/60">Customer: </span>
               <span className="font-medium">{txn.customerName}</span>
             </div>
           ) : null}
           <div className="mt-1">
             <span className="text-black/60 dark:text-white/60">Bill ID: </span>
             <span className="font-mono text-xs">{txn.id}</span>
           </div>
         </div>

         <Table>
           <THead>
             <tr>
               <TH>Item</TH>
               <TH className="text-right">Qty</TH>
               <TH className="text-right">Rate</TH>
               <TH className="text-right">Amount</TH>
             </tr>
           </THead>
           <TBody>
             {txn.items.map((it) => (
               <TR key={it.id}>
                 <TD className="font-medium">{it.name}</TD>
                 <TD className="text-right">{it.quantity}</TD>
                 <TD className="text-right">{formatCurrency(it.mrp)}</TD>
                 <TD className="text-right">{formatCurrency(it.mrp * it.quantity)}</TD>
               </TR>
             ))}
           </TBody>
         </Table>

         <div className="space-y-1 text-sm">
           <div className="flex items-center justify-between">
             <span className="text-black/60 dark:text-white/60">Subtotal</span>
             <span className="font-medium">{formatCurrency(txn.subtotal)}</span>
           </div>
           <div className="flex items-center justify-between">
             <span className="text-black/60 dark:text-white/60">Tax</span>
             <span className="font-medium">{formatCurrency(txn.tax)}</span>
           </div>
           <div className="flex items-center justify-between text-base">
             <span className="font-semibold">Total</span>
             <span className="font-semibold">{formatCurrency(txn.total)}</span>
           </div>
         </div>
       </div>
     </Card>
   );
 }
