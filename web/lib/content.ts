export const checks = [
  {
    code: "UNAPPROVED_PAYEE",
    title: "Only the approved vendor can be paid",
    body: "An invoice from any other wallet is refused and written to the levy's public log.",
  },
  {
    code: "VENDOR_CHANGE_PENDING",
    title: "Swapping the vendor freezes payouts",
    body: "If the organiser changes the vendor's wallet, payments stop for 72 hours and pledgers can veto it.",
  },
  {
    code: "LOOKALIKE",
    title: "Lookalike wallets are blocked",
    body: "A wallet that copies the start and end of the vendor's address (address poisoning) is refused.",
  },
  {
    code: "DUPLICATE_INVOICE",
    title: "No invoice is paid twice",
    body: "Every invoice reference can be used once. A repeat is refused.",
  },
  {
    code: "OVER_QUOTE",
    title: "Nothing above the agreed quote",
    body: "Each milestone has a cap from the quote residents saw. A bigger invoice is refused.",
  },
  {
    code: "TERMS_MISMATCH",
    title: "You approve the terms, not the screen",
    body: "Your vote carries a fingerprint of the exact payee, amount and invoice. If a website lied to you, the vote is refused.",
  },
  {
    code: "DEADLINE",
    title: "Missed goal? Refund plus bonus",
    body: "If the levy doesn't reach its goal in time, every pledger gets their money back plus a share of the organiser's bonus.",
  },
];

export const steps = [
  {
    n: "1",
    title: "An organiser opens a levy",
    body: "They name the fix, the vendor's wallet, the quote and the payment stages, and lock a bonus of at least 5% as a promise.",
  },
  {
    n: "2",
    title: "Residents pledge",
    body: "Money goes into the Gno realm, not anyone's pocket. If the goal isn't met by the deadline, everyone is refunded plus the bonus.",
  },
  {
    n: "3",
    title: "The vendor is paid stage by stage",
    body: "For each stage the vendor sends an invoice. It's paid only when pledgers holding most of the money approve its exact terms.",
  },
];
