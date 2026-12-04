"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLevies, useLevy, waitForChange } from "@/lib/useLevies";
import { useApp } from "@/components/providers";
import { callRealm } from "@/lib/adena";
import { termsHash } from "@/lib/terms";
import { Addr, Button, Card, Proof, Spinner } from "@/components/ui";
import { gnot } from "@/lib/format";
import { UGNOT } from "@/lib/config";
import type { LevyDetail } from "@/lib/types";

type Attack = {
  key: string;
  title: string;
  story: string;
  who: string;
  check: string;
  ready: (l: LevyDetail, me: string) => string | null; // null = runnable, else why not
  build: (l: LevyDetail, me: string) => Promise<{ func: string; args: string[]; send?: number }>;
};

const stamp = () => Date.now().toString(36).toUpperCase();
const pledged = (l: LevyDetail, me: string) => l.pledgers.some((p) => p.address === me);
const cur = (l: LevyDetail) => l.milestones[l.next];

function lookalike(addr: string) {
  const mid = addr.slice(7, -4).split("").reverse().join("");
  return addr.slice(0, 7) + mid + addr.slice(-4);
}

const attacks: Attack[] = [
  {
    key: "fake-vendor",
    title: "Invoice from a fake vendor",
    story: "Someone who isn't the approved vendor sends an invoice, hoping it slips through.",
    who: "Any wallet that isn't the vendor",
    check: "UNAPPROVED_PAYEE",
    ready: (l, me) => (l.status !== "funded" ? "Needs a funded levy" : me === l.vendor ? "You are the vendor here" : null),
    build: async (l) => ({ func: "SubmitInvoice", args: [String(l.id), `FAKE-${stamp()}`, String(cur(l)?.cap ?? UGNOT)] }),
  },
  {
    key: "tampered-terms",
    title: "Website shows you different terms",
    story: "A hacked website shows 1/10th of the real invoice and asks you to approve. Your wallet signs what the page showed.",
    who: "A pledger, while an invoice is under vote",
    check: "TERMS_MISMATCH",
    ready: (l, me) => (cur(l)?.status !== "voting" ? "Needs an invoice under vote" : !pledged(l, me) ? "Only pledgers can vote" : null),
    build: async (l) => {
      const m = cur(l);
      const shown = await termsHash(l.id, l.next, m.payee, Math.floor(m.amount / 10), m.ref);
      return { func: "Vote", args: [String(l.id), "true", shown] };
    },
  },
  {
    key: "outsider-vote",
    title: "Outsider votes to pay",
    story: "Someone who never put money in tries to approve the vendor's invoice.",
    who: "A wallet that didn't pledge",
    check: "NOT_A_PLEDGER",
    ready: (l, me) => (cur(l)?.status !== "voting" ? "Needs an invoice under vote" : pledged(l, me) ? "You pledged to this levy" : null),
    build: async (l) => ({ func: "Vote", args: [String(l.id), "true", cur(l).terms] }),
  },
  {
    key: "early-release",
    title: "Pay before residents agree",
    story: "Trigger the payout while most pledgers haven't approved yet.",
    who: "Anyone",
    check: "QUORUM_NOT_MET",
    ready: (l) => (cur(l)?.status !== "voting" ? "Needs an invoice under vote" : cur(l).for * 2 > l.raised ? "This one is already approved" : null),
    build: async (l) => ({ func: "Release", args: [String(l.id)] }),
  },
  {
    key: "lookalike",
    title: "Swap in a lookalike wallet",
    story: "The organiser 'updates' the vendor to an address that starts and ends like the real one (address poisoning).",
    who: "The organiser",
    check: "LOOKALIKE",
    ready: (l, me) => (me !== l.organiser ? "Only the organiser can propose a vendor" : l.pendingVendor ? "A change is already pending" : null),
    build: async (l) => ({ func: "ProposeVendorChange", args: [String(l.id), lookalike(l.vendor)] }),
  },
  {
    key: "over-quote",
    title: "Invoice above the quote",
    story: "The vendor bills more than the stage's share of the quote residents agreed to.",
    who: "The vendor, before invoicing a stage",
    check: "OVER_QUOTE",
    ready: (l, me) => (me !== l.vendor ? "Only the vendor can invoice" : cur(l)?.status !== "awaiting invoice" ? "Needs a stage waiting for an invoice" : null),
    build: async (l) => ({ func: "SubmitInvoice", args: [String(l.id), `BIG-${stamp()}`, String(cur(l).cap + UGNOT)] }),
  },
  {
    key: "duplicate",
    title: "Bill the same invoice twice",
    story: "The vendor reuses an invoice that was already paid.",
    who: "The vendor, after one stage is paid",
    check: "DUPLICATE_INVOICE",
    ready: (l, me) => {
      if (me !== l.vendor) return "Only the vendor can invoice";
      if (!l.milestones.some((m) => m.status === "paid")) return "Needs a paid stage first";
      return cur(l)?.status !== "awaiting invoice" ? "Needs a stage waiting for an invoice" : null;
    },
    build: async (l) => {
      const paid = l.milestones.filter((m) => m.status === "paid").pop()!;
      return { func: "SubmitInvoice", args: [String(l.id), paid.ref, String(Math.min(paid.amount, cur(l).cap))] };
    },
  },
  {
    key: "late-pledge",
    title: "Sneak money in after funding",
    story: "Pledge to a levy that already hit its goal, to grab voting weight.",
    who: "Anyone",
    check: "pool is not open",
    ready: (l) => (l.status !== "funded" ? "Needs a funded levy" : null),
    build: async (l) => ({ func: "Pledge", args: [String(l.id)], send: UGNOT }),
  },
];

