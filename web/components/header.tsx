"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { shortAddr } from "@/lib/format";
import { GNOWEB, NETWORK_NAME } from "@/lib/config";
import { useApp } from "./providers";
import { cn } from "./magic";

const nav = [
  { href: "/levies", label: "Levies" },
  { href: "/create", label: "Start a levy" },
  { href: "/playground", label: "Attack playground" },
  { href: "/how", label: "How it works" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-lg bg-neutral-950 text-white">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18M5 8l7-5 7 5M6 21h12" />
        </svg>
        <span className="absolute bottom-0 left-0 h-1 w-full bg-brand-500" />
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-neutral-950">
        Naija <span className="text-brand-700">Pledgewell</span>
      </span>
    </Link>
  );
}

export function Header() {
  const { address, connectWallet, disconnectWallet, connecting, error, proof, setProof } = useApp();
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={cn("sticky top-0 z-40 transition", scrolled ? "border-b border-neutral-200/80 bg-white/80 backdrop-blur-xl" : "bg-white/0")}>
      <div className="container-page flex h-16 items-center gap-8">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm transition",
                path.startsWith(n.href) ? "bg-neutral-100 font-medium text-neutral-950" : "text-neutral-600 hover:text-neutral-950",
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={proof}
            onClick={() => setProof(!proof)}
            title="Reveal hashes, full addresses and on-chain links"
            className="hidden items-center gap-2 rounded-full px-2 py-1 text-xs font-medium text-neutral-600 hover:bg-neutral-100 sm:flex"
          >
            Show proof
            <span className={cn("relative h-4 w-7 rounded-full transition", proof ? "bg-brand-600" : "bg-neutral-300")}>
              <span className={cn("absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all", proof ? "left-3.5" : "left-0.5")} />
            </span>
          </button>
          {address ? (
            <WalletMenu address={address} onDisconnect={disconnectWallet} />
          ) : (
            <button
              onClick={connectWallet}
              disabled={connecting}
              className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800 disabled:opacity-60"
            >
              {connecting ? "Connecting…" : "Connect wallet"}
            </button>
          )}
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-4 pb-2 md:hidden">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={cn("whitespace-nowrap rounded-full px-3 py-1 text-sm", path.startsWith(n.href) ? "bg-neutral-100 text-neutral-950" : "text-neutral-600")}
          >
            {n.label}
          </Link>
        ))}
      </nav>
      {error && <div className="bg-rose-50 px-5 py-2 text-center text-sm text-rose-700">{error}</div>}
    </header>
  );
}

function WalletMenu({ address, onDisconnect }: { address: string; onDisconnect: () => void }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white py-1.5 pl-2 pr-3 text-sm shadow-xs transition hover:bg-neutral-50"
        aria-expanded={open}
      >
        <span className="h-5 w-5 rounded-full bg-gradient-to-br from-brand-500 to-emerald-200" />
        <span className="font-mono text-[13px] text-neutral-800">{shortAddr(address)}</span>
        <svg className={cn("h-3.5 w-3.5 text-neutral-500 transition", open && "rotate-180")} viewBox="0 0 20 20" fill="currentColor">
          <path d="M5.2 7.2a.75.75 0 011.06 0L10 10.94l3.74-3.74a.75.75 0 111.06 1.06l-4.27 4.27a.75.75 0 01-1.06 0L5.2 8.26a.75.75 0 010-1.06z" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">
          <div className="rounded-xl bg-neutral-50 p-3">
            <p className="text-xs font-medium text-neutral-500">Connected with Adena · {NETWORK_NAME}</p>
            <p className="mt-1 break-all font-mono text-xs text-neutral-800">{address}</p>
          </div>
          <button
            className="mt-1 w-full rounded-lg px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100"
            onClick={() => {
              navigator.clipboard?.writeText(address);
              setCopied(true);
              setTimeout(() => setCopied(false), 1200);
            }}
          >
            {copied ? "Copied ✓" : "Copy address"}
          </button>
          <a
            className="block w-full rounded-lg px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100"
            href={`${GNOWEB}/u/${address}`}
            target="_blank"
            rel="noreferrer"
          >
            View on gnoweb ↗
          </a>
          <button
            className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-rose-600 hover:bg-rose-50"
            onClick={() => {
              setOpen(false);
              onDisconnect();
            }}
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
}
