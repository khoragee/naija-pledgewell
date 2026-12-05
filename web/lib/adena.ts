"use client";

import { CHAIN_ID, REALM_PATH, RPC_URL } from "./config";

type AdenaResp = { code?: number; status?: string; type?: string; message?: string; data?: any };

declare global {
  interface Window {
    adena?: {
      AddEstablish: (name: string) => Promise<AdenaResp>;
      GetAccount: () => Promise<AdenaResp>;
      SwitchNetwork?: (chainId: string) => Promise<AdenaResp>;
      AddNetwork?: (n: { chainId: string; chainName: string; rpcUrl: string }) => Promise<AdenaResp>;
      DoContract: (tx: any) => Promise<AdenaResp>;
      Disconnect?: () => Promise<AdenaResp>;
      On?: (event: "changedAccount" | "changedNetwork", cb: (v: string) => void) => void;
    };
  }
}

export function hasAdena() {
  return typeof window !== "undefined" && !!window.adena;
}

export async function connect(): Promise<string> {
  if (!window.adena) throw new Error("Adena wallet not found. Install it from adena.app and refresh.");
  await window.adena.AddEstablish("Naija Pledgewell");
  await ensureNetwork();
  const acc = await window.adena.GetAccount();
  const addr = acc?.data?.address;
  if (!addr) throw new Error(acc?.message || "Could not read your Adena account.");
  return addr;
}

// Ends the site's session. Newer Adena versions also revoke the site's
// connection; older ones keep it, so the app forgets the wallet either way.
export async function disconnect() {
  try {
    await window.adena?.Disconnect?.();
  } catch {}
}

export async function currentAccount(): Promise<{ address: string; chainId: string } | null> {
  if (!window.adena) return null;
  try {
    const acc = await window.adena.GetAccount();
    if (acc?.status !== "success" || !acc.data?.address) return null;
    return { address: acc.data.address, chainId: acc.data.chainId };
  } catch {
    return null;
  }
}

async function ensureNetwork() {
  const a = window.adena!;
  const acc = await a.GetAccount();
  if (acc?.data?.chainId === CHAIN_ID) return;
  let r = await a.SwitchNetwork?.(CHAIN_ID);
  if (r?.status !== "success") {
    await a.AddNetwork?.({ chainId: CHAIN_ID, chainName: "Gno.land Onyx", rpcUrl: RPC_URL });
    r = await a.SwitchNetwork?.(CHAIN_ID);
  }
  const after = await a.GetAccount();
  if (after?.data?.chainId !== CHAIN_ID) {
    throw new Error(`Switch Adena to the Onyx testnet (${CHAIN_ID}) and try again.`);
  }
}

export type TxResult = { hash: string };

// Calls a function on the levy realm through Adena. sendUgnot attaches coins.
export async function callRealm(func: string, args: string[], sendUgnot = 0): Promise<TxResult> {
  if (!window.adena) throw new Error("Adena wallet not found.");
  const caller = await connect();
  const res = await window.adena.DoContract({
    messages: [
      {
        type: "/vm.m_call",
        value: {
          caller,
          send: sendUgnot > 0 ? `${sendUgnot}ugnot` : "",
          pkg_path: REALM_PATH,
          func,
          args,
        },
      },
    ],
    gasFee: 1_000_000,
    gasWanted: 30_000_000,
    memo: "Naija Pledgewell",
  });
  if (res?.status !== "success") {
    throw new Error(cleanError(res?.message || res?.data?.message || "Transaction was not completed."));
  }
  const hash = res?.data?.hash || res?.data?.txHash || "";
  return { hash };
}

function cleanError(m: string) {
  const known = [
    "assurance: pool is not open",
    "assurance: pledge would exceed the goal",
    "assurance: refund already claimed",
    "assurance: no pledge from this address",
    "assurance: pool has not failed",
    "refused: the organiser cannot be the vendor",
    "bonus too small",
    "only direct user calls",
  ];
  for (const k of known) if (m.includes(k)) return m.slice(m.indexOf(k)).split("\n")[0];
  return m.length > 300 ? m.slice(0, 300) + "…" : m;
}
