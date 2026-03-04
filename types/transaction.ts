export type TransactionLineItem = {
  id: string;
  name: string;
  quantity: number;
  mrp: number; // per unit
  gstPercent?: number;
};

export type TransactionType = "sale" | "purchase" | "adjustment";

export type Transaction = {
  id: string;
  type: TransactionType;
  createdAt: string; // ISO
  source?: "dashboard" | "whatsapp";
  customerName?: string;
  items: TransactionLineItem[];
  subtotal: number;
  tax: number;
  total: number;
  notes?: string;
};
