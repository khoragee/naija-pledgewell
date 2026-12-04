"use client";

import { useCallback, useEffect, useState } from "react";
import type { LevyDetail, LevySummary } from "./types";

export function useLevies() {
  const [data, setData] = useState<LevySummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/levies", { cache: "no-store" });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Could not reach the chain");
      setData(j);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  return { data, error, reload: load };
}

export function useLevy(id: string | number) {
  const [data, setData] = useState<LevyDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/levies/${id}`, { cache: "no-store" });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Could not reach the chain");
      setData(j);
      setError(null);
      return j as LevyDetail;
    } catch (e) {
      setError((e as Error).message);
      return null;
    }
  }, [id]);
  useEffect(() => {
    load();
  }, [load]);
  return { data, error, reload: load };
}

// Re-reads until the chain shows a change (new log entry), up to ~20s.
export async function waitForChange(reload: () => Promise<LevyDetail | null>, prevLogLength: number) {
  for (let i = 0; i < 10; i++) {
    await new Promise((r) => setTimeout(r, 2000));
    const d = await reload();
    if (d && d.log.length > prevLogLength) return d;
  }
  return null;
}
