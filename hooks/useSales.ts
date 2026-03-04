 "use client";

 import * as React from "react";
 import { listInventory, listTransactions } from "@/lib/api";

 type SalesPoint = { date: string; revenue: number };

 function startOfDay(d: Date) {
   const x = new Date(d);
   x.setHours(0, 0, 0, 0);
   return x;
 }

 export function useSales() {
   const [loading, setLoading] = React.useState(true);
   const [series, setSeries] = React.useState<SalesPoint[]>([]);
   const [stats, setStats] = React.useState({
     totalSkus: 0,
     totalUnits: 0,
     expiringSoon: 0,
     revenue7d: 0,
   });

   const refresh = React.useCallback(() => {
     const inventory = listInventory();
     const txns = listTransactions("sale");

     const totalSkus = inventory.length;
     const totalUnits = inventory.reduce((s, i) => s + i.quantity, 0);
     const expiringSoon = inventory.filter((i) => {
       if (!i.expiryDate) return false;
       const days = Math.ceil((new Date(i.expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
       return days <= 30;
     }).length;

     const today = startOfDay(new Date());
     const points: SalesPoint[] = [];
     let revenue7d = 0;
     for (let i = 6; i >= 0; i--) {
       const day = new Date(today);
       day.setDate(today.getDate() - i);
       const next = new Date(day);
       next.setDate(day.getDate() + 1);

       const revenue = txns
         .filter((t) => {
           const ts = new Date(t.createdAt).getTime();
           return ts >= day.getTime() && ts < next.getTime();
         })
         .reduce((s, t) => s + t.total, 0);

       revenue7d += revenue;
       points.push({ date: day.toLocaleDateString("en-IN", { month: "short", day: "2-digit" }), revenue });
     }

     setSeries(points);
     setStats({ totalSkus, totalUnits, expiringSoon, revenue7d });
   }, []);

   React.useEffect(() => {
     refresh();
     setLoading(false);
   }, [refresh]);

   return { loading, stats, series, refresh };
 }
