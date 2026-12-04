import { RPC_URL, REALM_PATH } from "./config";

// Server-side read of the realm through the node's vm/qeval query.
// Reads are free: no wallet, no gas.
export async function qeval(expr: string): Promise<string> {
  const data = Buffer.from(`${REALM_PATH}.${expr}`).toString("base64");
  const res = await fetch(RPC_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "abci_query", params: { path: "vm/qeval", data } }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`rpc ${res.status}`);
  const body = await res.json();
  const resp = body?.result?.response;
  const err = resp?.ResponseBase?.Error;
  if (err) throw new Error(resp?.ResponseBase?.Log || "query failed");
  const raw = Buffer.from(resp?.ResponseBase?.Data ?? "", "base64").toString("utf8");
  return unwrapString(raw);
}

// qeval returns `("<go-quoted>" string)`. Go quoting of printable text is
// valid JSON string syntax, so JSON.parse decodes it.
export function unwrapString(raw: string): string {
  const s = raw.trim();
  const start = s.indexOf('"');
  const end = s.lastIndexOf('" string)');
  if (start < 0 || end < 0) throw new Error(`unexpected qeval result: ${s.slice(0, 120)}`);
  return JSON.parse(s.slice(start, end + 1));
}
