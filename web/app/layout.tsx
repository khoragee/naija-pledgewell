import type { Metadata } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header, Logo } from "@/components/header";
import { IS_MAINNET, OTHER_NETWORK_URL, PACKAGE_URL, REALM_URL, REPO_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Naija Pledgewell — community levies that can't vanish",
  description:
    "Pledge toward a transformer, borehole or road. If the goal fails you get your money back plus a bonus. If it succeeds, the vendor is paid only after residents approve the exact terms. Built on Gno.land.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen">
        <Providers>
          <Header />
          <main>{children}</main>
          <footer className="border-t border-neutral-200 bg-white">
            <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <Logo />
                <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-500">
                  Community levies held by a public Gno.land realm. No treasurer, no admin key.{" "}
                  {IS_MAINNET
                    ? "Runs on Gno.land mainnet with real GNOT; ₦ figures are estimates."
                    : "Runs on the Onyx testnet; test GNOT has no value and ₦ figures are estimates."}
                  {OTHER_NETWORK_URL && (
                    <>
                      {" "}
                      <a href={OTHER_NETWORK_URL} className="font-medium text-brand-700 underline underline-offset-2">
                        {IS_MAINNET ? "Try the testnet version" : "Open the mainnet version"}
                      </a>
                    </>
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-950">Product</p>
                <ul className="mt-3 space-y-2 text-sm text-neutral-500">
                  <li><Link className="hover:text-neutral-950" href="/levies">Levies</Link></li>
                  <li><Link className="hover:text-neutral-950" href="/create">Start a levy</Link></li>
                  <li><Link className="hover:text-neutral-950" href="/playground">Attack playground</Link></li>
                  <li><Link className="hover:text-neutral-950" href="/how">How it works</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-950">On chain</p>
                <ul className="mt-3 space-y-2 text-sm text-neutral-500">
                  <li><a className="hover:text-neutral-950" href={REALM_URL} target="_blank" rel="noreferrer">Levy realm ↗</a></li>
                  <li><a className="hover:text-neutral-950" href={PACKAGE_URL} target="_blank" rel="noreferrer">Assurance package ↗</a></li>
                  <li><a className="hover:text-neutral-950" href={REPO_URL} target="_blank" rel="noreferrer">GitHub ↗</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-neutral-100">
              <p className="container-page py-5 text-xs text-neutral-400">Built for the Gnome Tavern hackathon on Gno.land.</p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
