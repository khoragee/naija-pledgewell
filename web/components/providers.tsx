"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { connect, currentAccount } from "@/lib/adena";

type Ctx = {
  address: string | null;
  connecting: boolean;
  error: string | null;
  connectWallet: () => Promise<string | null>;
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
    // Adena injects shortly after load.
    const t = setTimeout(async () => {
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
      return a;
    } catch (e) {
      setError((e as Error).message);
      return null;
    } finally {
      setConnecting(false);
    }
  }, []);

  const toast = useCallback((t: Toast) => {
    const id = Date.now() + Math.random();
    setToasts((x) => [...x, { ...t, id }]);
    setTimeout(() => setToasts((x) => x.filter((y) => y.id !== id)), t.kind === "err" ? 12000 : 8000);
  }, []);

  return (
    <AppCtx.Provider value={{ address, connecting, error, connectWallet, proof, setProof, toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex w-[min(92vw,380px)] flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`rounded-xl border bg-white p-4 shadow-lg ${
              t.kind === "err" ? "border-rose-200" : t.kind === "ok" ? "border-emerald-200" : "border-slate-200"
            }`}
          >
            <p className={`text-sm font-semibold ${t.kind === "err" ? "text-rose-700" : t.kind === "ok" ? "text-emerald-700" : "text-slate-900"}`}>
              {t.title}
            </p>
            {t.body && <p className="mt-1 text-sm text-slate-600">{t.body}</p>}
            {t.hash && <p className="mt-2 break-all font-mono text-[11px] text-slate-500">tx {t.hash}</p>}
          </div>
        ))}
      </div>
    </AppCtx.Provider>
  );
}
