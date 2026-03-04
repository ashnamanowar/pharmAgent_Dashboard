export type InvoiceLineItem = {
  id: string;
  name: string;
  batchNo?: string;
  expiryDate?: string; // ISO
  quantity: number;
  mrp: number; // per unit
  gstPercent?: number;
};

export type Invoice = {
  id: string;
  vendorName: string;
  invoiceNumber?: string;
  invoiceDate: string; // ISO
  lineItems: InvoiceLineItem[];
  createdAt: string; // ISO
  notes?: string;
};
