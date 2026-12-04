import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { PACKAGE_URL, REALM_URL, REPO_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Naija Pledgewell — community levies that can't vanish",
  description:
    "Pledge toward a transformer, borehole or road. If the goal fails you get your money back plus a bonus. If it succeeds, the vendor is paid only after residents approve the exact terms. Built on Gno.land.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Providers>
          <Header />
          <main>{children}</main>
          <footer className="mt-24 border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
              <p>
                Naija Pledgewell runs on the Gno.land Onyx testnet. Test GNOT has no value. ₦ figures are estimates.
              </p>
              <div className="flex gap-4">
                <a className="hover:text-slate-900" href={REALM_URL} target="_blank" rel="noreferrer">Realm source</a>
                <a className="hover:text-slate-900" href={PACKAGE_URL} target="_blank" rel="noreferrer">Engine package</a>
                <a className="hover:text-slate-900" href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>
                <Link className="hover:text-slate-900" href="/how">How it works</Link>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
