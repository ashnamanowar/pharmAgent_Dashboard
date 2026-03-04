 "use client";

 import Link from "next/link";
 import { usePathname } from "next/navigation";
 import {
   Activity,
   BarChart3,
   FileText,
   LayoutDashboard,
   Package,
   ReceiptIndianRupee,
   Settings,
 } from "lucide-react";
 import { cn } from "@/lib/utils";

 const nav = [
   { href: "/", label: "Dashboard", icon: LayoutDashboard },
   { href: "/inventory", label: "Inventory", icon: Package },
   { href: "/billing", label: "Billing", icon: ReceiptIndianRupee },
   { href: "/invoices", label: "Invoices", icon: FileText },
   { href: "/analytics", label: "Analytics", icon: BarChart3 },
   { href: "/settings", label: "Settings", icon: Settings },
 ];

 export function Sidebar() {
   const pathname = usePathname() || "/";
   return (
    <aside className="surface-plain hidden h-screen w-64 shrink-0 border-r p-4 md:block">
       <div className="flex items-center gap-2 rounded-xl px-2 py-2">
         <div className="grid h-9 w-9 place-items-center rounded-xl bg-black text-white dark:bg-white dark:text-black">
           <Activity className="h-5 w-5" />
         </div>
         <div className="leading-tight">
           <div className="text-sm font-semibold">Pharmacy Dashboard</div>
           <div className="text-xs text-black/60 dark:text-white/60">MVP frontend</div>
         </div>
       </div>

       <nav className="mt-6 space-y-1">
         {nav.map((item) => {
           const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
           const Icon = item.icon;
           return (
             <Link
               key={item.href}
               href={item.href}
               className={cn(
                 "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-black/70 hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/5",
                 active && "bg-black/5 text-black dark:bg-white/10 dark:text-white"
               )}
             >
               <Icon className="h-4 w-4" />
               {item.label}
             </Link>
           );
         })}
       </nav>
     </aside>
   );
 }
