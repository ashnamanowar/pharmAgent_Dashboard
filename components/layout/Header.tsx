 "use client";

 import { useMemo } from "react";
 import { usePathname } from "next/navigation";
 import { Search } from "lucide-react";
 import { ThemeToggle } from "@/components/layout/ThemeToggle";

 const titles: Record<string, string> = {
   "/": "Dashboard",
   "/inventory": "Inventory",
   "/billing": "Billing",
   "/invoices": "Invoices",
   "/analytics": "Analytics",
   "/settings": "Settings",
 };

 export function Header() {
   const pathname = usePathname() || "/";

   const title = useMemo(() => {
     if (titles[pathname]) return titles[pathname];
     const match = Object.keys(titles)
       .filter((k) => k !== "/" && pathname.startsWith(k))
       .sort((a, b) => b.length - a.length)[0];
     return match ? titles[match] : "Pharmacy Dashboard";
   }, [pathname]);

   return (
    <header className="surface-plain flex items-center justify-between gap-3 border-b px-4 py-3 md:px-6">
       <div>
         <div className="text-sm text-black/60 dark:text-white/60">Pharmacy</div>
         <div className="text-lg font-semibold tracking-tight">{title}</div>
       </div>

       <div className="flex items-center gap-2">
        <div className="surface-soft hidden items-center gap-2 rounded-xl px-3 py-2 text-sm text-black/70 shadow-sm dark:text-white/70 md:flex">
           <Search className="h-4 w-4" />
           <span className="text-black/50 dark:text-white/50">Search (UI only)</span>
         </div>
         <ThemeToggle />
       </div>
     </header>
   );
 }
