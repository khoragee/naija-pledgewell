"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button, Card, Money, Proof, Spinner } from "@/components/ui";
import { useApp } from "@/components/providers";
import { PageHeader } from "@/components/magic";
import { useTx } from "@/lib/useTx";
import { MIN_BONUS_PERCENT, REALM_PATH } from "@/lib/config";
import { gnot, toUgnot } from "@/lib/format";
import { CategoryIcon, categories, categoryOf, categoryStyle } from "@/lib/categories";

const presets = [
  { label: "40 / 30 / 30", v: "40,30,30" },
  { label: "50 / 50", v: "50,50" },
  { label: "All at once", v: "100" },
  { label: "25 × 4", v: "25,25,25,25" },
];

export default function CreatePage() {
  const { address } = useApp();
  const { run, busy } = useTx();
  const router = useRouter();
  const [title, setTitle] = useState("New transformer for Ekpan Close");
  const [vendor, setVendor] = useState("");
  const [quote, setQuote] = useState("100");
  const [hours, setHours] = useState("48");
  const [split, setSplit] = useState("40,30,30");
  const [bonus, setBonus] = useState("");

  const cat = categoryOf(title);
  const quoteU = toUgnot(quote);
  const minBonusU = Math.ceil((quoteU * MIN_BONUS_PERCENT) / 100);
  const bonusU = bonus ? toUgnot(bonus) : minBonusU;
  const parts = split.split(",").map((x) => Number(x.trim()));
  const splitOk = parts.length >= 1 && parts.length <= 5 && parts.every((x) => Number.isInteger(x) && x > 0) && parts.reduce((a, b) => a + b, 0) === 100;

  const problems = useMemo(() => {
    const p: string[] = [];
    if (!title.trim() || title.length > 120) p.push("Give the levy a short title.");
    if (!/^g1[0-9a-z]{38}$/.test(vendor.trim())) p.push("Enter the vendor's g1… wallet address.");
    if (address && vendor.trim() === address) p.push("You can't be the vendor of your own levy.");
    if (quoteU <= 0) p.push("Enter the vendor's quote.");
    if (bonusU < minBonusU) p.push(`Bonus must be at least ${MIN_BONUS_PERCENT}% of the quote.`);
    if (bonusU > quoteU) p.push("Bonus can't be more than the quote.");
    const h = Number(hours);
    if (!Number.isInteger(h) || h < 1 || h > 2160) p.push("Pledge window must be 1 to 2160 hours.");
    if (!splitOk) p.push("Stages must be 1–5 whole percentages that add up to 100.");
    return p;
  }, [title, vendor, address, quoteU, bonusU, minBonusU, hours, splitOk]);

  async function submit() {
    const r = await run("Create levy", "CreateLevy", [title.trim(), vendor.trim(), String(quoteU), String(Number(hours)), split], bonusU);
    if (r) {
      // The new levy is the highest id; the list is newest-first.
      setTimeout(async () => {
        const res = await fetch("/api/levies", { cache: "no-store" }).then((x) => x.json()).catch(() => []);
        const mine = Array.isArray(res) ? res.find((l: { organiser: string }) => l.organiser === address) : null;
        router.push(mine ? `/levies/${mine.id}` : "/levies");
      }, 4000);
    }
  }

  return (
    <>
    <PageHeader eyebrow="Organisers" title="Start a levy" lead="You lock a small bonus as your promise. If the levy fails, that bonus goes to the people who trusted you." />
    <div className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_380px]">
      <div>
        <Card className="space-y-6">
          <div>
            <span className="text-sm font-medium text-neutral-900">What kind of fix?</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setTitle(c.example)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm ring-1 transition ${cat.key === c.key ? categoryStyle[c.key] : "ring-neutral-200 hover:bg-neutral-50"}`}
                >
                  <CategoryIcon k={c.key} /> {c.label}
                </button>
              ))}
            </div>
            <span className="mt-1.5 block text-xs text-neutral-500">
              {cat.key === "other" ? "Any shared fix works. The same safety checks protect every levy." : cat.blurb}
            </span>
          </div>
          <Field label="What is the money for?" hint="Residents see this first.">
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} />
          </Field>
          <Field label="Vendor's wallet address" hint="Only this wallet can ever be paid. Changing it later freezes payouts for 72 hours.">
            <input className="input font-mono" placeholder="g1…" value={vendor} onChange={(e) => setVendor(e.target.value)} />
          </Field>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Vendor's quote (GNOT)" hint="This is the goal residents raise.">
              <input className="input" inputMode="decimal" value={quote} onChange={(e) => setQuote(e.target.value)} />
            </Field>
            <Field label="Pledge window (hours)" hint="If the goal isn't hit by then, everyone is refunded.">
              <input className="input" inputMode="numeric" value={hours} onChange={(e) => setHours(e.target.value)} />
            </Field>
          </div>
          <Field label="Payment stages" hint="The vendor is paid one stage at a time, each after a residents' vote.">
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.v}
                  type="button"
                  onClick={() => setSplit(p.v)}
                  className={`rounded-lg px-3 py-1.5 text-sm ring-1 ${split === p.v ? "bg-emerald-50 text-emerald-800 ring-emerald-300" : "ring-neutral-200 hover:bg-neutral-50"}`}
                >
                  {p.label}
                </button>
              ))}
              <input className="input w-36" value={split} onChange={(e) => setSplit(e.target.value)} aria-label="custom split" />
            </div>
          </Field>
          <Field label={`Your bonus (GNOT, min ${MIN_BONUS_PERCENT}%)`} hint={`Leave empty to lock the minimum: ${gnot(minBonusU)}. You get it back if the levy succeeds.`}>
            <input className="input" inputMode="decimal" placeholder={String(minBonusU / 1e6)} value={bonus} onChange={(e) => setBonus(e.target.value)} />
          </Field>
          {problems.length > 0 && (
            <ul className="list-disc space-y-1 rounded-lg bg-amber-50 p-4 pl-8 text-sm text-amber-800">
              {problems.map((p) => <li key={p}>{p}</li>)}
            </ul>
          )}
          <Button onClick={submit} disabled={problems.length > 0 || !!busy} className="w-full sm:w-auto">
            {busy ? <><Spinner /> Confirm in Adena…</> : `Lock ${gnot(bonusU)} bonus and open levy`}
          </Button>
        </Card>
      </div>
      <aside className="space-y-5">
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Summary</p>
          <dl className="mt-4 space-y-3 text-sm">
            <Row k="Goal"><Money u={quoteU} /></Row>
            <Row k="Your bonus"><Money u={bonusU} /></Row>
            <Row k="Stages">
              <span className="text-right">
                {splitOk ? parts.map((p, i) => <span key={i} className="block">Stage {i + 1}: {p}% · {gnot(Math.floor((quoteU * p) / 100))}</span>) : "—"}
              </span>
            </Row>
          </dl>
        </Card>
        <Card className="bg-neutral-50">
          <p className="text-sm font-semibold text-neutral-900">If it fails</p>
          <p className="mt-2 text-sm text-neutral-600">
            Say 10 residents pledge {gnot(quoteU / 2)} in total and time runs out. They get it all back, and share your {gnot(bonusU)} bonus in
            proportion to what they pledged.
          </p>
        </Card>
        <Proof>
          MsgCall {REALM_PATH}.CreateLevy(&quot;{title}&quot;, {vendor || "g1…"}, {quoteU}, {hours}, &quot;{split}&quot;) send {bonusU}ugnot
        </Proof>
      </aside>
    </div>
    </>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-neutral-900">{label}</span>
      <div className="mt-2">{children}</div>
      {hint && <span className="mt-1.5 block text-xs text-neutral-500">{hint}</span>}
    </label>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-neutral-500">{k}</dt>
      <dd>{children}</dd>
    </div>
  );
}
