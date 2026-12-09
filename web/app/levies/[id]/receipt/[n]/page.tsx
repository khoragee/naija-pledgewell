"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useLevy } from "@/lib/useLevies";
import { Addr, Card } from "@/components/ui";
import { describeAction, when } from "@/lib/format";
import { sha256Hex } from "@/lib/terms";
import { GNOWEB, OWNER, REALM_PATH } from "@/lib/config";
import type { Receipt } from "@/lib/receipts";

const RAW_TX = "https://rpc.onyx.testnets.gno.land/tx?hash=0x";
const SOURCE = `${GNOWEB}/r/${OWNER}/levy/v1$source&file=levy.gno`;

export default function ReceiptPage({ params }: { params: Promise<{ id: string; n: string }> }) {
  const { id, n } = use(params);
  const { data: l, error } = useLevy(id);
  const [receipts, setReceipts] = useState<Receipt[] | null | undefined>(undefined);
  const [check, setCheck] = useState<null | { prev: string; body: string; ok: boolean }>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`/api/levies/${id}/receipts`, { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setReceipts(j.receipts ?? null))
      .catch(() => setReceipts(null));
  }, [id]);

  const idx = Number(n) - 1;
  const e = l?.log[idx];

  // Re-hash this entry in the browser against the one before it.
  useEffect(() => {
    if (!l || !e) return;
    const prev = idx > 0 ? l.log[idx - 1].hash : "";
    const body = `${e.n}|${e.time}|${e.actor}|${e.action}|${e.detail}`;
    sha256Hex(prev + "\n" + body).then((h) => setCheck({ prev, body, ok: h === e.hash }));
  }, [l, e, idx]);

  if (error) return <Shell id={id}><p className="text-neutral-600">{error}</p></Shell>;
  if (!l) return <Shell id={id}><div className="h-64 animate-pulse rounded-2xl bg-neutral-100" /></Shell>;
  if (!e) return <Shell id={id}><p className="text-neutral-600">No entry #{n} in this levy&apos;s log.</p></Shell>;

  const bad = e.action.startsWith("REFUSED");
  const r = receipts?.find((x) => x.n === e.n);

  return (
    <Shell id={id}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-neutral-500">
          Receipt #{e.n} of {l.log.length} · <Link href={`/levies/${id}`} className="hover:text-neutral-900">{l.title}</Link>
        </p>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(window.location.href).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); })}
          className="rounded-lg border border-neutral-200 px-3 py-1.5 text-sm font-medium hover:bg-neutral-50"
        >
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>

      <Card className={`mt-4 ${bad ? "border-rose-200" : ""}`}>
        <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${bad ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
          {bad ? "⛔ Refused by the realm" : "✓ Recorded by the realm"}
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tighter md:text-4xl">{describeAction(e.action)}</h1>
        <p className={`mt-3 text-lg ${bad ? "text-rose-800" : "text-neutral-700"}`}>{e.detail}</p>
        {bad && <p className="mt-2 text-sm text-neutral-500">No money moved. The attempt itself is kept here forever.</p>}
        <dl className="mt-6 grid gap-4 border-t border-neutral-100 pt-5 text-sm sm:grid-cols-2">
          <Row k="Who"><Addr a={e.actor} /></Row>
          <Row k="When">{when(e.time)} <span className="text-neutral-400">({e.time})</span></Row>
          <Row k="Action code"><span className="font-mono">{e.action}</span></Row>
          <Row k="Levy">#{id} · {l.title}</Row>
        </dl>
      </Card>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <Card>
          <p className="font-semibold">1 · The transaction that wrote it</p>
          {receipts === undefined && <p className="mt-2 text-sm text-neutral-500">Looking it up on the Onyx indexer…</p>}
          {receipts !== undefined && !r && (
            <p className="mt-2 text-sm text-neutral-500">The indexer hasn&apos;t caught up with this entry yet. Try again in a minute.</p>
          )}
          {r && (
            <dl className="mt-3 space-y-3 text-sm">
              <Row k="Function called"><span className="font-mono">{r.func}({r.args.map((a) => (a.length > 24 ? a.slice(0, 12) + "…" + a.slice(-6) : a)).join(", ")})</span></Row>
              {r.send && <Row k="Sent with it"><span className="font-mono">{r.send}</span></Row>}
              <Row k="Block">{r.height.toLocaleString()}</Row>
              <Row k="Tx hash"><span className="break-all font-mono text-xs">{r.tx}</span></Row>
              {r.shared.length > 0 && <Row k="Same transaction also wrote">{r.shared.map((x) => <Link key={x} className="mr-2 text-emerald-700 underline" href={`/levies/${id}/receipt/${x}`}>#{x}</Link>)}</Row>}
              <a href={`${RAW_TX}${r.tx}`} target="_blank" rel="noreferrer" className="inline-block font-medium text-emerald-700 underline underline-offset-2">
                Open the raw transaction from the Onyx node ↗
              </a>
            </dl>
          )}
        </Card>

        <Card>
          <p className="font-semibold">2 · Its place in the hash chain</p>
          <p className="mt-1 text-sm text-neutral-600">Each entry is sealed with the hash of the one before it. Change any entry and every later hash breaks.</p>
          {check && (
            <>
              <p className={`mt-3 rounded-lg p-3 text-sm ${check.ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
                {check.ok ? "✓ Re-hashed in your browser just now: it matches the chain." : "✗ Does not match the chain."}
              </p>
              <dl className="mt-3 space-y-2 text-xs">
                <Row k="Previous hash"><span className="break-all font-mono">{check.prev || "(first entry)"}</span></Row>
                <Row k="Entry"><span className="break-all font-mono">{check.body}</span></Row>
                <Row k="sha256(previous + entry)"><span className="break-all font-mono">{e.hash}</span></Row>
              </dl>
            </>
          )}
        </Card>
      </div>

      <Card className="mt-5">
        <p className="font-semibold">3 · The rules it ran under</p>
        <p className="mt-1 text-sm text-neutral-600">
          On Gno.land the contract&apos;s source is stored on chain and readable by anyone. This decision was made by that code, not by a person.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a href={SOURCE} target="_blank" rel="noreferrer" className="font-medium text-emerald-700 underline underline-offset-2">Read the realm source on chain ↗</a>
          <a href={`${GNOWEB}/r/${OWNER}/levy/v1:${id}`} target="_blank" rel="noreferrer" className="font-medium text-emerald-700 underline underline-offset-2">This levy as the chain renders it ↗</a>
          <span className="font-mono text-xs text-neutral-500">{REALM_PATH}</span>
        </div>
      </Card>

      <div className="mt-6 flex justify-between text-sm">
        {e.n > 1 ? <Link href={`/levies/${id}/receipt/${e.n - 1}`} className="text-neutral-600 hover:text-neutral-900">← Receipt #{e.n - 1}</Link> : <span />}
        {e.n < l.log.length ? <Link href={`/levies/${id}/receipt/${e.n + 1}`} className="text-neutral-600 hover:text-neutral-900">Receipt #{e.n + 1} →</Link> : <span />}
      </div>
    </Shell>
  );
}

function Shell({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="container-page max-w-4xl py-10">
      <Link href={`/levies/${id}`} className="text-sm text-neutral-500 hover:text-neutral-900">← Back to levy #{id}</Link>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-neutral-500">{k}</dt>
      <dd className="mt-0.5 text-neutral-900">{children}</dd>
    </div>
  );
}
