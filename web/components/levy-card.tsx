"use client";

import Link from "next/link";
import type { LevySummary } from "@/lib/types";
import { gnot, naira, timeLeft } from "@/lib/format";
import { Progress, Status } from "./ui";
import { CategoryIcon, categoryOf, categoryStyle } from "@/lib/categories";

export function LevyCard({ l }: { l: LevySummary }) {
  const pct = l.quote > 0 ? Math.round((l.raised / l.quote) * 100) : 0;
  const cat = categoryOf(l.title);
  return (
    <Link
      href={`/levies/${l.id}`}
      className="group flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${categoryStyle[cat.key]}`}>
            <CategoryIcon k={cat.key} className="h-3 w-3" /> {cat.label}
          </span>
          <h3 className="mt-2 font-semibold leading-snug text-neutral-900 group-hover:text-emerald-800">{l.title}</h3>
        </div>
        <Status s={l.status} />
      </div>
      <div>
        <div className="mb-2 flex items-baseline justify-between text-sm">
          <span className="font-semibold text-neutral-900">{gnot(l.raised)}</span>
          <span className="text-neutral-500">of {gnot(l.quote)} · {pct}%</span>
        </div>
        <Progress have={l.raised} want={l.quote} />
        <p className="mt-1 text-xs text-neutral-500">{naira(l.quote)} goal</p>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
        <span>{l.pledgers} pledger{l.pledgers === 1 ? "" : "s"}</span>
        <span>Bonus {gnot(l.bonus)}</span>
        {l.status === "open" && <span>{timeLeft(l.deadline)}</span>}
        {l.status === "funded" && <span>Stage {Math.min(l.next + 1, l.milestoneCount)} of {l.milestoneCount}</span>}
        <span>{l.logLength} log entries</span>
      </div>
    </Link>
  );
}
