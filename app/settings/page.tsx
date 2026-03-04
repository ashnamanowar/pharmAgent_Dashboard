 "use client";

 import * as React from "react";
 import { resetMockDb } from "@/lib/api";
 import { Card, CardHeader, CardTitle } from "@/components/ui/Card";

 export default function SettingsPage() {
   const [done, setDone] = React.useState(false);

   return (
     <div className="space-y-4">
       <div>
         <div className="text-sm text-black/60 dark:text-white/60">Local-only settings</div>
         <div className="text-lg font-semibold">Settings</div>
       </div>

       <Card>
         <CardHeader>
           <CardTitle>Mock data</CardTitle>
         </CardHeader>
         <div className="space-y-3 text-sm text-black/70 dark:text-white/70">
           <p>
             This frontend stores data in <span className="font-medium">localStorage</span> so you can test Inventory →
             Billing → Analytics without any backend.
           </p>
           <div className="flex items-center gap-2">
             <button
               className="rounded-xl bg-black px-3 py-2 text-sm font-medium text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
               onClick={() => {
                 resetMockDb();
                 setDone(true);
                 window.location.reload();
               }}
             >
               Reset local DB
             </button>
             {done ? <span className="text-xs text-black/60 dark:text-white/60">Reset done.</span> : null}
           </div>
         </div>
       </Card>

       <Card>
         <CardHeader>
           <CardTitle>Backend integration (next step)</CardTitle>
         </CardHeader>
         <div className="text-sm text-black/70 dark:text-white/70">
           When your Azure Functions backend is ready (Twilio webhook + Cosmos), replace the local mock API in{" "}
           <span className="font-mono">lib/api.ts</span> with real HTTP calls.
         </div>
       </Card>
     </div>
   );
 }
