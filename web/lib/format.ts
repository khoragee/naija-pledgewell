import { NGN_PER_GNOT, UGNOT } from "./config";

export function gnot(ugnot: number) {
  const v = ugnot / UGNOT;
  return `${v.toLocaleString("en-NG", { maximumFractionDigits: 6 })} GNOT`;
}

export function naira(ugnot: number) {
  const v = (ugnot / UGNOT) * NGN_PER_GNOT;
  return `≈ ₦${Math.round(v).toLocaleString("en-NG")}`;
}

export function shortAddr(a: string) {
  if (!a) return "";
  return a.length > 16 ? `${a.slice(0, 8)}…${a.slice(-4)}` : a;
}

export function toUgnot(gnotStr: string) {
  const n = Number(gnotStr);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.round(n * UGNOT);
}

export function timeLeft(iso: string) {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return "ended";
  const h = Math.floor(ms / 3_600_000);
  const d = Math.floor(h / 24);
  if (d > 0) return `${d}d ${h % 24}h left`;
  const m = Math.floor((ms % 3_600_000) / 60_000);
  return `${h}h ${m}m left`;
}

export function when(iso: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" });
}

export const statusLabel: Record<string, { text: string; cls: string }> = {
  open: { text: "Collecting pledges", cls: "bg-sky-50 text-sky-700 ring-sky-200" },
  funded: { text: "Funded · paying vendor", cls: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  failed: { text: "Missed goal · refunds open", cls: "bg-amber-50 text-amber-700 ring-amber-200" },
  aborted: { text: "Stopped by pledgers", cls: "bg-rose-50 text-rose-700 ring-rose-200" },
  complete: { text: "Completed", cls: "bg-neutral-100 text-neutral-700 ring-neutral-200" },
};

// Plain-English labels for the realm's log actions.
export const actionLabel: Record<string, string> = {
  CREATED: "Levy created",
  PLEDGED: "Pledged",
  UNPLEDGED: "Withdrew pledge",
  FUNDED: "Goal reached",
  REFUNDED: "Refund claimed",
  BONUS_RECLAIMED: "Organiser bonus settled",
  INVOICED: "Vendor invoiced",
  APPROVED: "Approved invoice",
  REJECTED: "Rejected invoice",
  INVOICE_REJECTED: "Invoice rejected by majority",
  PAID: "Vendor paid",
  VENDOR_CHANGE_PROPOSED: "Vendor change proposed",
  VETOED: "Vetoed vendor change",
  VENDOR_CHANGE_CANCELLED: "Vendor change cancelled",
  VENDOR_CHANGED: "Vendor changed",
  ABORT_VOTE: "Voted to stop",
  ABORTED: "Project stopped",
  ABORT_REFUNDED: "Unspent money returned",
};

export function describeAction(a: string) {
  if (a.startsWith("REFUSED_")) return `Blocked: ${a.slice(8).toLowerCase().replace("_", " ")}`;
  return actionLabel[a] ?? a;
}
