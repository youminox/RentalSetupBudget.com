import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Affiliate disclosure for ${SITE_DOMAIN} under the Amazon Services LLC Associates Program.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <article className="wrap max-w-3xl py-14 space-y-6 text-sm leading-relaxed text-[var(--muted)]">
      <h1 className="font-display text-3xl font-extrabold text-rsbink">
        Amazon Affiliate Disclosure
      </h1>
      <p className="rounded-2xl border border-rsbamber/40 bg-rsbcream/40 p-5 font-medium text-rsbink">
        As an Amazon Associate, <strong>{SITE_DOMAIN}</strong> earns from qualifying purchases.
      </p>
      <p>
        <strong>{SITE_DOMAIN}</strong> ({SITE_URL}), owned and operated by{" "}
        <strong>{SITE_OWNER}</strong> (Lima, Peru; {SITE_EMAIL}), participates in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com (tracking ID <code>rentalsetupbudget-20</code>) and Amazon.es (tracking ID <code>rentalsetupbudget-21</code>).
      </p>
      <p>
        When you click a product recommendation or comparison link on our site and complete a purchase on Amazon, we may earn a small commission at no additional cost to you. Our editorial recommendations focus on durability, commercial washability, and guest satisfaction for US short-term rental properties.
      </p>
    </article>
  );
}
