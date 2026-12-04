"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { shortAddr } from "@/lib/format";
import { useApp } from "./providers";

const nav = [
  { href: "/levies", label: "Levies" },
  { href: "/create", label: "Start a levy" },
  { href: "/playground", label: "Attack playground" },
  { href: "/how", label: "How it works" },
];

export function Header() {
  const { address, connectWallet, connecting, error, proof, setProof } = useApp();
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-700 text-sm font-bold text-white">P</span>
          <span className="font-semibold tracking-tight text-slate-900">
            Naija <span className="text-emerald-700">Pledgewell</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-md px-3 py-1.5 text-sm ${path.startsWith(n.href) ? "bg-slate-100 font-medium text-slate-900" : "text-slate-600 hover:text-slate-900"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600" title="Reveal hashes, full addresses and on-chain links">
            <span className="hidden sm:inline">Show proof</span>
            <button
              type="button"
              role="switch"
              aria-checked={proof}
              onClick={() => setProof(!proof)}
              className={`relative h-5 w-9 rounded-full transition ${proof ? "bg-emerald-600" : "bg-slate-300"}`}
            >
              <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition ${proof ? "left-[18px]" : "left-0.5"}`} />
            </button>
          </label>
          {address ? (
            <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-700">{shortAddr(address)}</span>
          ) : (
            <button
              onClick={connectWallet}
              disabled={connecting}
              className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
            >
              {connecting ? "Connecting…" : "Connect Adena"}
            </button>
          )}
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 md:hidden">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-md px-3 py-1 text-sm text-slate-600">
            {n.label}
          </Link>
        ))}
      </nav>
      {error && <div className="bg-rose-50 px-5 py-2 text-center text-sm text-rose-700">{error}</div>}
    </header>
  );
}
