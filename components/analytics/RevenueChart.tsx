 "use client";

 import * as React from "react";
 import { BarChart, Bar, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
 import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
 import { listTransactions } from "@/lib/api";
 import { formatCurrency } from "@/lib/utils";

 export function RevenueChart() {
   const [mounted, setMounted] = React.useState(false);
   React.useEffect(() => setMounted(true), []);

   const data = React.useMemo(() => {
     const txns = listTransactions("sale");
     const buckets = new Map<string, number>();
     for (const t of txns) {
       const d = new Date(t.createdAt);
       const key = d.toLocaleDateString("en-IN", { month: "short", day: "2-digit" });
       buckets.set(key, (buckets.get(key) ?? 0) + t.total);
     }
     return Array.from(buckets.entries()).map(([name, revenue]) => ({ name, revenue }));
   }, []);

   return (
     <Card>
       <CardHeader>
         <CardTitle>Revenue by day</CardTitle>
         <div className="text-xs text-black/60 dark:text-white/60">Aggregated from local sales</div>
       </CardHeader>
       <div className="h-72">
         {!mounted ? (
           <div className="grid h-full place-items-center text-sm text-black/60 dark:text-white/60">
             Loading chart…
           </div>
         ) : (
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={data} margin={{ left: 8, right: 12, top: 8, bottom: 0 }}>
               <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
               <XAxis dataKey="name" tickLine={false} axisLine={false} />
               <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}`} />
               <Tooltip formatter={(v) => formatCurrency(Number(v))} />
               <Bar dataKey="revenue" fill="currentColor" radius={[8, 8, 0, 0]} />
             </BarChart>
           </ResponsiveContainer>
         )}
       </div>
     </Card>
   );
 }
