import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${SITE_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="wrap max-w-3xl py-14 space-y-6 text-sm leading-relaxed text-[var(--muted)]">
      <h1 className="font-display text-3xl font-extrabold text-rsbink">Privacy Policy</h1>
      <p>
        This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
        <strong>{SITE_OWNER}</strong> (domiciled in {SITE_LOCATION}, contact email{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-rsbemerald underline">
          {SITE_EMAIL}
        </a>
        ), collects, uses, and protects information when you visit {SITE_URL}.
      </p>
      <h2 className="font-display text-xl font-bold text-rsbink">1. Information We Collect</h2>
      <p>
        You may use our Vacation Rental Setup Budget Calculator and browse guides without creating an account. If you interact with our optional AI Setup Advisor chat widget, we store your conversation messages, an anonymous browser visitor ID, and the page URL to deliver responses and improve site quality.
      </p>
      <h2 className="font-display text-xl font-bold text-rsbink">2. Cookies, Analytics &amp; Advertising</h2>
      <p>
        We use standard browser storage and third-party advertising services, including Google AdSense, which may use cookies to serve relevant ads. Affiliate links to Amazon.com and Amazon.es use official tracking parameters (<code>rentalsetupbudget-20</code> and <code>rentalsetupbudget-21</code>) to attribute qualifying purchases.
      </p>
      <h2 className="font-display text-xl font-bold text-rsbink">3. Your Rights &amp; Contact</h2>
      <p>
        You may request deletion of any chat session data or ask privacy questions by emailing{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-rsbemerald underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
    </article>
  );
}
