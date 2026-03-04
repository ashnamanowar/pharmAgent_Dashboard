 "use client";

 import * as React from "react";
 import { X } from "lucide-react";
 import { cn } from "@/lib/utils";

 export function Modal(props: {
   open: boolean;
   title?: string;
   description?: string;
   onClose: () => void;
   children: React.ReactNode;
   className?: string;
 }) {
   const { open, title, description, onClose, children, className } = props;

   React.useEffect(() => {
     if (!open) return;
     const onKeyDown = (e: KeyboardEvent) => {
       if (e.key === "Escape") onClose();
     };
     window.addEventListener("keydown", onKeyDown);
     return () => window.removeEventListener("keydown", onKeyDown);
   }, [open, onClose]);

   if (!open) return null;

   return (
     <div className="fixed inset-0 z-50">
       <button
         aria-label="Close modal"
         className="absolute inset-0 bg-black/40"
         onClick={onClose}
       />
       <div className="absolute left-1/2 top-1/2 w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2">
         <div className={cn("surface rounded-2xl p-5", className)}>
           <div className="flex items-start justify-between gap-4">
             <div>
               {title ? <h2 className="text-base font-semibold">{title}</h2> : null}
               {description ? (
                 <p className="mt-1 text-sm text-black/60 dark:text-white/60">{description}</p>
               ) : null}
             </div>
             <button
               className="rounded-lg p-2 text-black/70 hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/5"
               onClick={onClose}
               aria-label="Close"
             >
               <X className="h-4 w-4" />
             </button>
           </div>
           <div className="mt-4">{children}</div>
         </div>
       </div>
     </div>
   );
 }
