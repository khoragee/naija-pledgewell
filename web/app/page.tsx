"use client";

import Link from "next/link";
import { checks, faqs, fixes, pains, steps } from "@/lib/content";
import { useLevies } from "@/lib/useLevies";
import { LevyCard } from "@/components/levy-card";
import { CategoryIcon, categories, categoryStyle } from "@/lib/categories";
import { NETWORK_NAME, REALM_PATH, REALM_URL, UGNOT } from "@/lib/config";
import { Proof } from "@/components/ui";
import { BentoCard, BorderBeam, DotPattern, Marquee, NumberTicker, Section, SectionHead, ShimmerButton, ShinyBadge, cn } from "@/components/magic";

const icons = [
  <path key="0" d="M9 12l2 2 4-4M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" />,
  <path key="1" d="M12 8v4l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />,
  <path key="2" d="M4 7h16M4 12h10M4 17h7M17 15l4 4m0-4l-4 4" />,
  <path key="3" d="M8 7h8M8 11h8M8 15h5M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />,
  <path key="4" d="M4 19h16M7 16V9m5 7V5m5 11v-4" />,
  <path key="5" d="M12 11c1.7 0 3-1.3 3-3V6a3 3 0 10-6 0v2c0 1.7 1.3 3 3 3zm-7 9a7 7 0 0114 0" />,
  <path key="6" d="M3 12a9 9 0 0115-6.7L21 8M21 3v5h-5M21 12a9 9 0 01-15 6.7L3 16m0 5v-5h5" />,
];

function Icon({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[i]}
    </svg>
  );
}

