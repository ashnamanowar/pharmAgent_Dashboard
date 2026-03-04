 "use client";

 import * as React from "react";
 import { BillingTable } from "@/components/billing/BillingTable";
 import { BillViewer } from "@/components/billing/BillViewer";
 import type { Transaction } from "@/types/transaction";

 export default function BillingPage() {
   const [lastBill, setLastBill] = React.useState<Transaction | null>(null);

   return (
     <div className="grid gap-4 xl:grid-cols-[1fr_420px]">
       <div className="space-y-4">
         <div>
           <div className="text-sm text-black/60 dark:text-white/60">Stock-out (sale) flow</div>
           <div className="text-lg font-semibold">Billing</div>
         </div>
         <BillingTable onCreated={(txn) => setLastBill(txn)} />
       </div>
       <div className="xl:sticky xl:top-6 xl:self-start">
         <BillViewer transaction={lastBill} />
       </div>
     </div>
   );
 }
