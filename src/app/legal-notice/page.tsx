import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal ownership and contact information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <article className="wrap max-w-3xl py-14 space-y-6 text-sm leading-relaxed text-[var(--muted)]">
      <h1 className="font-display text-3xl font-extrabold text-rsbink">
        Legal Notice &amp; Contact
      </h1>
      <div className="rounded-2xl border border-[var(--line)] bg-rsbmist/50 p-6 space-y-2 text-rsbink">
        <p>
          <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
        </p>
        <p>
          <strong>Owner &amp; Publisher:</strong> {SITE_OWNER}
        </p>
        <p>
          <strong>Domicile:</strong> {SITE_LOCATION}
        </p>
        <p>
          <strong>Contact Email:</strong>{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="text-rsbemerald underline">
            {SITE_EMAIL}
          </a>
        </p>
      </div>
      <p>
        For editorial corrections, partnership inquiries, privacy requests, or affiliate compliance questions regarding {SITE_DOMAIN}, please write directly to{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-rsbemerald underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
    </article>
  );
}
