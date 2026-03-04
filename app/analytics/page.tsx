 "use client";

 import { RevenueChart } from "@/components/analytics/RevenueChart";
 import { MedicineChart } from "@/components/analytics/MedicineChart";

 export default function AnalyticsPage() {
   return (
     <div className="space-y-4">
       <div>
         <div className="text-sm text-black/60 dark:text-white/60">Insights from mock transactions</div>
         <div className="text-lg font-semibold">Analytics</div>
       </div>
       <div className="grid gap-4 xl:grid-cols-2">
         <RevenueChart />
         <MedicineChart />
       </div>
     </div>
   );
 }
