export const checks = [
  {
    code: "UNAPPROVED_PAYEE",
    title: "Only the approved vendor gets paid",
    body: "An invoice from any other wallet is refused and written to the levy's public log.",
  },
  {
    code: "VENDOR_CHANGE_PENDING",
    title: "Swapping the vendor freezes payouts",
    body: "Change the vendor's wallet and payments stop for 72 hours while pledgers can veto.",
  },
  {
    code: "LOOKALIKE",
    title: "Lookalike wallets are blocked",
    body: "An address that copies the start and end of the vendor's (address poisoning) is refused.",
  },
  {
    code: "DUPLICATE_INVOICE",
    title: "No invoice is paid twice",
    body: "Every invoice reference works once. A repeat is refused.",
  },
  {
    code: "OVER_QUOTE",
    title: "Nothing above the agreed quote",
    body: "Each stage is capped by the quote residents saw. A bigger invoice is refused.",
  },
  {
    code: "TERMS_MISMATCH",
    title: "You approve the terms, not the screen",
    body: "Your vote carries a fingerprint of the exact payee, amount and invoice. If a website lied, the vote is refused.",
  },
  {
    code: "DEADLINE",
    title: "Missed goal? Refund plus bonus",
    body: "If the goal isn't reached in time, every pledger gets their money back plus a share of the organiser's bonus.",
  },
];

export const steps = [
  {
    n: "01",
    title: "An organiser opens a levy",
    body: "They name the fix, the vendor's wallet, the quote and the payment stages, and lock a bonus of at least 5% as their promise.",
  },
  {
    n: "02",
    title: "Residents pledge",
    body: "Money goes into the realm, not anyone's pocket. Miss the goal by the deadline and everyone is refunded plus the bonus.",
  },
  {
    n: "03",
    title: "The vendor is paid stage by stage",
    body: "Each stage needs an invoice, and it's paid only when pledgers holding most of the money approve its exact terms.",
  },
];

export const pains = [
  { title: "One person holds the money", body: "A treasurer or chairman keeps the cash. If they travel, fall out with the estate or simply spend it, it's gone." },
  { title: "Nobody can check", body: "No receipts, no balance, no record of who paid what. Asking questions starts a quarrel." },
  { title: "The vendor changes quietly", body: "The quote was from one contractor; the money goes to another, or to someone's cousin." },
];

export const fixes = [
  "Transformers",
  "Boreholes",
  "Street lights",
  "Drainage",
  "Road repair",
  "Security posts",
  "Estate gates",
  "Waste collection",
  "School roofs",
  "Market stalls",
];

export const faqs = [
  {
    q: "Who holds the money?",
    a: "A Gno realm: a public program on the Gno.land blockchain. Its rules are readable by anyone and nobody can change them, including the organiser and the people who built this app.",
  },
  {
    q: "What if the transformer is never installed?",
    a: "The vendor is paid in stages and every stage needs approval from pledgers holding most of the money. If the vendor disappears, pledgers vote to stop the project and the unpaid money returns to them.",
  },
  {
    q: "Why would anyone pledge first?",
    a: "Because the organiser's bonus makes it safe. If the levy misses its goal, early pledgers get their money back and a share of the bonus on top.",
  },
  {
    q: "Can the organiser change the vendor?",
    a: "Yes, but all payouts freeze for 72 hours and pledgers can veto. A wallet that imitates the vendor's address is refused outright.",
  },
  {
    q: "What can't it guarantee?",
    a: "It can't see the physical work. Pledgers' votes are the check, so vote after you've seen the transformer, not before.",
  },
  {
    q: "Is this real money?",
    a: "This version runs on the Onyx testnet with free test GNOT. The ₦ figures are estimates to show scale.",
  },
];
