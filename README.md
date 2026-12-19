# Naija Pledgewell

**Community levies that can't vanish.** Built on Gno.land for the Gnome Tavern hackathon.

[![Watch the 2:49 demo](docs/screenshots/00-video.jpg)](https://youtu.be/KFGh-Lgik-s)

▶ **[Watch the 2:49 demo](https://youtu.be/KFGh-Lgik-s)** · **[Try the app](https://naijapledgewell.vercel.app)** · **[Pledge to live levy #2](https://naijapledgewell.vercel.app/levies/2)** · **[DoraHacks submission](https://dorahacks.io/build/54184d)**

> **Now on Gno.land mainnet (gnoland-1).** App: [naijapledgewellmainnet.vercel.app](https://naijapledgewellmainnet.vercel.app) · Realm: [gno.land/r/g1ax0k…vpzf/levy/v1](https://gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1) · The Onyx testnet app below keeps the full proof levies.

Across Nigerian estates and streets, residents pool money for a transformer, a borehole or a road. It usually depends on one trusted person holding the money. When that trust breaks, the money is gone, the project stalls, or the "vendor" turns out to be someone's cousin. Nobody can audit it.

Pledgewell puts the levy in a Gno realm that nobody controls:

- **All or nothing.** Residents pledge toward a goal. If it isn't reached by the deadline, everyone is refunded **plus a share of the organiser's bonus** (a dominant assurance contract), so backing a levy is never a losing move.
- **Paid in stages.** Once funded, the vendor is paid one milestone at a time, and only after pledgers holding a majority of the money approve the exact terms.
- **7 safety checks before any money moves**, enforced by the realm itself.
- **Every decision is logged**, including every refused attempt, in a hash-chained log anyone can re-verify.

## Judges: check it in 2 minutes, no wallet needed

1. **See a completed mainnet levy:** [gno.land/r/…/levy/v1:1](https://gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1:1). It was funded, invoiced twice, approved twice and paid out with real GNOT, and every step is in its hash-chained log.
2. **See refused attacks with receipts:** [levy #1 on Onyx](https://naijapledgewell.vercel.app/levies/1) has seven refused attempts. Open any of them, for example [the lookalike wallet](https://naijapledgewell.vercel.app/levies/1/receipt/14).
3. **See the failure path:** [levy #3 on Onyx](https://naijapledgewell.vercel.app/levies/3) missed its goal. The pledger was refunded 0.15 GNOT: the 0.1 GNOT pledge plus the whole bonus.
4. **Read the rules:** [`levy.gno`](gno/r/levy/v1/levy.gno) holds the realm and [`assurance.gno`](gno/p/assurance/v0/assurance.gno) the reusable refund-and-bonus maths.

| Criterion | Where to look |
|---|---|
| Technical quality (40%) | A reusable package (`p/assurance/v0`, 128-bit-safe MulDiv) and a realm on mainnet and Onyx. 26 tests cover the attack suite. Refusals are logged rather than panicking, so attacks stay on the record. |
| User appeal (20%) | A web app with Adena, built-in onboarding, ₦ estimates and a public receipt page for every decision. |
| Creativity (20%) | The first dominant assurance contract on Gno.land: the organiser's bonus pays residents if the levy fails. Lookalike-wallet and vendor-swap protection. A real Nigerian use case. |
| Docs and demo (20%) | A [2:49 narrated demo](https://youtu.be/KFGh-Lgik-s) that includes the mainnet run, plus this README with every transaction hash. |

## Mainnet deployment (gnoland-1)

Deployed on 12 Dec 2026 from the same deployer key as the Onyx testnet deployment.

| Piece | Path | Block | Tx hash |
|---|---|---|---|
| Package | [`gno.land/p/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/assurance/v0`](https://gno.land/p/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/assurance/v0) | 2216418 | `srlJ+CtjWGikRgGDC9EjGm7JvY7QCEX16dVv9h9hCy0=` |
| Realm | [`gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1`](https://gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1) | 2218562 | `3QJkq53GnCbDpbfrc09wB2E0tr6eNabfhgcvPPEONBE=` |

### First mainnet levy: complete (15 Dec 2026)

**"Solar street lights for Jakpa Road"** ([app](https://naijapledgewellmainnet.vercel.app/levies/1) · [gnoweb](https://gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1:1)) ran the full happy path with real GNOT and three separate wallets:

1. The organiser created the levy and locked a 0.005 GNOT bonus: goal 0.1 GNOT, 1-hour window, two 50% stages.
2. A resident pledged 0.1 GNOT, so the levy was funded.
3. The vendor invoiced stage 1 (`INV-001`, 0.05 GNOT). The resident approved it, and the realm paid the vendor.
4. The vendor invoiced stage 2 (`INV-002`, 0.05 GNOT). The resident approved it, both stages are paid, and the levy is complete.
5. The organiser reclaimed the bonus.

Every step is in the levy's hash-chained log on gnoweb. A screen recording of the run is in the demo video (2:17–2:33).

- **Web app on mainnet:** [naijapledgewellmainnet.vercel.app](https://naijapledgewellmainnet.vercel.app). It is the same code as the testnet app, built with `NEXT_PUBLIC_NETWORK=mainnet`.
- **Differences from the Onyx copy:** the mainnet realm includes the fix for the amount-text issue (see Known issue). Receipt pages on mainnet need a transaction indexer; until one is configured (`NEXT_PUBLIC_INDEXER_URL`), they show the hash-chain check and source link without the tx lookup.

## Live on Onyx (testnet)

| What | Link |
|---|---|
| Levy realm | [`gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1`](https://onyx.testnets.gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1) |
| Assurance engine package | [`gno.land/p/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/assurance/v0`](https://onyx.testnets.gno.land/p/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/assurance/v0) |
| Web app | [naijapledgewell.vercel.app](https://naijapledgewell.vercel.app) |
| Demo video (2:49) | [youtu.be/KFGh-Lgik-s](https://youtu.be/KFGh-Lgik-s) |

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
| ![Live levy #2 with onboarding steps](docs/screenshots/07-live-levy-2.jpg) | ![Works for any shared fix](docs/screenshots/08-any-shared-fix.jpg) |
| Live levy #2: anyone can pledge, with Adena and faucet steps built in | Power, water, roads, accessibility, security: same contract |

## Levy #3: missed goal, refunded with bonus

**"Solar street lights for Jakpa Road"**: 1 GNOT goal, 0.05 GNOT organiser bonus, a 1-hour pledging window. It received 0.1 GNOT and missed the goal on purpose to show the failure path end to end.

| # | Step | Block | Tx hash | Receipt |
|---|---|---|---|---|
| 1 | Levy created, 0.05 GNOT bonus locked | 1761478 | `03fad541eeda8dbbdcde57e4249bb68a67bf77fda2346f4b556dc71720184a1e` | [receipt](https://naijapledgewell.vercel.app/levies/3/receipt/1) |
| 2 | Resident pledged 0.1 GNOT | 1761509 | `6f74fd9615a82bcb62982674a25471b2406af01fee8a1ed6d5415813311035b4` | [receipt](https://naijapledgewell.vercel.app/levies/3/receipt/2) |
| 3 | Deadline passed, so the resident **claimed 0.15 GNOT: the full pledge plus the whole bonus** | 1781983 | `25411cd889c05ca30150195958d4e343be74e23071ad04e28b08fd2acc75fcf4` | [receipt](https://naijapledgewell.vercel.app/levies/3/receipt/3) |
| 4 | Organiser reclaimed the bonus remainder: 0 GNOT | 1782004 | `81d415888e3f740672af57a59489d915424962d58a64501629f76a4a2bb72590` | [receipt](https://naijapledgewell.vercel.app/levies/3/receipt/4) |

The organiser lost the bonus and the pledger came out ahead, exactly as a dominant assurance contract should. (The log text prints the bonus share as "0.5"; see Known issue.)

## Every decision has a public receipt

Open any entry in a levy's decision log and you get a shareable receipt page, e.g. [levy #1, receipt #5](https://naijapledgewell.vercel.app/levies/1/receipt/5) (a refused fake invoice). Each receipt shows three things:

1. **The transaction that wrote it:** the function called, its arguments, the block, the tx hash, and a link to the raw transaction straight from the Onyx node.
2. **Its place in the hash chain:** the previous hash and the entry, re-hashed in your browser on the spot.
3. **The rules it ran under:** a link to the realm's source, which Gno.land stores on chain for anyone to read.

Refused attempts get receipts too. No money moves, but the attempt stays on the record.

![Receipt page](docs/screenshots/09-receipt.jpg)

## Try it in 3 minutes (free, testnet)

1. **Get the wallet.** Install [Adena](https://adena.app) for Chrome or Brave. Create a wallet and write the recovery phrase on paper. Never share it.
2. **Get test GNOT.** Copy your `g1…` address from Adena, open [faucet.gno.land](https://faucet.gno.land), pick **Onyx** and request tokens. About 1 GNOT is plenty.
3. **Pledge.** Open [levy #2](https://naijapledgewell.vercel.app/levies/2), click **Connect Adena** (the app switches your wallet to Onyx), enter `0.1` and click **Pledge**. Your pledge shows in the public log within seconds.

Then try to break it: the [attack playground](https://naijapledgewell.vercel.app/playground) fires real attacks at the realm and shows each one refused.

## Live now: levy #2, open to anyone

**"Wheelchair ramp for Ekpan Health Centre"**: 2 GNOT goal, 0.2 GNOT organiser bonus, paid in two 50% stages. Pledging closes **17 Dec 2026, 18:27 Lagos (17:27 UTC)**.

Pledge 0.1 test GNOT from Adena on Onyx: **[naijapledgewell.vercel.app/levies/2](https://naijapledgewell.vercel.app/levies/2)** (test GNOT from [faucet.gno.land](https://faucet.gno.land)).
If the goal isn't reached, every pledger gets their GNOT back plus a share of the bonus, enforced by the realm.

| Step | Block | Tx hash |
|---|---|---|
| Levy created | 1693975 | `23785476f3246863ed0ec13e0abfdbaa020f61391cbc91faea8a1fd785714e9e` |
| First pledge (0.1 GNOT) | 1694015 | `8475318178f1d13a684e92b07d7ab5c0cfcc4341d071f846673d8b53112f6f20` |

## Proof: a real levy on Onyx

Levy #1, "New transformer for Ekpan Close" (10 GNOT goal, 0.5 GNOT bonus, two pledgers at 5 GNOT each, vendor paid stage 1), run with three wallets: organiser, resident and vendor. Every attack below was sent as a real transaction and refused by the realm:

| # | Who | What happened | Block | Tx hash |
|---|---|---|---|---|
| 1 | Organiser | Levy created: 10 GNOT goal, 0.5 GNOT bonus, split 50/50 | 1630892 | `1IhIHUs7VvjpBfu0eTQCqN/fC7xmW9Y1xknG3+qAaSY=` |
| 2 | Organiser | Pledged 5 GNOT | 1630904 | `AHHZyv67TkFJ0ibEBDuU1PJABfEkkuA5eF6KEABDkEs=` |
| 3–4 | Resident | Pledged 5 GNOT → **funded** | 1631117 | `UbPPhb1F8QZHnTqanWvjScNNaUXMM51Uae6AndaQdZE=` |
| 5 | Resident | ⛔ `UNAPPROVED_PAYEE`: tried to invoice as the vendor | 1637360 | `rQ7EKiAOyQ8vKwBhgggwP4kfgkVSO5o0Q9M24nVKJyg=` |
| 6 | Vendor | ⛔ `OVER_QUOTE`: asked 6 GNOT, stage cap is 5 | 1637408 | `X5mdwu0mG7ES+YeVI3NQ+4WScDsHE1qpTEqTpJ9Q7Ok=` |
| 7 | Vendor | ⛔ `OVER_QUOTE` (retry) | 1637506 | `M1atVYHtoKIDxtGSB2QRzQZB07B2v6q2xeQYAxpxoR4=` |
| 8 | Vendor | Invoiced stage 1: 5 GNOT, ref INV-001 | 1637596 | `LKb1UfOOnhpnc937jULg/xpPu1RRS16EQqj0a/2Q26k=` |
| 9 | Resident | ⛔ `TERMS_MISMATCH`: signed the terms a hacked page showed (1/10 of the amount) | 1637641 | `NOyC2Co/0sv/b+88pZQNJEsXvEwk+NjSV7qoLr1n6zw=` |
| 10 | Resident | Approved with the real terms (50%, not yet a majority) | 1637657 | `chqusPNAKglS5Vvze1wXQ3bh7rZGtuxDb0K0vfeYmQk=` |
| 11 | Resident | ⛔ `QUORUM_NOT_MET`: tried to force the payout early | 1637668 | `pWSrjHQUPCZCBRCAG1xStrXBCHTcXQXoOKb1HxQIjm4=` |
| 12–13 | Organiser | Approved → 100% → **vendor paid 5 GNOT** | 1637698 | `amwUV1GQ+dS5WrlXhnNTQX8i6AR60VITGQlmv4pKvf8=` |
| 14 | Organiser | ⛔ `LOOKALIKE`: proposed `g17p535…kg3y`'s imitation `g17p535rje…ckg3y` | 1637711 | `TffaYxdU12BNgdHMKvaTAA0B9eRCFkYhWyH7ilkopiw=` |
| 15 | Vendor | ⛔ `DUPLICATE_INVOICE`: re-billed INV-001 | 1637949 | `oP67fg+NVWpssGNZOuto3cAtkEt07R1/yTTTbP51Th4=` |

15 log entries, 7 blocked attempts, all on chain `onyx-1`. Hashes come from the Onyx indexer (`indexer.onyx.testnets.gno.land`). Log head: `7249af964713c67cd1e9c78715a25d1e8bbd540914db04f2caabbc4564cc3122`. Re-verify it on the [levy page](https://naijapledgewell.vercel.app/levies/1) ("Verify log in my browser") or read it raw on [gnoweb](https://onyx.testnets.gno.land/r/g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf/levy/v1:1).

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
gno test ./gno/r/levy/v1        # 20 tests: happy path, refunds, abort, log chain, JSON, amount formatting + attack suite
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

## Works for any shared fix

The realm doesn't care what the money is for. The same contract and the same 7 checks run every levy; the app tags each one by its title.

| Category | Example |
|---|---|
| Power | New transformer for Ekpan Close |
| Water | Borehole and tank for Okumagba Layout |
| Roads | Fix the drainage on Airport Road junction |
| **Accessibility** | **Wheelchair ramp for Ekpan Health Centre** |
| Security | Solar street lights for Jakpa Road |

Access for disabled residents is a shared fix like any other: a ramp at the clinic or a rail at the market. Residents and donors pledge, the builder is paid in stages, and nobody can pocket the money in between.

## What's next

1. **Now:** power, water, roads, security and accessibility levies, live on Gno.land mainnet and the Onyx testnet.
2. **Next:** donor and NGO mode. Outside donors pledge into a community levy and get the same refunds, votes and checks as residents.
3. **Later:** report → fund → build. A public map where residents flag a missing ramp or a broken pump and turn it into a levy in one tap.

## Known issue (Onyx copy only; fixed on mainnet)

**The log's text misprints amounts with a zero right after the decimal point.** Levy #3's first entry reads "bonus 0.5 GNOT" when the bonus is 0.05 GNOT.

- **Cause:** `gnot()` in `levy.gno` pads the fraction with `ufmt.Sprintf("%06d", …)`, and Gno's `ufmt` ignores zero-padding, so 50,000 ugnot becomes "5" after the decimal point. We confirmed this with a one-line test.
- **Effect:** text only. Amounts are stored and paid in ugnot integers, so refunds, bonus shares and payouts are correct. The app reads those integers, not the text. 0.1, 0.5, 1 and 5 GNOT print correctly.
- **Fix:** padded by hand instead of with `%06d` (commit 72394fa, with a test). The fix is live on the **mainnet** realm. The Onyx v1 deployment is left unchanged: its log entries are sealed in the hash chain.

## What it can't guarantee

- It can't see whether the transformer was physically installed. Pledgers' votes are the check, so vote after you've seen the work.
- Someone who funds many wallets can sway votes, but only by putting real money in.
- Refused attempts cost the caller gas and storage, so spamming the log is paid for by the spammer.

## Built with

Gno (realm and package), `p/nt/avl`, `p/nt/ufmt`, `p/nt/uassert`, `p/nt/testutils`; Next.js, Tailwind CSS, Adena wallet.
