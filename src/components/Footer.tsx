import Link from "next/link";
import Logo from "./Logo";
import { CLUSTERS, SITE_DOMAIN, SITE_EMAIL, SITE_OWNER } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-rsbink text-white">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rsbemerald text-white font-display font-extrabold text-base">
                R$
              </span>
              <span className="font-display font-extrabold text-lg text-white">
                RentalSetup<span className="text-rsbamber">Budget</span>
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              US short-term rental furnishing calculator, room-by-room shopping checklists, and durability-tested product comparisons for Airbnb &amp; Vrbo hosts.
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-rsbamber">
              Room &amp; Setup Categories
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-300">
              {CLUSTERS.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="hover:text-white transition-colors">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-rsbamber">
              Legal &amp; Contact
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white transition-colors">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white transition-colors">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-[11px] text-slate-400">
              Operated by {SITE_OWNER} · {SITE_EMAIL}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {SITE_DOMAIN}. All rights reserved.</p>
          <p>Built for US Vacation Rental Hosts</p>
        </div>
      </div>
    </footer>
  );
}
