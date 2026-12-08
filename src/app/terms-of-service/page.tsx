import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}, operated by ${SITE_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <article className="wrap max-w-3xl py-14 space-y-6 text-sm leading-relaxed text-[var(--muted)]">
      <h1 className="font-display text-3xl font-extrabold text-rsbink">Terms of Service</h1>
      <p>
        By accessing <strong>{SITE_DOMAIN}</strong> ({SITE_URL}), operated by{" "}
        <strong>{SITE_OWNER}</strong> ({SITE_LOCATION}, {SITE_EMAIL}), you agree to these Terms of Service.
      </p>
      <h2 className="font-display text-xl font-bold text-rsbink">1. Informational &amp; Planning Purpose</h2>
      <p>
        All setup cost estimates, room checklists, and product comparisons on {SITE_DOMAIN} are provided for informational and budgeting purposes. Retail prices, shipping fees, local short-term rental safety codes, and product availability vary by US market and date.
      </p>
      <h2 className="font-display text-xl font-bold text-rsbink">2. External Merchant Links</h2>
      <p>
        Purchases made through outbound links are completed directly on Amazon.com, Amazon.es, or third-party merchant websites under their respective terms and return policies.
      </p>
      <h2 className="font-display text-xl font-bold text-rsbink">3. Intellectual Property</h2>
      <p>
        All original text, calculator logic, and site design on {SITE_DOMAIN} belong to {SITE_OWNER}. For inquiries, contact{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-rsbemerald underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
    </article>
  );
}
