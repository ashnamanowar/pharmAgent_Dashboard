import type { InventoryAdjustReason, InventoryItem } from "@/types/inventory";
import type { Invoice } from "@/types/invoice";
import type { Transaction, TransactionType } from "@/types/transaction";
import { uid } from "@/lib/utils";

type DbShape = {
  inventory: InventoryItem[];
  invoices: Invoice[];
  transactions: Transaction[];
};

const LS_KEY = "pharmacy_dashboard_db_v1";

function isBrowser() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

function seed(): DbShape {
  const now = new Date().toISOString();
  return {
    inventory: [
      {
        id: uid("med"),
        name: "Dolo 650",
        batchNo: "DL650-A1",
        expiryDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 180).toISOString(),
        mrp: 30,
        gstPercent: 5,
        quantity: 40,
        updatedAt: now,
      },
      {
        id: uid("med"),
        name: "Paracetamol 500",
        batchNo: "PCM500-B2",
        expiryDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 90).toISOString(),
        mrp: 12,
        gstPercent: 5,
        quantity: 120,
        updatedAt: now,
      },
      {
        id: uid("med"),
        name: "Azithromycin 500",
        batchNo: "AZ500-C3",
        expiryDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
        mrp: 85,
        gstPercent: 12,
        quantity: 15,
        updatedAt: now,
      },
    ],
    invoices: [],
    transactions: [],
  };
}

function readDb(): DbShape {
  if (!isBrowser()) return seed();
  const raw = localStorage.getItem(LS_KEY);
  if (!raw) {
    const s = seed();
    localStorage.setItem(LS_KEY, JSON.stringify(s));
    return s;
  }
  try {
    const parsed = JSON.parse(raw) as DbShape;
    if (!parsed?.inventory || !parsed?.transactions || !parsed?.invoices) throw new Error("bad");
    return parsed;
  } catch {
    const s = seed();
    localStorage.setItem(LS_KEY, JSON.stringify(s));
    return s;
  }
}

function writeDb(next: DbShape) {
  if (!isBrowser()) return;
  localStorage.setItem(LS_KEY, JSON.stringify(next));
}

export function resetMockDb() {
  if (!isBrowser()) return;
  localStorage.removeItem(LS_KEY);
}

export function listInventory(): InventoryItem[] {
  return readDb().inventory.slice().sort((a, b) => a.name.localeCompare(b.name));
}

export function upsertInventory(item: Omit<InventoryItem, "updatedAt">): InventoryItem {
  const db = readDb();
  const now = new Date().toISOString();
  const next: InventoryItem = { ...item, updatedAt: now };
  const idx = db.inventory.findIndex((x) => x.id === item.id);
  if (idx >= 0) db.inventory[idx] = next;
  else db.inventory.push(next);
  writeDb(db);
  return next;
}

export function deleteInventory(id: string) {
  const db = readDb();
  db.inventory = db.inventory.filter((x) => x.id !== id);
  writeDb(db);
}

export function adjustInventory(params: {
  name: string;
  quantityDelta: number;
  mrp?: number;
  gstPercent?: number;
  batchNo?: string;
  expiryDate?: string;
  reason: InventoryAdjustReason;
}): { updated: InventoryItem; created: boolean } {
  const db = readDb();
  const now = new Date().toISOString();
  const existing = db.inventory.find(
    (x) =>
      x.name.toLowerCase() === params.name.toLowerCase() &&
      (params.batchNo ? x.batchNo === params.batchNo : true)
  );

  if (existing) {
    const updated: InventoryItem = {
      ...existing,
      quantity: existing.quantity + params.quantityDelta,
      mrp: params.mrp ?? existing.mrp,
      gstPercent: params.gstPercent ?? existing.gstPercent,
      batchNo: params.batchNo ?? existing.batchNo,
      expiryDate: params.expiryDate ?? existing.expiryDate,
      updatedAt: now,
    };
    db.inventory = db.inventory.map((x) => (x.id === existing.id ? updated : x));
    writeDb(db);
    return { updated, created: false };
  }

  const created: InventoryItem = {
    id: uid("med"),
    name: params.name,
    quantity: params.quantityDelta,
    mrp: params.mrp ?? 0,
    gstPercent: params.gstPercent,
    batchNo: params.batchNo,
    expiryDate: params.expiryDate,
    updatedAt: now,
  };
  db.inventory.push(created);
  writeDb(db);
  return { updated: created, created: true };
}

export function listInvoices(): Invoice[] {
  const db = readDb();
  return db.invoices.slice().sort((a, b) => b.invoiceDate.localeCompare(a.invoiceDate));
}

export function createInvoice(input: Omit<Invoice, "id" | "createdAt">): Invoice {
  const db = readDb();
  const inv: Invoice = { ...input, id: uid("inv"), createdAt: new Date().toISOString() };
  db.invoices.push(inv);

  // Stock-in: update inventory quantities based on invoice line items
  for (const li of inv.lineItems) {
    adjustInventory({
      name: li.name,
      quantityDelta: li.quantity,
      mrp: li.mrp,
      gstPercent: li.gstPercent,
      batchNo: li.batchNo,
      expiryDate: li.expiryDate,
      reason: "purchase",
    });
  }

  writeDb(db);
  return inv;
}

export function deleteInvoice(id: string) {
  const db = readDb();
  db.invoices = db.invoices.filter((x) => x.id !== id);
  writeDb(db);
}

export function listTransactions(type?: TransactionType): Transaction[] {
  const db = readDb();
  const rows = type ? db.transactions.filter((t) => t.type === type) : db.transactions;
  return rows.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createSaleTransaction(params: {
  customerName?: string;
  items: Array<{ inventoryId: string; quantity: number }>;
  source?: Transaction["source"];
}): Transaction {
  const db = readDb();
  const now = new Date().toISOString();

  const items = params.items
    .filter((x) => x.quantity > 0)
    .map((x) => {
      const inv = db.inventory.find((i) => i.id === x.inventoryId);
      if (!inv) throw new Error("Medicine not found");
      if (inv.quantity < x.quantity) throw new Error(`Insufficient stock for ${inv.name}`);
      return {
        id: uid("tli"),
        name: inv.name,
        quantity: x.quantity,
        mrp: inv.mrp,
        gstPercent: inv.gstPercent,
        _invId: inv.id,
      };
    });

  // Deduct inventory (atomic enough for local mock)
  for (const it of items) {
    const inv = db.inventory.find((i) => i.id === it._invId);
    if (!inv) continue;
    inv.quantity -= it.quantity;
    inv.updatedAt = now;
  }

  const subtotal = items.reduce((sum, it) => sum + it.mrp * it.quantity, 0);
  const tax = items.reduce((sum, it) => sum + (it.mrp * it.quantity * (it.gstPercent ?? 0)) / 100, 0);
  const total = subtotal + tax;

  const txn: Transaction = {
    id: uid("txn"),
    type: "sale",
    createdAt: now,
    source: params.source ?? "dashboard",
    customerName: params.customerName,
    items: items.map((it) => ({
      id: it.id,
      name: it.name,
      quantity: it.quantity,
      mrp: it.mrp,
      gstPercent: it.gstPercent,
    })),
    subtotal,
    tax,
    total,
  };

  db.transactions.push(txn);
  writeDb(db);
  return txn;
}
