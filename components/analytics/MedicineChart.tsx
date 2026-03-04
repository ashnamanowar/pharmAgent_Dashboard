 "use client";

 import * as React from "react";
 import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
 import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
 import { listInventory } from "@/lib/api";
 import { formatCurrency } from "@/lib/utils";

 const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#ef4444", "#7c3aed", "#06b6d4"];

 export function MedicineChart() {
   const [mounted, setMounted] = React.useState(false);
   React.useEffect(() => setMounted(true), []);

   const data = React.useMemo(() => {
     const inv = listInventory();
     const top = inv
       .slice()
       .sort((a, b) => b.quantity * b.mrp - a.quantity * a.mrp)
       .slice(0, 6)
       .map((i) => ({ name: i.name, value: i.quantity * i.mrp }));
     return top;
   }, []);

   return (
     <Card>
       <CardHeader>
         <CardTitle>Stock value (top medicines)</CardTitle>
         <div className="text-xs text-black/60 dark:text-white/60">Based on MRP × quantity</div>
       </CardHeader>
       <div className="h-72">
         {!mounted ? (
           <div className="grid h-full place-items-center text-sm text-black/60 dark:text-white/60">
             Loading chart…
           </div>
         ) : (
           <ResponsiveContainer width="100%" height="100%">
             <PieChart>
               <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                 {data.map((_, idx) => (
                   <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                 ))}
               </Pie>
               <Tooltip formatter={(v) => formatCurrency(Number(v))} />
             </PieChart>
           </ResponsiveContainer>
         )}
       </div>
     </Card>
   );
 }
