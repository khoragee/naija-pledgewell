import { OTHER_NETWORK_URL, REALM_PATH, REALM_URL } from "@/lib/config";

// A freshly deployed realm stays "not found" until Gno.land's package approval
// system (GPAS) enables it. Show that plainly instead of a raw VM stack trace.
export function isAwaitingApproval(error: string) {
  return /package not found|InvalidPkgPath|not yet enabled/i.test(error);
}

export function ChainError({ error }: { error: string }) {
  if (isAwaitingApproval(error)) {
    return (
      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
        <p className="text-base font-semibold">Deployed on mainnet, awaiting package approval</p>
        <p className="mt-2 leading-6">
          The realm <span className="break-all font-mono text-xs">{REALM_PATH}</span> is deployed on Gno.land mainnet and is in the
          review queue of Gno.land&apos;s package approval system (GPAS). Gno.land cannot call it until it is enabled, so no levies
          can be shown yet.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-medium">
          <a className="text-amber-900 underline underline-offset-2" href={`https://gpas.gno.land/?path=${encodeURIComponent(REALM_PATH)}`} target="_blank" rel="noreferrer">
            Approval status ↗
          </a>
          <a className="text-amber-900 underline underline-offset-2" href={REALM_URL} target="_blank" rel="noreferrer">
            Realm on gnoweb ↗
          </a>
          {OTHER_NETWORK_URL && (
            <a className="text-amber-900 underline underline-offset-2" href={OTHER_NETWORK_URL}>
              See the live levies on the testnet version →
            </a>
          )}
        </div>
      </div>
    );
  }
  return <p className="mt-6 rounded-lg bg-rose-50 p-4 text-sm text-rose-700">Couldn&apos;t read the chain: {error}</p>;
}
