// Server-side: match each decision-log entry to the Onyx transaction that wrote it.
// One transaction can write two entries (Pledge -> PLEDGED + FUNDED, Vote -> APPROVED + PAID);
// those share the same time and actor, so log entries are grouped by (time, actor) and
// zipped in order with the levy's successful MsgCall transactions from the indexer.
import { REALM_PATH } from "./config";
import type { LogEntry } from "./types";

const INDEXER = "https://indexer.onyx.testnets.gno.land/graphql/query";

export type Receipt = {
  n: number;
  tx: string; // hex
  height: number;
  func: string;
  args: string[];
  send: string;
  caller: string;
  shared: number[]; // other log entries written by the same transaction
};

type Tx = { hash: string; height: number; index: number; func: string; args: string[]; send: string; caller: string };

async function realmTxs(): Promise<Tx[]> {
  const query = `{getTransactions(where:{success:{eq:true}, messages:{value:{MsgCall:{pkg_path:{eq:"${REALM_PATH}"}}}}}){hash index block_height messages{value{... on MsgCall{pkg_path caller func args send}}}}}`;
  const r = await fetch(INDEXER, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query }),
    next: { revalidate: 15 },
  });
  const j = await r.json();
  if (j.errors) throw new Error(j.errors[0]?.message || "indexer error");
  const out: Tx[] = [];
  for (const t of j.data.getTransactions as any[]) {
    const m = t.messages?.[0]?.value;
    if (!m?.func || m.pkg_path !== REALM_PATH) continue;
    out.push({
      hash: Buffer.from(t.hash, "base64").toString("hex"),
      height: t.block_height,
      index: t.index,
      func: m.func,
      args: m.args ?? [],
      send: m.send ?? "",
      caller: m.caller,
    });
  }
  return out.sort((a, b) => a.height - b.height || a.index - b.index);
}

export async function receiptsFor(levyId: number, log: LogEntry[]): Promise<Receipt[] | null> {
  const all = await realmTxs();
  // CreateLevy carries no id: the k-th successful CreateLevy created levy k.
  let creates = 0;
  const txs = all.filter((t) => {
    if (t.func === "CreateLevy") return ++creates === levyId;
    return t.args[0] === String(levyId);
  });
  const groups: LogEntry[][] = [];
  for (const e of log) {
    const g = groups[groups.length - 1];
    if (g && g[0].time === e.time && g[0].actor === e.actor) g.push(e);
    else groups.push([e]);
  }
  if (groups.length !== txs.length) return null; // indexer behind or mismatch: show no receipts rather than wrong ones
  const out: Receipt[] = [];
  groups.forEach((g, i) => {
    const t = txs[i];
    if (t.caller !== g[0].actor) return;
    for (const e of g)
      out.push({ n: e.n, tx: t.hash, height: t.height, func: t.func, args: t.args, send: t.send, caller: t.caller, shared: g.map((x) => x.n).filter((x) => x !== e.n) });
  });
  return out.length === log.length ? out : null;
}
