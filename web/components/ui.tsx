"use client";

import { useState } from "react";
import { gnot, naira, shortAddr, statusLabel } from "@/lib/format";
import { useApp } from "./providers";

export function Money({ u, big = false }: { u: number; big?: boolean }) {
  return (
    <span className="inline-flex flex-col leading-tight">
      <span className={big ? "text-2xl font-semibold tracking-tight text-slate-900" : "font-medium text-slate-900"}>{gnot(u)}</span>
      <span className="text-xs text-slate-500">{naira(u)}</span>
    </span>
  );
}

export function Status({ s }: { s: string }) {
  const v = statusLabel[s] ?? { text: s, cls: "bg-slate-100 text-slate-700 ring-slate-200" };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${v.cls}`}>{v.text}</span>;
}

export function Progress({ have, want }: { have: number; want: number }) {
  const pct = want > 0 ? Math.min(100, (have / want) * 100) : 0;
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Addr({ a, label }: { a: string; label?: string }) {
  const { proof, address } = useApp();
  const [copied, setCopied] = useState(false);
  if (!a) return <span className="text-slate-400">—</span>;
  const you = address === a;
  return (
    <button
      type="button"
      title={a}
      onClick={() => {
        navigator.clipboard?.writeText(a).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        });
      }}
      className="inline-flex items-center gap-1.5 rounded-md font-mono text-[13px] text-slate-700 hover:text-emerald-700"
    >
      {label && <span className="font-sans text-slate-500">{label}</span>}
      {proof ? a : shortAddr(a)}
      {you && <span className="rounded bg-emerald-50 px-1.5 font-sans text-[11px] font-medium text-emerald-700">you</span>}
      {copied && <span className="font-sans text-[11px] text-emerald-700">copied</span>}
    </button>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}>{children}</div>;
}

export function Button({
  children,
  onClick,
  disabled,
  variant = "primary",
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  type?: "button" | "submit";
  className?: string;
}) {
  const v = {
    primary: "bg-emerald-700 text-white hover:bg-emerald-800 disabled:bg-emerald-300",
    secondary: "bg-white text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 disabled:text-slate-400",
    danger: "bg-rose-600 text-white hover:bg-rose-700 disabled:bg-rose-300",
    ghost: "text-slate-700 hover:bg-slate-100",
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed ${v} ${className}`}
    >
      {children}
    </button>
  );
}

export function Proof({ children }: { children: React.ReactNode }) {
  const { proof } = useApp();
  if (!proof) return null;
  return <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-600">{children}</div>;
}

export function Spinner() {
  return <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />;
}
