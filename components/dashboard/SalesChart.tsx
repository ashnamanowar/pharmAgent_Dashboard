 "use client";

 import * as React from "react";
 import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
 import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
 import { useSales } from "@/hooks/useSales";
 import { formatCurrency } from "@/lib/utils";

 export function SalesChart() {
   const { series } = useSales();
   const [mounted, setMounted] = React.useState(false);

   React.useEffect(() => {
     setMounted(true);
   }, []);

   const data = React.useMemo(() => series.map((p) => ({ name: p.date, revenue: p.revenue })), [series]);

   return (
     <Card className="mt-4">
       <CardHeader>
         <CardTitle>Revenue (last 7 days)</CardTitle>
         <div className="text-xs text-black/60 dark:text-white/60">Mock data from local transactions</div>
       </CardHeader>
       <div className="h-72 w-full">
         {!mounted ? (
           <div className="grid h-full place-items-center text-sm text-black/60 dark:text-white/60">
             Loading chart…
           </div>
         ) : (
         <ResponsiveContainer width="100%" height="100%">
           <LineChart data={data} margin={{ left: 8, right: 12, top: 8, bottom: 0 }}>
             <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
             <XAxis dataKey="name" tickLine={false} axisLine={false} />
             <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}`} />
             <Tooltip formatter={(v) => formatCurrency(Number(v))} />
             <Line type="monotone" dataKey="revenue" strokeWidth={2} dot={false} stroke="currentColor" />
           </LineChart>
         </ResponsiveContainer>
         )}
       </div>
     </Card>
   );
 }
