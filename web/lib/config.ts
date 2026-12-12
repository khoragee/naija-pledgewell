// One codebase, two deployments: set NEXT_PUBLIC_NETWORK=mainnet for Gno.land mainnet
// (gnoland-1); anything else is the Onyx testnet.
export const IS_MAINNET = process.env.NEXT_PUBLIC_NETWORK === "mainnet";

export const CHAIN_ID = IS_MAINNET ? "gnoland-1" : "onyx-1";
export const NETWORK_NAME = IS_MAINNET ? "Gno.land mainnet" : "Onyx testnet";
export const RPC_URL = IS_MAINNET ? "https://rpc.gno.land:443" : "https://rpc.onyx.testnets.gno.land:443";
export const RAW_TX_URL = IS_MAINNET ? "https://rpc.gno.land/tx?hash=0x" : "https://rpc.onyx.testnets.gno.land/tx?hash=0x";
export const GNOWEB = IS_MAINNET ? "https://gno.land" : "https://onyx.testnets.gno.land";
// Receipts need a tx indexer. Onyx's is public; set NEXT_PUBLIC_INDEXER_URL for mainnet
// once one is available (receipt pages degrade gracefully without it).
export const INDEXER_URL =
  process.env.NEXT_PUBLIC_INDEXER_URL || (IS_MAINNET ? "" : "https://indexer.onyx.testnets.gno.land/graphql/query");

// Link to the same app on the other network (set per deployment).
export const OTHER_NETWORK_URL = process.env.NEXT_PUBLIC_OTHER_NETWORK_URL || "";

export const OWNER = "g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf";
export const REALM_PATH = `gno.land/r/${OWNER}/levy/v1`;
export const PACKAGE_PATH = `gno.land/p/${OWNER}/assurance/v0`;
export const REALM_URL = `${GNOWEB}/r/${OWNER}/levy/v1`;
export const PACKAGE_URL = `${GNOWEB}/p/${OWNER}/assurance/v0`;
export const REPO_URL = "https://github.com/khoragee/naija-pledgewell";

// Naira estimate only. GNOT ~ $0.045 and $1 ~ ₦1,380 (Dec 2026). On testnet GNOT has no value;
// the estimate just makes amounts feel real.
export const NGN_PER_GNOT = 62;

export const UGNOT = 1_000_000;
export const MIN_BONUS_PERCENT = 5;
export const VENDOR_COOLDOWN_HOURS = 72;
