export type InventoryItem = {
  id: string;
  name: string;
  batchNo?: string;
  expiryDate?: string; // ISO
  mrp: number; // per unit
  gstPercent?: number;
  quantity: number;
  updatedAt: string; // ISO
};

export type InventoryAdjustReason = "purchase" | "sale" | "manual";
