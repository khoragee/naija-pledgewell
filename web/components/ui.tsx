"use client";

import { useState } from "react";
import { gnot, naira, shortAddr, statusLabel } from "@/lib/format";
import { useApp } from "./providers";

export function Money({ u, big = false }: { u: number; big?: boolean }) {
  return (
    <span className="inline-flex flex-col leading-tight">
      <span className={big ? "text-2xl font-semibold tracking-tight text-neutral-900" : "font-medium text-neutral-900"}>{gnot(u)}</span>
      <span className="text-xs text-neutral-500">{naira(u)}</span>
    </span>
  );
}

export function Status({ s }: { s: string }) {
  const v = statusLabel[s] ?? { text: s, cls: "bg-neutral-100 text-neutral-700 ring-neutral-200" };
  return <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${v.cls}`}>{v.text}</span>;
}

export function Progress({ have, want }: { have: number; want: number }) {
  const pct = want > 0 ? Math.min(100, (have / want) * 100) : 0;
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
      <div className="h-full rounded-full bg-gradient-to-r from-brand-700 to-brand-500 transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Addr({ a, label }: { a: string; label?: string }) {
  const { proof, address } = useApp();
  const [copied, setCopied] = useState(false);
  if (!a) return <span className="text-neutral-400">—</span>;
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
      className="inline-flex min-w-0 items-center gap-1.5 rounded-md text-left font-mono text-[13px] text-neutral-700 hover:text-emerald-700"
    >
      {label && <span className="font-sans text-neutral-500">{label}</span>}
      <span className={proof ? "break-all" : ""}>{proof ? a : shortAddr(a)}</span>
      {you && <span className="rounded bg-emerald-50 px-1.5 font-sans text-[11px] font-medium text-emerald-700">you</span>}
      {copied && <span className="font-sans text-[11px] text-emerald-700">copied</span>}
    </button>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] ${className}`}>{children}</div>;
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
    primary: "bg-neutral-950 text-white shadow-sm hover:bg-neutral-800 disabled:bg-neutral-300",
    secondary: "bg-white text-neutral-900 ring-1 ring-inset ring-neutral-200 shadow-xs hover:bg-neutral-50 disabled:text-neutral-400",
    danger: "bg-rose-600 text-white hover:bg-rose-700 disabled:bg-rose-300",
    ghost: "text-neutral-700 hover:bg-neutral-100",
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed ${v} ${className}`}
    >
      {children}
    </button>
  );
}

export function Proof({ children }: { children: React.ReactNode }) {
  const { proof } = useApp();
  if (!proof) return null;
  return <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-3 font-mono text-xs text-neutral-600">{children}</div>;
}

export function Spinner() {
  return <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />;
}
