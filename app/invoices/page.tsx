 "use client";

 import * as React from "react";
 import { useInvoices } from "@/hooks/useInvoices";
 import { InvoiceTable } from "@/components/invoices/InvoiceTable";
 import { InvoiceViewer } from "@/components/invoices/InvoiceViewer";
 import type { Invoice } from "@/types/invoice";

 export default function InvoicesPage() {
   const { invoices, add, remove } = useInvoices();
   const [selected, setSelected] = React.useState<Invoice | null>(null);

   return (
     <div className="grid gap-4 xl:grid-cols-[1fr_420px]">
       <div className="space-y-4">
         <div>
           <div className="text-sm text-black/60 dark:text-white/60">Stock-in records</div>
           <div className="text-lg font-semibold">Invoices</div>
         </div>
         <InvoiceTable
           invoices={invoices}
           onSelect={(inv) => setSelected(inv)}
           onDelete={(id) => {
             if (selected?.id === id) setSelected(null);
             remove(id);
           }}
           onQuickAdd={() => {
             const today = new Date().toISOString();
             add({
               vendorName: "Demo Supplier",
               invoiceDate: today,
               invoiceNumber: `DEMO-${Math.floor(Math.random() * 10000)}`,
               lineItems: [
                 { id: "li1", name: "Dolo 650", quantity: 10, mrp: 30, gstPercent: 5 },
                 { id: "li2", name: "Paracetamol 500", quantity: 20, mrp: 12, gstPercent: 5 },
               ],
             });
           }}
         />
       </div>
       <div className="xl:sticky xl:top-6 xl:self-start">
         <InvoiceViewer invoice={selected} />
       </div>
     </div>
   );
 }
