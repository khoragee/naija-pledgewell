"use client";

import { useState } from "react";
import { callRealm } from "./adena";
import { useApp } from "@/components/providers";

// Sends a realm call through Adena and reports the result. A refusal by a
// safety check is a successful transaction that writes a REFUSED entry, so
// callers re-read the log to show what the chain decided.
export function useTx() {
  const { toast, connectWallet, address } = useApp();
  const [busy, setBusy] = useState<string | null>(null);

  async function run(label: string, func: string, args: string[], sendUgnot = 0) {
    if (!address) {
      const a = await connectWallet();
      if (!a) return null;
    }
    setBusy(label);
    try {
      const r = await callRealm(func, args, sendUgnot);
      toast({ kind: "info", title: `${label}: sent`, body: "Waiting for the chain to record it…", hash: r.hash });
      return r;
    } catch (e) {
      toast({ kind: "err", title: `${label}: not done`, body: (e as Error).message });
      return null;
    } finally {
      setBusy(null);
    }
  }

  return { run, busy };
}
