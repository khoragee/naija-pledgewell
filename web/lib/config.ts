export const CHAIN_ID = "onyx-1";
export const RPC_URL = "https://rpc.onyx.testnets.gno.land:443";
export const GNOWEB = "https://onyx.testnets.gno.land";

export const OWNER = "g1ax0khu3ec8hg4wqu248nf62raf29yagspxvpzf";
export const REALM_PATH = `gno.land/r/${OWNER}/levy/v1`;
export const PACKAGE_PATH = `gno.land/p/${OWNER}/assurance/v0`;
export const REALM_URL = `${GNOWEB}/r/${OWNER}/levy/v1`;
export const PACKAGE_URL = `${GNOWEB}/p/${OWNER}/assurance/v0`;
export const REPO_URL = "https://github.com/khoragee/naija-pledgewell";

// Naira estimate only. GNOT ~ $0.06 and $1 ~ ₦1,380 (early Dec 2026).
// Testnet GNOT has no value; this just makes amounts feel real.
export const NGN_PER_GNOT = 83;

export const UGNOT = 1_000_000;
export const MIN_BONUS_PERCENT = 5;
export const VENDOR_COOLDOWN_HOURS = 72;
