# Naija Pledgewell

**Community levies that can't vanish.** Built on Gno.land for the Gnome Tavern hackathon.

Across Nigerian estates and streets, residents pool money for a transformer, a borehole or a road. It usually depends on one trusted person holding the money. When that trust breaks, the money is gone, the project stalls, or the "vendor" turns out to be someone's cousin. Nobody can audit it.

Pledgewell puts the levy in a Gno realm that nobody controls:

- **All or nothing.** Residents pledge toward a goal. If it isn't reached by the deadline, everyone is refunded **plus a share of the organiser's bonus** (a dominant assurance contract), so backing a levy is never a losing move.
- **Paid in stages.** Once funded, the vendor is paid one milestone at a time, and only after pledgers holding a majority of the money approve the exact terms.
- **7 safety checks before any money moves**, enforced by the realm itself.
- **Every decision is logged**, including every refused attempt, in a hash-chained log anyone can re-verify.

## Live on Onyx (testnet)

| What | Link |
|---|---|
| Levy realm | [`gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1`](https://onyx.testnets.gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1) |
| Assurance engine package | [`gno.land/p/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/assurance/v0`](https://onyx.testnets.gno.land/p/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/assurance/v0) |
| Web app | [naijapledgewell.vercel.app](https://naijapledgewell.vercel.app) |
| Demo video | _coming_ |

Deploy transactions on `onyx-1`: package `pgdHhYZKZTymwIdayD7djmtIO95h9rzxH1D5yfUr+3Q=`, realm v1 `p+ZtbL04bXNW3IYmjZ8DqAmYoleEZR8VUv/wIsZD/hk=`. (`levy/v0` is the same realm without the JSON read API; the app uses v1.)

## Screenshots

| | |
|---|---|
| ![Home](docs/screenshots/01-home.jpg) | ![Levy page](docs/screenshots/02-levy-page.jpg) |
| Home | Levy #1: funded by two residents, stage 1 paid |
| ![Decision log verified](docs/screenshots/03-decision-log-verified.jpg) | ![Terms mismatch refused](docs/screenshots/04-terms-mismatch-refused.jpg) |
| Decision log re-verified in the browser | A vote on tampered terms, refused on chain |
| ![Attack playground](docs/screenshots/05-attack-playground.jpg) | ![Start a levy](docs/screenshots/06-start-a-levy.jpg) |
| Attack playground | Start a levy, with the organiser's bonus |

## Proof: a real levy on Onyx

Levy #1, "New transformer for Ekpan Close" (10 GNOT goal, 0.5 GNOT bonus, two pledgers at 5 GNOT each, vendor paid stage 1), run with three wallets: organiser, resident and vendor. Every attack below was sent as a real transaction and refused by the realm:

| # | Who | What happened |
|---|---|---|
| 5 | Resident | ⛔ `UNAPPROVED_PAYEE`: tried to invoice as the vendor |
| 6, 7 | Vendor | ⛔ `OVER_QUOTE`: asked 6 GNOT, stage cap is 5 |
| 8 | Vendor | Invoiced stage 1: 5 GNOT, ref INV-001 |
| 9 | Resident | ⛔ `TERMS_MISMATCH`: signed terms a hacked page showed (1/10 of the amount) |
| 10 | Resident | Approved with the real terms (50%, not yet a majority) |
| 11 | Resident | ⛔ `QUORUM_NOT_MET`: tried to force the payout early |
| 12–13 | Organiser | Approved → 100% → **vendor paid 5 GNOT** |
| 14 | Organiser | ⛔ `LOOKALIKE`: tried to swap in an address imitating the vendor |
| 15 | Vendor | ⛔ `DUPLICATE_INVOICE`: re-billed INV-001 |

15 log entries, 7 blocked attempts. Log head: `7249af964713c67cd1e9c78715a25d1e8bbd540914db04f2caabbc4564cc3122`. Re-verify it on the [levy page](https://naijapledgewell.vercel.app/levies/1) ("Verify log in my browser") or read it raw on [gnoweb](https://onyx.testnets.gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1:1).

## The 7 checks

| # | Check | What happens |
|---|---|---|
| 1 | Unapproved payee | Invoice refused and logged (`UNAPPROVED_PAYEE`) |
| 2 | Vendor wallet changed | Payouts frozen 72h, pledgers can veto (`VENDOR_CHANGE_PENDING`) |
| 3 | Lookalike address (address poisoning) | Refused and logged (`LOOKALIKE`) |
| 4 | Duplicate invoice | Refused and logged (`DUPLICATE_INVOICE`) |
| 5 | Amount above the stage's share of the quote | Refused and logged (`OVER_QUOTE`) |
| 6 | Vote signed for different terms than the invoice | Refused and logged (`TERMS_MISMATCH`) |
| 7 | Deadline missed | Refund + bonus for every pledger |

**You approve the terms, not the UI.** A vote carries `sha256("pledgewell|v1|levy|milestone|payee|amount|ref")`. The web app shows the terms in plain words, recomputes this fingerprint in your browser and compares it with the chain before you can sign. If a website lies about the amount, the realm refuses the vote.

**Refusals are recorded, not just reverted.** Calls that move no coins don't panic on a policy violation. They write a `REFUSED_*` entry with the reason to the levy's log and emit a `Refused` event, so every blocked attempt stays on chain.

**The log can't be quietly edited.** Each entry is chained: `hash_n = sha256(hash_{n-1} + "\n" + entry)`. The levy page has a "Verify log in my browser" button that re-walks the chain.

## How a levy runs

1. `CreateLevy(title, vendor, quote, hours, split)` with a bonus of at least 5% of the quote attached. The organiser can't be the vendor.
2. `Pledge` / `Unpledge` while open. Reaching the goal funds the levy; overshoot is refused.
3. If the deadline passes first: `ClaimRefund` pays pledge + pro-rata bonus share. The organiser's `ReclaimBonus` gets only the rounding dust.
4. If funded: the vendor calls `SubmitInvoice(ref, amount)` per stage, pledgers `Vote(approve, termsHash)` weighted by pledge, and more than 50% approval pays the vendor.
5. `ProposeVendorChange` → 72h freeze → `VetoVendorChange` or `FinalizeVendorChange`.
6. `VoteAbort` with a majority stops the project; `ClaimAbortRefund` returns every unspent ugnot pro rata (the last claimant takes the dust).

No admin key. No treasurer. The organiser can't touch pledges.

## Repo layout

| Path | What |
|---|---|
| `gno/p/assurance/v0` | Reusable all-or-nothing pledge engine with bonus. Pure accounting, 128-bit overflow-safe share math, zero rounding dust. Any realm can import it. |
| `gno/r/levy/v1` | The levy realm: holds ugnot, stages, pledge-weighted votes, vendor changes, aborts, hash-chained log, gnoweb pages (`Render`) and a JSON read API (`ListJSON`, `LevyJSON`). |
| `web/` | Next.js app: landing, levy list and pages, create form, vote with in-browser terms check, attack playground, "Show proof" toggle. Reads via `vm/qeval`, writes via the Adena wallet. |

## Tests

```bash
gno test ./gno/p/assurance/v0   # 6 tests: funding, refunds, bonus math, zero dust, 128-bit MulDiv
gno test ./gno/r/levy/v1        # 19 tests: happy path, refunds, abort, log chain, JSON + attack suite
```

**Attack suite (every attack is refused):** fake vendor · lookalike address · duplicate invoice · over-quote invoice · stale/tampered terms hash · non-pledger vote · double vote · release before majority · vendor swap during payout · pledge after funding · organiser as vendor · undersized bonus.

**Invariants tested:** a failed levy pays out exactly pledges + bonus; an abort returns every unspent ugnot; stage caps add up to the quote exactly; the log hash chain verifies end to end.

## Run the web app

```bash
cd web
npm install
npm run dev   # http://localhost:3000
```

Install [Adena](https://adena.app), switch to the Onyx testnet and get test GNOT from [faucet.gno.land](https://faucet.gno.land). ₦ amounts are an estimate (1 GNOT ≈ ₦83, from ~$0.06 × ₦1,380), and testnet GNOT has no value.

## What it can't guarantee

- It can't see whether the transformer was physically installed. Pledgers' votes are the check, so vote after you've seen the work.
- Someone who funds many wallets can sway votes, but only by putting real money in.
- Refused attempts cost the caller gas and storage, so spamming the log is paid for by the spammer.

## Built with

Gno (realm and package), `p/nt/avl`, `p/nt/ufmt`, `p/nt/uassert`, `p/nt/testutils`; Next.js, Tailwind CSS, Adena wallet.