type Result = { attack: string; levy: number; outcome: "refused" | "reverted" | "unexpected"; reason: string; hash?: string; at: string };

export default function Playground() {
  const { data: list } = useLevies();
  const { address, connectWallet, toast } = useApp();
  const [levyId, setLevyId] = useState<number | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [running, setRunning] = useState<string | null>(null);

  useEffect(() => {
    if (levyId === null && list && list.length) {
      const funded = list.find((l) => l.status === "funded");
      setLevyId((funded ?? list[0]).id);
    }
  }, [list, levyId]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Attack playground</h1>
      <p className="mt-2 max-w-3xl text-slate-600">
        Try to steal from a live levy. Each button sends a real transaction from your wallet to the Onyx testnet. The contract refuses it and
        writes the attempt to the levy&apos;s public log, where anyone can see it.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium">Target levy</span>
        <select
          className="input w-auto min-w-64"
          value={levyId ?? ""}
          onChange={(e) => setLevyId(Number(e.target.value))}
        >
          {list?.map((l) => (
            <option key={l.id} value={l.id}>#{l.id} · {l.title} ({l.status})</option>
          ))}
        </select>
        {!address && <Button onClick={connectWallet}>Connect Adena</Button>}
        {list?.length === 0 && <span className="text-sm text-slate-500">No levies yet. <Link className="text-emerald-700" href="/create">Create one first.</Link></span>}
      </div>

      {levyId !== null && (
        <Target
          key={levyId}
          id={levyId}
          me={address ?? ""}
          running={running}
          onRun={async (a, l, reload) => {
            if (!address) {
              await connectWallet();
              return;
            }
            setRunning(a.key);
            const before = l.log.length;
            try {
              const call = await a.build(l, address);
              const r = await callRealm(call.func, call.args, call.send ?? 0);
              const after = await waitForChange(reload, before);
              const last = after?.log.slice(before).reverse().find((e) => e.action.startsWith("REFUSED"));
              const res: Result = last
                ? { attack: a.title, levy: l.id, outcome: "refused", reason: last.detail, hash: r.hash, at: new Date().toISOString() }
                : { attack: a.title, levy: l.id, outcome: "unexpected", reason: "No refusal found in the log. Check the levy page.", hash: r.hash, at: new Date().toISOString() };
              setResults((x) => [res, ...x]);
            } catch (e) {
              const msg = (e as Error).message;
              const reverted = /rejected|cancel|denied/i.test(msg) && !/pool is not open/.test(msg);
              setResults((x) => [
                {
                  attack: a.title,
                  levy: l.id,
                  outcome: reverted ? "unexpected" : "reverted",
                  reason: reverted ? `Wallet: ${msg}` : msg,
                  at: new Date().toISOString(),
                },
                ...x,
              ]);
              if (reverted) toast({ kind: "info", title: "Not sent", body: msg });
            } finally {
              setRunning(null);
            }
          }}
        />
      )}

      <Card className="mt-10">
        <p className="font-semibold">Results this session</p>
        {results.length === 0 && <p className="mt-2 text-sm text-slate-500">Run an attack to see the chain&apos;s answer here.</p>}
        <ul className="mt-4 space-y-3">
          {results.map((r, i) => (
            <li key={i} className={`rounded-xl border p-4 text-sm ${r.outcome === "unexpected" ? "border-amber-200 bg-amber-50" : "border-emerald-200 bg-emerald-50/60"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">{r.attack} · levy #{r.levy}</span>
                <span className={`text-xs font-semibold uppercase ${r.outcome === "unexpected" ? "text-amber-700" : "text-emerald-700"}`}>
                  {r.outcome === "refused" ? "Refused and logged on chain" : r.outcome === "reverted" ? "Rejected by the chain, no money moved" : "Check"}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-slate-700">{r.reason}</p>
              {r.hash && <p className="mt-1 break-all font-mono text-[11px] text-slate-500">tx {r.hash}</p>}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Target({
  id, me, running, onRun,
}: {
  id: number; me: string; running: string | null;
  onRun: (a: Attack, l: LevyDetail, reload: () => Promise<LevyDetail | null>) => Promise<void>;
}) {
  const { data: l, reload } = useLevy(id);
  const refused = useMemo(() => l?.log.filter((e) => e.action.startsWith("REFUSED")).length ?? 0, [l]);
  if (!l) return <div className="mt-6 h-40 animate-pulse rounded-2xl bg-slate-100" />;
  const role = me === l.organiser ? "organiser" : me === l.vendor ? "vendor" : pledged(l, me) ? "pledger" : me ? "outsider" : "not connected";
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-600">
        <span>Status: <b>{l.status}</b></span>
        <span>Raised {gnot(l.raised)} of {gnot(l.quote)}</span>
        <Addr a={l.vendor} label="Vendor" />
        <span>You are: <b>{role}</b></span>
        <span>Blocked so far: <b>{refused}</b></span>
        <Link className="font-medium text-emerald-700" href={`/levies/${l.id}`}>Open levy log →</Link>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {attacks.map((a) => {
          const why = me ? a.ready(l, me) : "Connect your wallet";
          return (
            <Card key={a.key} className="flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold">{a.title}</p>
                <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600">{a.check}</span>
              </div>
              <p className="mt-2 flex-1 text-sm text-slate-600">{a.story}</p>
              <p className="mt-3 text-xs text-slate-500">Who can try: {a.who}</p>
              <div className="mt-4 flex items-center gap-3">
                <Button variant="danger" disabled={!!why || !!running} onClick={() => onRun(a, l, reload)}>
                  {running === a.key ? <><Spinner /> Attacking…</> : "Run attack"}
                </Button>
                {why && <span className="text-xs text-slate-500">{why}</span>}
              </div>
            </Card>
          );
        })}
      </div>
      <div className="mt-4">
        <Proof>Each attack is a normal MsgCall to the realm. Policy refusals return without reverting so the attempt is stored in the levy log and emitted as a Refused event.</Proof>
      </div>
    </>
  );
}
