 "use client";

 import * as React from "react";
 import type { Invoice } from "@/types/invoice";
 import { createInvoice, deleteInvoice, listInvoices } from "@/lib/api";

 export function useInvoices() {
   const [invoices, setInvoices] = React.useState<Invoice[]>([]);
   const [loading, setLoading] = React.useState(true);

   const refresh = React.useCallback(() => {
     setInvoices(listInvoices());
   }, []);

   React.useEffect(() => {
     refresh();
     setLoading(false);
   }, [refresh]);

   const add = React.useCallback((input: Omit<Invoice, "id" | "createdAt">) => {
     const inv = createInvoice(input);
     refresh();
     return inv;
   }, [refresh]);

   const remove = React.useCallback((id: string) => {
     deleteInvoice(id);
     refresh();
   }, [refresh]);

   return { invoices, loading, refresh, add, remove };
 }