export default function Home() {
  const { data } = useLevies();
  const totalPledged = (data ?? []).reduce((a, l) => a + l.raised, 0) / UGNOT;
  const pledgers = (data ?? []).reduce((a, l) => a + l.pledgers, 0);
  const decisions = (data ?? []).reduce((a, l) => a + l.logLength, 0);

  return (
    <>
      {/* Hero */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <DotPattern className="[mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
        <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-[42rem] -tranneutral-x-1/2 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="container-page relative pb-20 pt-16 md:pb-28 md:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="animate-fade-up">
              <ShinyBadge href="/levies">{`Live on ${NETWORK_NAME === "Onyx testnet" ? "the Gno.land Onyx testnet" : "Gno.land mainnet"}`}</ShinyBadge>
            </div>
            <h1 className="mt-7 animate-fade-up text-5xl font-semibold leading-[1.05] tracking-tighter text-neutral-950 [animation-delay:80ms] md:text-7xl">
              Community levies that{" "}
              <span className="bg-gradient-to-r from-brand-700 via-brand-500 to-emerald-400 bg-clip-text text-transparent">can&apos;t vanish.</span>
            </h1>
            <p className="lead mx-auto mt-6 max-w-2xl animate-fade-up [animation-delay:160ms]">
              Your estate collects money for a transformer. Months later there&apos;s no transformer and nobody can say where the money went.
              Pledgewell keeps it in a public smart contract nobody controls, and pays the vendor only when residents approve.
            </p>
            <div className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-3 [animation-delay:240ms]">
              <ShimmerButton href="/levies">See live levies →</ShimmerButton>
              <Link
                href="/create"
                className="rounded-full border border-neutral-200 bg-white px-6 py-3 text-sm font-medium text-neutral-900 shadow-xs transition hover:bg-neutral-50"
              >
                Start a levy
              </Link>
            </div>
            <p className="mt-5 animate-fade-up text-xs text-neutral-500 [animation-delay:300ms]">No treasurer · No admin key · Every decision on a public log</p>
          </div>

          <div className="relative mx-auto mt-16 max-w-4xl animate-fade-up [animation-delay:380ms]">
            <HeroPreview />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section className="border-y border-neutral-100 bg-neutral-50/60 py-8">
        <p className="mb-5 text-center text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">Built for every shared fix</p>
        <Marquee duration={35}>
          {fixes.map((f) => (
            <span key={f} className="flex items-center gap-2.5 text-lg font-medium tracking-tight text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              {f}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Stats */}
      <Section className="py-16 md:py-20">
        <div className="grid grid-cols-2 divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 md:grid-cols-4 md:divide-x">
          {[
            { k: "Levies on chain", v: data?.length ?? 0, d: 0 },
            { k: "GNOT pledged", v: totalPledged, d: totalPledged % 1 ? 2 : 0 },
            { k: "Pledges", v: pledgers, d: 0 },
            { k: "Logged decisions", v: decisions, d: 0 },
          ].map((s) => (
            <div key={s.k} className="border-neutral-200 p-6 md:p-8 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0">
              <p className="text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl">
                {data ? <NumberTicker value={s.v} decimals={s.d} /> : "—"}
              </p>
              <p className="mt-1 text-sm text-neutral-500">{s.k}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-neutral-400">Read live from the realm, not a database.</p>
      </Section>

      {/* Problem */}
      <Section className="pt-0">
        <SectionHead eyebrow="The problem" title="Why estate levies vanish" lead="It isn't that people are bad. It's that the money depends on one person and nobody can check." />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {pains.map((p, i) => (
            <div key={p.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <span className="font-mono text-xs text-rose-500">0{i + 1}</span>
              <h3 className="mt-3 font-semibold text-neutral-950">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How */}
      <Section className="bg-neutral-50/70">
        <SectionHead eyebrow="How it works" title="Pledge. Fund. Pay in stages." lead="Three steps, enforced by code anyone can read." />
        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent md:block" />
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-neutral-200 bg-white font-mono text-sm font-semibold text-brand-700 shadow-xs">
                {s.n}
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-neutral-950">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Checks bento */}
      <Section>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            center={false}
            eyebrow="Safety"
            title="7 checks before any money moves"
            lead="The contract enforces these itself. Break a rule and the attempt is refused and recorded in public, forever."
          />
          <Link href="/playground" className="shrink-0 text-sm font-semibold text-brand-700 hover:underline">Try to break them →</Link>
        </div>
        <div className="mt-12 grid auto-rows-[minmax(190px,auto)] gap-4 md:grid-cols-3">
          {checks.map((c, i) => (
            <BentoCard
              key={c.code}
              title={c.title}
              body={c.body}
              code={c.code}
              icon={<Icon i={i} />}
              className={cn(i === 0 && "md:col-span-2", i === 5 && "md:col-span-2")}
            >
              {(i === 0 || i === 5) && <DotPattern className="[mask-image:linear-gradient(to_left,#000,transparent_60%)] opacity-70" />}
            </BentoCard>
          ))}
          <div className="relative overflow-hidden rounded-2xl bg-neutral-950 p-6 text-white md:col-span-3">
            <BorderBeam size={260} duration={10} />
            <div className="relative grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-center">
              <div>
                <p className="eyebrow text-brand-200">Plus</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">A log nobody can edit</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-400">
                  Every action, including every refused one, is chained to the one before it. Your browser re-checks the whole chain in one click.
                </p>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 p-4 font-mono text-[11px] leading-5 text-neutral-300">
{`#7  PLEDGED              5 GNOT          a91f…c20e
#8  ⛔ REFUSED_INVOICE    UNAPPROVED_PAYEE 3b07…91d4
#9  INVOICED             stage 1 · 5 GNOT  e5c2…0a7f
#10 APPROVED             weight 5 GNOT    77d1…b3e9
hash_n = sha256(hash_{n-1} + entry)`}
              </pre>
            </div>
          </div>
        </div>
      </Section>

      {/* Three ways out */}
      <Section className="bg-neutral-50/70">
        <SectionHead eyebrow="Guarantee" title="Your money only has three ways out" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {[
            { c: "bg-brand-600", t: "To the approved vendor", b: "One stage at a time, after the majority of pledgers approve the exact invoice." },
            { c: "bg-amber-500", t: "Back to you, plus a bonus", b: "If the levy misses its goal by the deadline, with a share of the organiser's bonus." },
            { c: "bg-rose-500", t: "Back to you, pro rata", b: "If the majority votes to stop the project, every unpaid kobo comes back." },
          ].map((x, i) => (
            <div key={x.t} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <span className={cn("grid h-8 w-8 place-items-center rounded-full text-sm font-semibold text-white", x.c)}>{i + 1}</span>
              <h3 className="mt-4 font-semibold text-neutral-950">{x.t}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-neutral-500">Not even the organiser or the people who built this app can move it any other way.</p>
      </Section>

      {/* Any shared fix */}
      <Section id="any-fix">
        <SectionHead
          eyebrow="Beyond transformers"
          title="Works for any fix a community pays for"
          lead="Same contract, same seven checks. A transformer is just the first example."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => (
            <div
              key={c.key}
              className={cn(
                "relative overflow-hidden rounded-2xl border bg-white p-5",
                c.key === "access" ? "border-violet-300 shadow-[0_10px_40px_-15px_rgba(124,58,237,0.35)] lg:-translate-y-2" : "border-neutral-200",
              )}
            >
              {c.key === "access" && <BorderBeam size={160} duration={9} />}
              <span className={cn("inline-grid h-9 w-9 place-items-center rounded-xl ring-1", categoryStyle[c.key])}>
                <CategoryIcon k={c.key} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-neutral-950">{c.label}</h3>
              <p className="mt-1.5 text-sm leading-6 text-neutral-600">{c.blurb}</p>
              <p className="mt-3 text-xs text-neutral-400">e.g. {c.example}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-violet-200 bg-violet-50/60 p-6 text-center">
          <p className="text-sm font-semibold text-violet-900">Access for disabled residents</p>
          <p className="mt-2 text-sm leading-6 text-violet-900/80">
            A ramp at the clinic or a rail at the market is a shared fix like any other. Residents and donors pledge, the builder is paid in stages,
            and nobody can pocket the money in between.
          </p>
        </div>
      </Section>

      {/* What's next */}
      <Section className="bg-neutral-50/70">
        <SectionHead eyebrow="What's next" title="From one street to every shared fix" />
        <div className="relative mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {[
            { n: "Now", t: "Levies on Gno.land", b: "Power, water, roads, security and accessibility levies, live on Gno.land mainnet and the Onyx testnet." },
            { n: "Next", t: "Donor and NGO mode", b: "Outside donors pledge into a community levy and get the same refunds, votes and checks as residents." },
            { n: "Later", t: "Report → fund → build", b: "A public map where residents flag a missing ramp or broken pump, and turn it into a levy in one tap." },
          ].map((x) => (
            <div key={x.n} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-700">{x.n}</span>
              <h3 className="mt-3 font-semibold text-neutral-950">{x.t}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{x.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Live levies */}
      <Section>
        <div className="flex items-end justify-between gap-4">
          <SectionHead center={false} eyebrow="On chain now" title="Live levies" />
          <Link href="/levies" className="shrink-0 text-sm font-semibold text-brand-700 hover:underline">All levies →</Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data === null && [0, 1, 2].map((i) => <div key={i} className="h-48 animate-pulse rounded-2xl bg-neutral-100" />)}
          {data?.slice(0, 3).map((l) => <LevyCard key={l.id} l={l} />)}
          {data?.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-neutral-300 p-12 text-center text-neutral-500">
              No levies yet. <Link className="font-semibold text-brand-700" href="/create">Start the first one</Link>.
            </div>
          )}
        </div>
        <div className="mt-6">
          <Proof>
            realm: <a className="underline" href={REALM_URL} target="_blank" rel="noreferrer">{REALM_PATH}</a>
          </Proof>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-neutral-50/70">
        <SectionHead eyebrow="FAQ" title="Questions residents ask" />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-neutral-950">
                {f.q}
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-neutral-200 text-neutral-500 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-neutral-200">
        <DotPattern className="[mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000_20%,transparent_70%)]" />
        <div className="container-page relative py-24 text-center">
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tighter text-neutral-950 md:text-5xl">
            Your next levy can be the one that doesn&apos;t vanish.
          </h2>
          <p className="lead mx-auto mt-4 max-w-xl">Open one in two minutes. Your bonus is your promise to the people who trust you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ShimmerButton href="/create">Start a levy →</ShimmerButton>
            <Link href="/playground" className="rounded-full border border-neutral-200 bg-white px-6 py-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50">
              Try to steal from one
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function HeroPreview() {
  return (
    <div className="relative rounded-3xl border border-neutral-200 bg-white/80 p-2 shadow-[0_20px_70px_-20px_rgba(4,120,87,0.25)] backdrop-blur">
      <BorderBeam size={300} duration={12} />
      <div className="grid gap-2 rounded-[1.35rem] border border-neutral-100 bg-white p-5 md:grid-cols-[1.25fr_1fr] md:p-7">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-800 ring-1 ring-brand-200">Funded · paying vendor</span>
            <span className="text-xs text-neutral-400">Example</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-neutral-950">New transformer for Ekpan Close</h3>
          <div className="mt-5 flex items-baseline justify-between text-sm">
            <span className="text-2xl font-semibold tracking-tight">120 GNOT</span>
            <span className="text-neutral-500">of 120 · 100%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-100">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-brand-700 to-brand-500" />
          </div>
          <div className="mt-6 space-y-2">
            {[
              { s: "Stage 1 · 48 GNOT", st: "✓ Paid", c: "text-brand-700" },
              { s: "Stage 2 · 36 GNOT", st: "Residents voting · 64%", c: "text-sky-700" },
              { s: "Stage 3 · 36 GNOT", st: "Not started", c: "text-neutral-400" },
            ].map((x) => (
              <div key={x.s} className="flex items-center justify-between rounded-xl border border-neutral-100 px-3 py-2.5 text-sm">
                <span className="font-medium text-neutral-800">{x.s}</span>
                <span className={cn("text-xs font-medium", x.c)}>{x.st}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-neutral-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Decision log</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              { a: "Approved invoice", d: "stage 2 · weight 40 GNOT", bad: false },
              { a: "Blocked: lookalike wallet", d: "g1q8kx…dz4m imitates the vendor", bad: true },
              { a: "Vendor invoiced", d: "INV-002 · 36 GNOT", bad: false },
              { a: "Blocked: invoice", d: "UNAPPROVED_PAYEE", bad: true },
              { a: "Vendor paid", d: "stage 1 · 48 GNOT", bad: false },
            ].map((e, i) => (
              <li key={i} className={cn("rounded-lg border px-3 py-2", e.bad ? "border-rose-200 bg-rose-50" : "border-neutral-200 bg-white")}>
                <p className={cn("text-[13px] font-medium", e.bad ? "text-rose-700" : "text-neutral-900")}>{e.bad ? "⛔ " : ""}{e.a}</p>
                <p className={cn("text-xs", e.bad ? "text-rose-600" : "text-neutral-500")}>{e.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-medium text-brand-700">✓ Chain verified in your browser</p>
        </div>
      </div>
    </div>
  );
}
