export type LevySummary = {
  id: number;
  title: string;
  status: "open" | "funded" | "failed" | "aborted" | "complete";
  organiser: string;
  vendor: string;
  pendingVendor: string;
  vendorChangeEnds: string;
  quote: number;
  raised: number;
  bonus: number;
  paid: number;
  pledgers: number;
  next: number;
  milestoneCount: number;
  created: string;
  deadline: string;
  aborted: boolean;
  bonusReclaimed: boolean;
  logLength: number;
};

export type Milestone = {
  cap: number;
  status: "awaiting invoice" | "voting" | "paid";
  ref: string;
  amount: number;
  payee: string;
  terms: string;
  for: number;
  against: number;
};

export type Pledger = { address: string; amount: number; refunded: boolean };

export type LogEntry = {
  n: number;
  time: string;
  actor: string;
  action: string;
  detail: string;
  hash: string;
};

export type LevyDetail = LevySummary & {
  milestones: Milestone[];
  pledgers: Pledger[];
  log: LogEntry[];
  logHead: string;
};
