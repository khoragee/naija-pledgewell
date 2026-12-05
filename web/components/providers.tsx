"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { connect, currentAccount, disconnect } from "@/lib/adena";

type Ctx = {
  address: string | null;
  connecting: boolean;
  error: string | null;
  connectWallet: () => Promise<string | null>;
  disconnectWallet: () => void;
  proof: boolean;
  setProof: (v: boolean) => void;
  toast: (t: Toast) => void;
};

export type Toast = { kind: "ok" | "err" | "info"; title: string; body?: string; hash?: string };

const AppCtx = createContext<Ctx | null>(null);

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp outside provider");
  return c;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [proof, setProofState] = useState(false);
  const [toasts, setToasts] = useState<(Toast & { id: number })[]>([]);

  useEffect(() => {
    try {
      setProofState(localStorage.getItem("pw-proof") === "1");
    } catch {}
    // Restore a session only if the user connected here before and didn't
    // disconnect. Adena injects shortly after page load.
    let remembered = false;
    try {
      remembered = localStorage.getItem("pw-wallet") === "1";
    } catch {}
    const t = setTimeout(async () => {
      // Follow account switches inside Adena while connected.
      try {
        window.adena?.On?.("changedAccount", (a) => {
          let on = false;
          try {
            on = localStorage.getItem("pw-wallet") === "1";
          } catch {}
          if (on) setAddress(a || null);
        });
      } catch {}
      if (!remembered) return;
      const acc = await currentAccount();
      if (acc) setAddress(acc.address);
    }, 400);
    return () => clearTimeout(t);
  }, []);

  const setProof = (v: boolean) => {
    setProofState(v);
    try {
      localStorage.setItem("pw-proof", v ? "1" : "0");
    } catch {}
  };

  const connectWallet = useCallback(async () => {
    setConnecting(true);
    setError(null);
    try {
      const a = await connect();
      setAddress(a);
      try {
        localStorage.setItem("pw-wallet", "1");
      } catch {}
      return a;
    } catch (e) {
      setError((e as Error).message);
      return null;
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setAddress(null);
    try {
      localStorage.removeItem("pw-wallet");
    } catch {}
    disconnect();
  }, []);

  const toast = useCallback((t: Toast) => {
    const id = Date.now() + Math.random();
    setToasts((x) => [...x, { ...t, id }]);
    setTimeout(() => setToasts((x) => x.filter((y) => y.id !== id)), t.kind === "err" ? 12000 : 8000);
  }, []);

  return (
    <AppCtx.Provider value={{ address, connecting, error, connectWallet, disconnectWallet, proof, setProof, toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex w-[min(92vw,380px)] flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`rounded-xl border bg-white p-4 shadow-lg ${
              t.kind === "err" ? "border-rose-200" : t.kind === "ok" ? "border-emerald-200" : "border-neutral-200"
            }`}
          >
            <p className={`text-sm font-semibold ${t.kind === "err" ? "text-rose-700" : t.kind === "ok" ? "text-emerald-700" : "text-neutral-900"}`}>
              {t.title}
            </p>
            {t.body && <p className="mt-1 text-sm text-neutral-600">{t.body}</p>}
            {t.hash && <p className="mt-2 break-all font-mono text-[11px] text-neutral-500">tx {t.hash}</p>}
          </div>
        ))}
      </div>
    </AppCtx.Provider>
  );
}
