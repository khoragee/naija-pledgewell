// Must match TermsHash in the realm exactly:
// sha256("pledgewell|v1|<levy>|<milestone index>|<payee>|<amount ugnot>|<ref>")
export async function termsHash(levy: number, milestone: number, payee: string, amount: number, ref: string) {
  const s = `pledgewell|v1|${levy}|${milestone}|${payee}|${amount}|${ref}`;
  return sha256Hex(s);
}

export async function sha256Hex(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Re-walk the decision log: hash_n = sha256(hash_{n-1} + "\n" + entry).
export async function verifyLog(
  log: { n: number; time: string; actor: string; action: string; detail: string; hash: string }[],
  head: string,
) {
  let prev = "";
  for (const e of log) {
    const body = `${e.n}|${e.time}|${e.actor}|${e.action}|${e.detail}`;
    const h = await sha256Hex(prev + "\n" + body);
    if (h !== e.hash) return { ok: false, brokenAt: e.n };
    prev = h;
  }
  return { ok: prev === head, brokenAt: prev === head ? null : log.length };
}
