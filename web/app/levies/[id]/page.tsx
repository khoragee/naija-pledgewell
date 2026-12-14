"use client";

import Link from "next/link";
import { ChainError, isAwaitingApproval } from "@/components/chain-error";
import { use, useEffect, useState } from "react";
import { useLevy, waitForChange } from "@/lib/useLevies";
import { useTx } from "@/lib/useTx";
import { useApp } from "@/components/providers";
import { Addr, Button, Card, Money, Progress, Proof, Spinner, Status } from "@/components/ui";
import { describeAction, gnot, naira, timeLeft, toUgnot, when } from "@/lib/format";
import { termsHash, verifyLog } from "@/lib/terms";
import { GNOWEB, IS_MAINNET, NETWORK_NAME, OWNER, REALM_PATH, UGNOT } from "@/lib/config";
import type { LevyDetail } from "@/lib/types";

export default function LevyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: l, error, reload } = useLevy(id);
  const { address } = useApp();
  const { run, busy } = useTx();

  async function act(label: string, func: string, args: string[], send = 0) {
    const before = l?.log.length ?? 0;
    const r = await run(label, func, args, send);
    if (r) await waitForChange(reload, before);
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        {isAwaitingApproval(error) ? (
          <div className="text-left"><ChainError error={error} /></div>
        ) : (
          <>
            <h1 className="text-2xl font-semibold">{error === "Levy not found" ? "Levy not found" : "Couldn't read the chain"}</h1>
            <p className="mt-2 text-neutral-600">{error}</p>
          </>
        )}
        <Link href="/levies" className="mt-6 inline-block font-semibold text-emerald-700">← All levies</Link>
      </div>
    );
  }
  if (!l) return <div className="mx-auto max-w-6xl px-5 py-12"><div className="h-64 animate-pulse rounded-2xl bg-neutral-100" /></div>;

  const me = address ?? "";
  const myPledge = l.pledgers.find((p) => p.address === me);
  const role = me === l.organiser ? "organiser" : me === l.vendor ? "vendor" : myPledge ? "pledger" : me ? "visitor" : "guest";

  return (
    <div className="container-page py-10">
      <Link href="/levies" className="text-sm text-neutral-500 hover:text-neutral-900">← All levies</Link>
      <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold tracking-tighter md:text-4xl">{l.title}</h1>
            <Status s={l.status} />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <Addr a={l.organiser} label="Organiser" />
            <Addr a={l.vendor} label="Vendor" />
            {me && <span className="text-neutral-500">You are: <b className="text-neutral-800">{role}</b></span>}
          </div>
        </div>
        <a href={`${GNOWEB}/r/${OWNER}/levy/v1:${l.id}`} target="_blank" rel="noreferrer" className="text-sm font-medium text-neutral-600 hover:text-emerald-700">
          View raw on gnoweb ↗
        </a>
      </div>

      {l.pendingVendor && (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <b>Vendor change pending.</b> The organiser wants to pay <Addr a={l.pendingVendor} /> instead. All payouts are frozen until{" "}
          {when(l.vendorChangeEnds)}. Pledgers can veto it below.
        </div>
      )}
      {l.aborted && (
        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
          <b>Stopped by pledgers.</b> {gnot(l.quote - l.paid)} that was never paid out is returned to pledgers in proportion to what they gave.
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-neutral-500">Raised</p>
                <Money u={l.raised} big />
              </div>
              <div className="text-right text-sm text-neutral-500">
                <p>Goal {gnot(l.quote)}</p>
                <p>{naira(l.quote)}</p>
              </div>
            </div>
            <div className="mt-4"><Progress have={l.raised} want={l.quote} /></div>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
              <Stat k="Pledgers" v={String(l.pledgers.length)} />
              <Stat k="Organiser bonus" v={gnot(l.bonus)} />
              <Stat k="Paid to vendor" v={gnot(l.paid)} />
              <Stat k={l.status === "open" ? "Deadline" : "Deadline was"} v={l.status === "open" ? timeLeft(l.deadline) : when(l.deadline)} />
            </dl>
          </Card>

          <Milestones l={l} />
          <Log l={l} />
        </div>

        <aside className="space-y-6">
          <Actions l={l} me={me} role={role} myPledge={myPledge?.amount ?? 0} refunded={!!myPledge?.refunded} act={act} busy={busy} />
          <Card>
            <p className="text-sm font-semibold text-neutral-900">Pledgers ({l.pledgers.length})</p>
            <ul className="mt-3 divide-y divide-neutral-100 text-sm">
              {l.pledgers.length === 0 && <li className="py-2 text-neutral-500">No pledges yet.</li>}
              {[...l.pledgers].sort((a, b) => b.amount - a.amount).map((p) => (
                <li key={p.address} className="flex items-center justify-between gap-3 py-2">
                  <Addr a={p.address} />
                  <span className="shrink-0 text-right">
                    <span className="whitespace-nowrap font-medium">{gnot(p.amount)}</span>
                    <span className="block text-xs text-neutral-500">{l.raised ? Math.round((p.amount / l.raised) * 100) : 0}% of the vote</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-neutral-500">{k}</dt>
      <dd className="mt-0.5 font-medium text-neutral-900">{v}</dd>
    </div>
  );
}

function Milestones({ l }: { l: LevyDetail }) {
  return (
    <Card>
      <p className="text-sm font-semibold text-neutral-900">Payment stages</p>
      <ol className="mt-4 space-y-3">
        {l.milestones.map((m, i) => {
          const current = i === l.next && l.status === "funded";
          return (
            <li key={i} className={`rounded-xl border p-4 ${current ? "border-emerald-300 bg-emerald-50/40" : "border-neutral-200"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">Stage {i + 1} · up to {gnot(m.cap)}</span>
                <span className={`text-xs font-medium ${m.status === "paid" ? "text-emerald-700" : m.status === "voting" ? "text-sky-700" : "text-neutral-500"}`}>
                  {m.status === "paid" ? "✓ Paid" : m.status === "voting" ? "Residents voting" : current ? "Waiting for vendor's invoice" : "Not started"}
                </span>
              </div>
              {m.ref && (
                <div className="mt-2 text-sm text-neutral-600">
                  Invoice <b>{m.ref}</b> for <b>{gnot(m.amount)}</b>
                  {m.status !== "paid" && l.raised > 0 && (
                    <div className="mt-2">
                      <div className="flex h-2 overflow-hidden rounded-full bg-neutral-100">
                        <div className="bg-emerald-600" style={{ width: `${(m.for / l.raised) * 100}%` }} />
                        <div className="bg-rose-400" style={{ width: `${(m.against / l.raised) * 100}%` }} />
                      </div>
                      <p className="mt-1 text-xs text-neutral-500">
                        Approve {Math.round((m.for / l.raised) * 100)}% · Reject {Math.round((m.against / l.raised) * 100)}% · needs more than 50%
                      </p>
                    </div>
                  )}
                </div>
              )}
              {m.terms && <Proof>terms hash {m.terms}</Proof>}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

function Log({ l }: { l: LevyDetail }) {
  const { proof } = useApp();
  const [check, setCheck] = useState<null | { ok: boolean; brokenAt: number | null }>(null);
  const refused = l.log.filter((e) => e.action.startsWith("REFUSED")).length;
  useEffect(() => setCheck(null), [l.logHead]);
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-neutral-900">Decision log</p>
          <p className="text-xs text-neutral-500">{l.log.length} entries · {refused} blocked attempt{refused === 1 ? "" : "s"} · append-only, hash-chained · every entry has a public receipt</p>
        </div>
        <Button variant="secondary" onClick={async () => setCheck(await verifyLog(l.log, l.logHead))}>
          Verify log in my browser
        </Button>
      </div>
      {check && (
        <p className={`mt-3 rounded-lg p-3 text-sm ${check.ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
          {check.ok
            ? `✓ All ${l.log.length} entries re-hashed in your browser and match the chain's head. Nothing was edited or removed.`
            : `✗ Chain breaks at entry ${check.brokenAt}.`}
        </p>
      )}
      <ol className="mt-4 space-y-2">
        {[...l.log].reverse().map((e) => {
          const bad = e.action.startsWith("REFUSED");
          return (
            <li key={e.n} className={`rounded-lg border p-3 text-sm ${bad ? "border-rose-200 bg-rose-50/60" : "border-neutral-100"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`font-medium ${bad ? "text-rose-700" : "text-neutral-900"}`}>{bad ? "⛔ " : ""}{describeAction(e.action)}</span>
                <span className="text-xs text-neutral-500">#{e.n} · {when(e.time)}</span>
              </div>
              <p className={`mt-1 ${bad ? "text-rose-800" : "text-neutral-600"}`}>{e.detail}</p>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                <Addr a={e.actor} label="by" />
                <Link href={`/levies/${l.id}/receipt/${e.n}`} className="font-medium text-emerald-700 hover:underline">Receipt →</Link>
              </div>
              {proof && <p className="mt-1 break-all font-mono text-[11px] text-neutral-400">{e.action} · hash {e.hash}</p>}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

function Actions({
  l, me, role, myPledge, refunded, act, busy,
}: {
  l: LevyDetail; me: string; role: string; myPledge: number; refunded: boolean;
  act: (label: string, func: string, args: string[], send?: number) => Promise<void>; busy: string | null;
}) {
  const { connectWallet } = useApp();
  const [amt, setAmt] = useState("");
  const [ref, setRef] = useState("");
  const [invAmt, setInvAmt] = useState("");
  const [newVendor, setNewVendor] = useState("");
  const id = String(l.id);
  const remaining = l.quote - l.raised;
  const m = l.milestones[l.next];
  const voting = l.status === "funded" && m?.status === "voting";
  const approvedHeld = voting && m.for * 2 > l.raised;
  const cooldownOver = l.pendingVendor && new Date(l.vendorChangeEnds).getTime() <= Date.now();

  if (!me) {
    return (
      <Card>
        <p className="font-semibold">Take part</p>
        <p className="mt-1 text-sm text-neutral-600">Connect your Adena wallet ({NETWORK_NAME}) to pledge, vote or claim.</p>
        <Button className="mt-4 w-full" onClick={connectWallet}>Connect Adena</Button>
        <div className="mt-5 border-t border-neutral-100 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">{IS_MAINNET ? "New here? 3 steps" : "New here? 3 steps, all free"}</p>
          <ol className="mt-3 space-y-3 text-sm text-neutral-700">
            <li className="flex gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">1</span>
              <span>Install the <a className="font-medium text-brand-700 underline underline-offset-2" href="https://adena.app" target="_blank" rel="noreferrer">Adena wallet</a> (Chrome or Brave), create a wallet and write your recovery phrase on paper.</span>
            </li>
            <li className="flex gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">2</span>
              {IS_MAINNET ? (
                <span>Fund your <span className="font-mono text-xs">g1…</span> address with GNOT. You need the amount you pledge plus a little for network fees.</span>
              ) : (
                <span>Copy your <span className="font-mono text-xs">g1…</span> address and get free test GNOT from the <a className="font-medium text-brand-700 underline underline-offset-2" href="https://faucet.gno.land" target="_blank" rel="noreferrer">faucet</a> (pick Onyx).</span>
              )}
            </li>
            <li className="flex gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">3</span>
              <span>Refresh this page and click <b>Connect Adena</b>. We switch your wallet to the right network for you.</span>
            </li>
          </ol>
          <p className="mt-3 text-xs text-neutral-500">{IS_MAINNET ? "Mainnet: pledges use real GNOT." : "Testnet only: these tokens have no real value."}</p>
        </div>
      </Card>
    );
  }

  const B = (label: string, func: string, args: string[], send = 0, variant: "primary" | "secondary" | "danger" = "primary") => (
    <Button key={label} variant={variant} className="w-full" disabled={!!busy} onClick={() => act(label, func, args, send)}>
      {busy === label ? <><Spinner /> Confirm in Adena…</> : label}
    </Button>
  );

  return (
    <div className="space-y-6">
      {l.status === "open" && (
        <Card>
          <p className="font-semibold">Pledge to this levy</p>
          <p className="mt-1 text-sm text-neutral-600">
            Still needed: <b>{gnot(remaining)}</b> ({naira(remaining)}). If the goal isn&apos;t met by {when(l.deadline)}, you get it back plus a share of the{" "}
            {gnot(l.bonus)} bonus.
          </p>
          <div className="mt-4 flex gap-2">
            <input className="input" inputMode="decimal" placeholder="Amount in GNOT" value={amt} onChange={(e) => setAmt(e.target.value)} />
            <Button variant="secondary" onClick={() => setAmt(String(remaining / UGNOT))}>Max</Button>
          </div>
          <div className="mt-3">{B("Pledge", "Pledge", [id], toUgnot(amt))}</div>
          {myPledge > 0 && (
            <div className="mt-4 border-t border-neutral-100 pt-4">
              <p className="text-sm text-neutral-600">Your pledge: <b>{gnot(myPledge)}</b>. You can take it back while the levy is open.</p>
              <div className="mt-3">{B("Withdraw my pledge", "Unpledge", [id], 0, "secondary")}</div>
            </div>
          )}
        </Card>
      )}

      {l.status === "failed" && myPledge > 0 && (
        <Card>
          <p className="font-semibold">The goal was missed</p>
          <p className="mt-1 text-sm text-neutral-600">
            {refunded ? "You've already been refunded." : <>You get back <b>{gnot(myPledge)}</b> plus about <b>{gnot(Math.floor((l.bonus * myPledge) / l.raised))}</b> from the organiser&apos;s bonus.</>}
          </p>
          {!refunded && <div className="mt-4">{B("Claim refund + bonus", "ClaimRefund", [id])}</div>}
        </Card>
      )}

      {voting && (
        <VoteCard l={l} me={me} myPledge={myPledge} act={act} busy={busy} />
      )}

      {role === "vendor" && l.status === "funded" && m && m.status === "awaiting invoice" && (
        <Card>
          <p className="font-semibold">Invoice stage {l.next + 1}</p>
          <p className="mt-1 text-sm text-neutral-600">Up to {gnot(m.cap)}. Use a new invoice number each time.</p>
          <input className="input mt-4" placeholder="Invoice number, e.g. INV-001" value={ref} onChange={(e) => setRef(e.target.value)} />
          <input className="input mt-2" inputMode="decimal" placeholder={`Amount in GNOT (max ${m.cap / UGNOT})`} value={invAmt} onChange={(e) => setInvAmt(e.target.value)} />
          <div className="mt-3">{B("Submit invoice", "SubmitInvoice", [id, ref.trim(), String(toUgnot(invAmt))])}</div>
        </Card>
      )}

      {l.status === "funded" && (approvedHeld || cooldownOver) && (
        <Card>
          <p className="font-semibold">Anyone can push this forward</p>
          {approvedHeld && <><p className="mt-1 text-sm text-neutral-600">Stage {l.next + 1} is approved but was held back.</p><div className="mt-3">{B("Release approved payment", "Release", [id])}</div></>}
          {cooldownOver && <><p className="mt-3 text-sm text-neutral-600">The 72-hour freeze is over and nobody vetoed the new vendor.</p><div className="mt-3">{B("Apply vendor change", "FinalizeVendorChange", [id], 0, "secondary")}</div></>}
        </Card>
      )}

      {myPledge > 0 && l.status === "funded" && (
        <Card>
          <p className="font-semibold">Your protections</p>
          {l.pendingVendor && <div className="mt-3">{B("Veto the vendor change", "VetoVendorChange", [id], 0, "secondary")}</div>}
          <p className="mt-3 text-sm text-neutral-600">If the vendor disappears or the project goes bad, vote to stop it. With a majority, all unpaid money comes back.</p>
          <div className="mt-3">{B("Vote to stop the project", "VoteAbort", [id], 0, "danger")}</div>
        </Card>
      )}

      {l.aborted && myPledge > 0 && (
        <Card>
          <p className="font-semibold">Get your share back</p>
          <p className="mt-1 text-sm text-neutral-600">About {gnot(Math.floor(((l.quote - l.paid) * myPledge) / l.raised))} of the unspent money is yours.</p>
          <div className="mt-3">{B("Claim my share", "ClaimAbortRefund", [id])}</div>
        </Card>
      )}

      {role === "organiser" && (
        <Card>
          <p className="font-semibold">Organiser tools</p>
          {(l.status === "funded" || l.status === "complete" || l.status === "failed") && !l.bonusReclaimed && (
            <div className="mt-3">{B(l.status === "failed" ? "Collect rounding dust" : "Take back my bonus", "ReclaimBonus", [id], 0, "secondary")}</div>
          )}
          {l.status === "funded" && !l.pendingVendor && (
            <div className="mt-4 border-t border-neutral-100 pt-4">
              <p className="text-sm text-neutral-600">Change the vendor. Payouts freeze for 72 hours and pledgers can veto.</p>
              <input className="input mt-3 font-mono" placeholder="New vendor g1…" value={newVendor} onChange={(e) => setNewVendor(e.target.value)} />
              <div className="mt-3">{B("Propose new vendor", "ProposeVendorChange", [id, newVendor.trim()], 0, "secondary")}</div>
            </div>
          )}
          {l.bonusReclaimed && <p className="mt-2 text-sm text-neutral-500">Bonus already settled.</p>}
        </Card>
      )}

      <Proof>
        realm {REALM_PATH}
        <br />levy #{l.id} · log head {l.logHead}
      </Proof>
    </div>
  );
}

function VoteCard({
  l, me, myPledge, act, busy,
}: {
  l: LevyDetail; me: string; myPledge: number;
  act: (label: string, func: string, args: string[], send?: number) => Promise<void>; busy: string | null;
}) {
  const m = l.milestones[l.next];
  const [local, setLocal] = useState<string | null>(null);
  useEffect(() => {
    termsHash(l.id, l.next, m.payee, m.amount, m.ref).then(setLocal);
  }, [l.id, l.next, m.payee, m.amount, m.ref]);
  const match = local !== null && local === m.terms;
  const payeeOk = m.payee === l.vendor;
  const voted = false; // the realm refuses double votes and logs them
  return (
    <Card className="border-emerald-200">
      <p className="font-semibold">Vote on stage {l.next + 1}</p>
      <p className="mt-1 text-sm text-neutral-600">Read the terms. Your vote is only valid for exactly these terms.</p>
      <dl className="mt-4 space-y-2 rounded-xl bg-neutral-50 p-4 text-sm">
        <div className="flex justify-between gap-3"><dt className="text-neutral-500">Pay to</dt><dd><Addr a={m.payee} /></dd></div>
        <div className="flex justify-between gap-3"><dt className="text-neutral-500">Amount</dt><dd className="text-right"><Money u={m.amount} /></dd></div>
        <div className="flex justify-between gap-3"><dt className="text-neutral-500">Invoice</dt><dd className="font-medium">{m.ref}</dd></div>
        <div className="flex justify-between gap-3"><dt className="text-neutral-500">Stage cap</dt><dd>{gnot(m.cap)}</dd></div>
      </dl>
      <ul className="mt-3 space-y-1 text-sm">
        <li className={payeeOk ? "text-emerald-700" : "text-rose-700"}>{payeeOk ? "✓" : "✗"} Payee is the approved vendor</li>
        <li className={m.amount <= m.cap ? "text-emerald-700" : "text-rose-700"}>{m.amount <= m.cap ? "✓" : "✗"} Amount is within this stage&apos;s cap</li>
        <li className={match ? "text-emerald-700" : "text-neutral-500"}>
          {local === null ? "… Checking fingerprint" : match ? "✓ Fingerprint recomputed in your browser matches the chain" : "✗ Fingerprint does not match: do not vote"}
        </li>
      </ul>
      <Proof>
        local  {local}
        <br />chain  {m.terms}
      </Proof>
      {myPledge > 0 && !voted ? (
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button disabled={!match || !!busy} onClick={() => act("Approve", "Vote", [String(l.id), "true", local!])}>
            {busy === "Approve" ? <Spinner /> : "Approve"}
          </Button>
          <Button variant="secondary" disabled={!match || !!busy} onClick={() => act("Reject", "Vote", [String(l.id), "false", local!])}>
            {busy === "Reject" ? <Spinner /> : "Reject"}
          </Button>
        </div>
      ) : (
        <p className="mt-4 text-sm text-neutral-500">{me ? "Only pledgers can vote." : "Connect to vote."} Votes are weighted by how much each person pledged.</p>
      )}
    </Card>
  );
}
