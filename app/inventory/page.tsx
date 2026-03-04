 "use client";

 import * as React from "react";
 import { Plus } from "lucide-react";
 import { useInventory } from "@/hooks/useInventory";
 import { InventoryTable } from "@/components/inventory/InventoryTable";
 import { EditInventoryModal } from "@/components/inventory/EditInventoryModal";

 export default function InventoryPage() {
   const { items, save, remove } = useInventory();
   const [open, setOpen] = React.useState(false);

   return (
     <div className="space-y-4">
       <div className="flex items-center justify-between gap-3">
         <div>
           <div className="text-sm text-black/60 dark:text-white/60">Manage current stock</div>
           <div className="text-lg font-semibold">Inventory</div>
         </div>
         <button
           onClick={() => setOpen(true)}
           className="inline-flex items-center gap-2 rounded-xl bg-black px-3 py-2 text-sm font-medium text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
         >
           <Plus className="h-4 w-4" />
           Add medicine
         </button>
       </div>

       <InventoryTable items={items} onEdit={save} onDelete={remove} />
       <EditInventoryModal open={open} onClose={() => setOpen(false)} onSave={(x) => (save(x), setOpen(false))} />
     </div>
   );
 }
