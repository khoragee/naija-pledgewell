"use client";

import Link from "next/link";
import { useState } from "react";
import { useLevies } from "@/lib/useLevies";
import { LevyCard } from "@/components/levy-card";

const filters = ["all", "open", "funded", "failed", "complete", "aborted"] as const;

export default function LeviesPage() {
  const { data, error } = useLevies();
  const [f, setF] = useState<(typeof filters)[number]>("all");
  const shown = data?.filter((l) => f === "all" || l.status === f) ?? null;
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Levies</h1>
          <p className="mt-2 text-slate-600">Every levy, read straight from the chain. Open one to pledge, vote or audit its log.</p>
        </div>
        <Link href="/create" className="self-start rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800">
          Start a levy
        </Link>
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            className={`rounded-full px-3 py-1 text-sm capitalize ${f === x ? "bg-slate-900 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"}`}
          >
            {x}
          </button>
        ))}
      </div>
      {error && <p className="mt-6 rounded-lg bg-rose-50 p-4 text-sm text-rose-700">Couldn&apos;t read the chain: {error}</p>}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown === null && !error && [0, 1, 2].map((i) => <div key={i} className="h-44 animate-pulse rounded-2xl bg-slate-100" />)}
        {shown?.map((l) => <LevyCard key={l.id} l={l} />)}
        {shown?.length === 0 && <p className="col-span-full py-12 text-center text-slate-500">Nothing here yet.</p>}
      </div>
    </div>
  );
}
