import Link from "next/link";
import { PageHeader } from "@/components/magic";
import { checks, steps } from "@/lib/content";
import { IS_MAINNET, PACKAGE_PATH, PACKAGE_URL, REALM_PATH, REALM_URL, REPO_URL } from "@/lib/config";

export default function How() {
  return (
    <>
    <PageHeader eyebrow="Explainer" title="How Naija Pledgewell works" />
    <div className="mx-auto max-w-3xl px-5 py-12">
      <p className="text-lg leading-relaxed text-neutral-600">
        In many Nigerian estates and streets, residents pool money for shared fixes: a transformer, a borehole, a road. It usually depends on
        one trusted person holding the money. When that trust breaks, the money is gone and there is nothing to check.
      </p>
      <p className="mt-4 leading-relaxed text-neutral-600">
        Pledgewell replaces the trusted person with a small public program on the Gno.land blockchain (a <i>realm</i>). The realm holds the money
        and follows fixed rules that anyone can read. Nobody, including the organiser and the people who built this app, can change those
        rules or move the money outside them.
      </p>

      <h2 className="mt-12 text-xl font-semibold">The flow</h2>
      <ol className="mt-4 space-y-4">
        {steps.map((s) => (
          <li key={s.n} className="rounded-xl border border-neutral-200 bg-white p-5">
            <p className="font-semibold"><span className="mr-2 font-mono text-sm text-brand-700">{s.n}</span>{s.title}</p>
            <p className="mt-1 text-sm text-neutral-600">{s.body}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 text-xl font-semibold">Why pledging early is safe: the bonus</h2>
      <p className="mt-3 leading-relaxed text-neutral-600">
        People hesitate to put money in first. So the organiser must lock a bonus of at least 5% of the goal. If the goal is reached, the
        organiser gets the bonus back. If it isn&apos;t, every pledger is refunded <b>and</b> shares the bonus in proportion to what they
        pledged. Economists call this a dominant assurance contract: backing the levy is never a losing move.
      </p>

      <h2 className="mt-12 text-xl font-semibold">The checks</h2>
      <ul className="mt-4 space-y-3">
        {checks.map((c) => (
          <li key={c.code} className="rounded-xl border border-neutral-200 bg-white p-4">
            <p className="font-semibold">{c.title}</p>
            <p className="mt-1 text-sm text-neutral-600">{c.body}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-xl font-semibold">What it can&apos;t guarantee</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-600">
        <li>It can&apos;t see whether the transformer was actually installed. Pledgers&apos; votes are the check, so vote only after you&apos;ve seen the work.</li>
        <li>Someone who funds many wallets can sway votes, but only by putting real money in.</li>
        <li>{IS_MAINNET ? "This version runs on Gno.land mainnet with real GNOT. ₦ amounts are estimates." : "This version runs on the Onyx testnet with test GNOT. ₦ amounts are estimates."}</li>
      </ul>

      <h2 className="mt-12 text-xl font-semibold">For developers and judges</h2>
      <ul className="mt-3 space-y-2 text-sm">
        <li>Realm: <a className="font-mono text-emerald-700 underline" href={REALM_URL} target="_blank" rel="noreferrer">{REALM_PATH}</a></li>
        <li>Reusable engine any realm can import: <a className="font-mono text-emerald-700 underline" href={PACKAGE_URL} target="_blank" rel="noreferrer">{PACKAGE_PATH}</a></li>
        <li>Source, tests and attack suite: <a className="text-emerald-700 underline" href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a></li>
        <li>Turn on <b>Show proof</b> in the header to see full addresses, terms fingerprints and log hashes everywhere.</li>
      </ul>

      <div className="mt-12 flex gap-3">
        <Link href="/levies" className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white">See live levies</Link>
        <Link href="/playground" className="rounded-full px-6 py-3 text-sm font-medium ring-1 ring-neutral-200">Attack playground</Link>
      </div>
    </div>
    </>
  );
}
