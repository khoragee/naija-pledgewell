"use client";

import Link from "next/link";
import { checks, steps } from "@/lib/content";
import { useLevies } from "@/lib/useLevies";
import { LevyCard } from "@/components/levy-card";
import { REALM_PATH, REALM_URL } from "@/lib/config";
import { Proof } from "@/components/ui";

export default function Home() {
  const { data } = useLevies();
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200">
              Live on Gno.land Onyx testnet
            </p>
            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
              Community levies that <span className="text-emerald-700">can&apos;t vanish.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              Your estate collects money for a transformer. Months later there&apos;s no transformer, no receipts, and nobody can say where the
              money went. Pledgewell keeps the money in a public smart contract that no one controls, and pays the vendor only when
              residents approve.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/levies" className="rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
                See live levies
              </Link>
              <Link href="/create" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-300 hover:bg-slate-50">
                Start a levy
              </Link>
              <Link href="/playground" className="rounded-lg px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                Try to steal from one →
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-900">Your money only has three ways out</p>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-600 text-xs font-bold text-white">1</span>
                <span className="text-slate-600"><b className="text-slate-900">To the approved vendor</b>, one stage at a time, after the majority of pledgers approve the exact invoice.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber-500 text-xs font-bold text-white">2</span>
                <span className="text-slate-600"><b className="text-slate-900">Back to you, plus a bonus</b>, if the levy misses its goal by the deadline.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rose-500 text-xs font-bold text-white">3</span>
                <span className="text-slate-600"><b className="text-slate-900">Back to you, pro rata</b>, if the majority votes to stop the project.</span>
              </li>
            </ul>
            <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500">
              No treasurer. No admin key. Not even the organiser or the app&apos;s builder can move it.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">How a levy works</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="text-sm font-semibold text-emerald-700">Step {s.n}</span>
              <h3 className="mt-2 font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">7 checks before any money moves</h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                The contract enforces these itself. When someone tries to break a rule, the attempt is refused and recorded in public, forever.
              </p>
            </div>
            <Link href="/playground" className="text-sm font-semibold text-emerald-700 hover:underline">Test them live →</Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {checks.map((c, i) => (
              <div key={c.code} className="rounded-xl border border-slate-200 p-5">
                <span className="font-mono text-xs text-slate-400">0{i + 1}</span>
                <h3 className="mt-1 font-semibold text-slate-900">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.body}</p>
              </div>
            ))}
            <div className="rounded-xl bg-slate-900 p-5 text-white">
              <span className="font-mono text-xs text-slate-400">+</span>
              <h3 className="mt-1 font-semibold">A log nobody can edit</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Every action, including every refused one, is chained to the one before it. Your browser re-checks the chain.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Live levies</h2>
          <Link href="/levies" className="text-sm font-semibold text-emerald-700 hover:underline">All levies →</Link>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data === null && [0, 1, 2].map((i) => <div key={i} className="h-44 animate-pulse rounded-2xl bg-slate-100" />)}
          {data?.slice(0, 3).map((l) => <LevyCard key={l.id} l={l} />)}
          {data?.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
              No levies yet. <Link className="font-semibold text-emerald-700" href="/create">Start the first one</Link>.
            </div>
          )}
        </div>
        <div className="mt-6">
          <Proof>
            realm: <a className="underline" href={REALM_URL} target="_blank" rel="noreferrer">{REALM_PATH}</a>
          </Proof>
        </div>
      </section>
    </>
  );
}
