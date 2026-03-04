 "use client";

 import { Card, CardHeader, CardTitle, CardValue } from "@/components/ui/Card";
 import { formatCurrency } from "@/lib/utils";
 import { useSales } from "@/hooks/useSales";
 import { Package, TriangleAlert, TrendingUp, Boxes } from "lucide-react";

 export function StatsCards() {
   const { stats } = useSales();
   const cards = [
     {
       title: "SKUs",
       value: stats.totalSkus.toString(),
       icon: Package,
     },
     {
       title: "Units in stock",
       value: stats.totalUnits.toString(),
       icon: Boxes,
     },
     {
       title: "Expiring in 30 days",
       value: stats.expiringSoon.toString(),
       icon: TriangleAlert,
     },
     {
       title: "Revenue (7d)",
       value: formatCurrency(stats.revenue7d),
       icon: TrendingUp,
     },
   ];

   return (
     <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
       {cards.map((c) => {
         const Icon = c.icon;
         return (
           <Card key={c.title}>
             <CardHeader>
               <CardTitle>{c.title}</CardTitle>
               <div className="rounded-lg bg-black/5 p-2 text-black/70 dark:bg-white/10 dark:text-white/80">
                 <Icon className="h-4 w-4" />
               </div>
             </CardHeader>
             <CardValue>{c.value}</CardValue>
           </Card>
         );
       })}
     </div>
   );
 }
