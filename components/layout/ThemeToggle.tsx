 "use client";

 import * as React from "react";
 import { useTheme } from "next-themes";
 import { Moon, Sun } from "lucide-react";

 export function ThemeToggle() {
   const { theme, resolvedTheme, setTheme } = useTheme();
   const [mounted, setMounted] = React.useState(false);

   React.useEffect(() => setMounted(true), []);
   if (!mounted) return null;

   const isDark = resolvedTheme === "dark";
   const active = theme ?? "system";

   const base =
     "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-black/5 dark:hover:bg-white/10";
   const on = "bg-black/5 text-black dark:bg-white/10 dark:text-white";

   return (
     <div className="surface-plain inline-flex items-center gap-1 rounded-2xl p-1">
       <button
         type="button"
         onClick={() => setTheme("light")}
         className={`${base} ${active === "light" ? on : ""}`}
         aria-pressed={active === "light"}
         aria-label="Set light theme"
       >
         <Sun className="h-4 w-4" />
         <span className="hidden sm:inline">Light</span>
       </button>
       <button
         type="button"
         onClick={() => setTheme("dark")}
         className={`${base} ${active === "dark" ? on : ""}`}
         aria-pressed={active === "dark"}
         aria-label="Set dark theme"
       >
         <Moon className="h-4 w-4" />
         <span className="hidden sm:inline">Dark</span>
       </button>
       <button
         type="button"
         onClick={() => setTheme("system")}
         className={`${base} ${active === "system" ? on : ""}`}
         aria-pressed={active === "system"}
         aria-label="Use system theme"
         title={`System (${isDark ? "dark" : "light"})`}
       >
         <span className="text-xs font-semibold">Auto</span>
       </button>
     </div>
   );
 }
