 "use client";

 import type { Invoice } from "@/types/invoice";
 import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
 import { Table, THead, TH, TBody, TR, TD } from "@/components/ui/Table";
 import { formatCurrency, formatDate, formatShortDate } from "@/lib/utils";

 export function InvoiceViewer(props: { invoice: Invoice | null }) {
   const inv = props.invoice;
   if (!inv) {
     return (
       <Card>
         <CardHeader>
           <CardTitle>Invoice preview</CardTitle>
         </CardHeader>
         <div className="text-sm text-black/60 dark:text-white/60">Select an invoice to preview details.</div>
       </Card>
     );
   }

   const subtotal = inv.lineItems.reduce((s, it) => s + it.mrp * it.quantity, 0);
   const tax = inv.lineItems.reduce((s, it) => s + (it.mrp * it.quantity * (it.gstPercent ?? 0)) / 100, 0);
   const total = subtotal + tax;

   return (
     <Card>
       <CardHeader>
         <CardTitle>Invoice</CardTitle>
         <div className="text-xs text-black/60 dark:text-white/60">{formatDate(inv.createdAt)}</div>
       </CardHeader>

       <div className="space-y-2 text-sm">
         <div className="flex items-center justify-between">
           <span className="text-black/60 dark:text-white/60">Vendor</span>
           <span className="font-medium">{inv.vendorName}</span>
         </div>
         <div className="flex items-center justify-between">
           <span className="text-black/60 dark:text-white/60">Invoice #</span>
           <span className="font-medium">{inv.invoiceNumber ?? "-"}</span>
         </div>
         <div className="flex items-center justify-between">
           <span className="text-black/60 dark:text-white/60">Invoice date</span>
           <span className="font-medium">{formatShortDate(inv.invoiceDate)}</span>
         </div>
       </div>

       <div className="mt-4">
         <Table>
           <THead>
             <tr>
               <TH>Item</TH>
               <TH className="text-right">Qty</TH>
               <TH className="text-right">MRP</TH>
             </tr>
           </THead>
           <TBody>
             {inv.lineItems.map((it) => (
               <TR key={it.id}>
                 <TD className="font-medium">{it.name}</TD>
                 <TD className="text-right">{it.quantity}</TD>
                 <TD className="text-right">{formatCurrency(it.mrp)}</TD>
               </TR>
             ))}
           </TBody>
         </Table>
       </div>

       <div className="mt-4 space-y-1 text-sm">
         <div className="flex items-center justify-between">
           <span className="text-black/60 dark:text-white/60">Subtotal</span>
           <span className="font-medium">{formatCurrency(subtotal)}</span>
         </div>
         <div className="flex items-center justify-between">
           <span className="text-black/60 dark:text-white/60">Tax</span>
           <span className="font-medium">{formatCurrency(tax)}</span>
         </div>
         <div className="flex items-center justify-between text-base">
           <span className="font-semibold">Total</span>
           <span className="font-semibold">{formatCurrency(total)}</span>
         </div>
       </div>
     </Card>
   );
 }
