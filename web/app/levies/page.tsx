"use client";

import { PageHeader, ShimmerButton } from "@/components/magic";
import { useState } from "react";
import { useLevies } from "@/lib/useLevies";
import { LevyCard } from "@/components/levy-card";

const filters = ["all", "open", "funded", "failed", "complete", "aborted"] as const;

export default function LeviesPage() {
  const { data, error } = useLevies();
  const [f, setF] = useState<(typeof filters)[number]>("all");
  const shown = data?.filter((l) => f === "all" || l.status === f) ?? null;
  return (
    <>
    <PageHeader eyebrow="On chain" title="Levies" lead="Every levy, read straight from the realm. Open one to pledge, vote or audit its log.">
      <ShimmerButton href="/create">Start a levy →</ShimmerButton>
    </PageHeader>
    <div className="container-page py-10">
      <div className="flex flex-wrap gap-2">
        {filters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            className={`rounded-full px-3 py-1 text-sm capitalize ${f === x ? "bg-neutral-900 text-white" : "bg-white text-neutral-600 ring-1 ring-neutral-200 hover:bg-neutral-50"}`}
          >
            {x}
          </button>
        ))}
      </div>
      {error && <p className="mt-6 rounded-lg bg-rose-50 p-4 text-sm text-rose-700">Couldn&apos;t read the chain: {error}</p>}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown === null && !error && [0, 1, 2].map((i) => <div key={i} className="h-44 animate-pulse rounded-2xl bg-neutral-100" />)}
        {shown?.map((l) => <LevyCard key={l.id} l={l} />)}
        {shown?.length === 0 && <p className="col-span-full py-12 text-center text-neutral-500">Nothing here yet.</p>}
      </div>
    </div>
    </>
  );
}
