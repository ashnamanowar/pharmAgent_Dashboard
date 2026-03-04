 "use client";

 import * as React from "react";
 import type { InventoryItem } from "@/types/inventory";
 import { deleteInventory, listInventory, upsertInventory } from "@/lib/api";
 import { uid } from "@/lib/utils";

 export function useInventory() {
   const [items, setItems] = React.useState<InventoryItem[]>([]);
   const [loading, setLoading] = React.useState(true);

   const refresh = React.useCallback(() => {
     setItems(listInventory());
   }, []);

   React.useEffect(() => {
     refresh();
     setLoading(false);
   }, [refresh]);

   const save = React.useCallback((partial: Partial<InventoryItem> & { id?: string }) => {
     const base: InventoryItem = {
       id: partial.id ?? uid("med"),
       name: partial.name ?? "",
       batchNo: partial.batchNo,
       expiryDate: partial.expiryDate,
       mrp: Number(partial.mrp ?? 0),
       gstPercent: partial.gstPercent,
       quantity: Number(partial.quantity ?? 0),
       updatedAt: new Date().toISOString(),
     };
     upsertInventory(base);
     refresh();
   }, [refresh]);

   const remove = React.useCallback((id: string) => {
     deleteInventory(id);
     refresh();
   }, [refresh]);

   return { items, loading, refresh, save, remove };
 }
