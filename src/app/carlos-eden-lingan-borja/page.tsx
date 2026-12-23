import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

const PAGE_CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner & Publisher",
  description:
    "Official ownership, editorial governance, and entrepreneurial profile of Carlos Eden Lingan Borja (Charlie Lingan), founder and publisher of RentalSetupBudget.com.",
  alternates: { canonical: PAGE_CANONICAL },
  openGraph: {
    type: "profile",
    url: PAGE_CANONICAL,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of RentalSetupBudget.com",
    description:
      "Meet Carlos Eden Lingan Borja (Charlie Lingan), legal owner and editorial director of RentalSetupBudget.com, your US vacation rental furnishing budget guide.",
  },
};

export default function OwnerProfilePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_CANONICAL}#profilepage`,
    url: PAGE_CANONICAL,
    name: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of RentalSetupBudget.com",
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#owner`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Founder, Legal Owner & Editorial Director",
      description:
        "Digital entrepreneur and publisher behind RentalSetupBudget.com, as well as business ventures including You Minox, Venzzio, and Proflimsa.",
    },
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Variant 2 Hero Band: Dark Emerald-Ink Split Header */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-rsbink text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(11,110,92,0.85), transparent 52%), radial-gradient(circle at 86% 78%, rgba(245,158,11,0.35), transparent 45%)",
          }}
        />
        <div className="wrap relative py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-rsbamber/40 bg-rsbamber/15 px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-widest text-rsbamber">
                Official Ownership &amp; Editorial Disclosure
              </span>
              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                CARLOS EDEN LINGAN BORJA
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                This publication — <strong>{SITE_DOMAIN}</strong> — is legally owned, funded, and
                editorially directed by{" "}
                <strong className="text-white">
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                . Every furnishing budget calculator, 3-set linen rotation formula, and hospitality
                buying guide published here operates under transparent personal accountability.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-700/80 bg-rsbink2/80 p-5 backdrop-blur-sm">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-rsbamber">
                  Verified Publisher Record
                </p>
                <dl className="mt-3 space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-baseline justify-between gap-3 border-b border-slate-800 pb-2">
                    <dt className="text-slate-400">Legal Owner</dt>
                    <dd className="text-right font-semibold text-white">Carlos Eden Lingan Borja</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-slate-800 pb-2">
                    <dt className="text-slate-400">Public Name</dt>
                    <dd className="text-right font-semibold text-white">Charlie Lingan</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-slate-800 pb-2">
                    <dt className="text-slate-400">Property</dt>
                    <dd className="text-right font-semibold text-white">{SITE_DOMAIN}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-slate-400">Direct Desk</dt>
                    <dd className="text-right font-semibold text-rsbamber">
                      <a href="mailto:info@charlielingan.com" className="hover:underline">
                        info@charlielingan.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Variant 2 Main Body: Asymmetric 2-Column Editorial Layout */}
      <section className="wrap py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Primary Narrative Column */}
          <div className="space-y-10 lg:col-span-7">
            <article className="rounded-3xl border border-[var(--line)] bg-white p-7 sm:p-9 shadow-sm">
              <span className="eyebrow">STR Furnishing Mission</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-rsbink sm:text-3xl">
                Why RentalSetupBudget.com Exists for US Short-Term Rental Hosts
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                Launching an Airbnb, Vrbo, or furnished mid-term rental in the United States rarely
                fails because of wall art — it bleeds cash when hosts underestimate replacement
                cycles, buy residential mattresses that sag after forty turnovers, or forget the
                true cost of waterproof encasements, blackout curtains, and bleach-resistant bath
                towels. {SITE_DOMAIN} was built to replace vague decorating estimates with
                line-item USD setup math grounded in real guest capacity and turnover logistics.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                Across our room-by-room checklists, 3-set sheet rotation calculators, and product
                comparisons, our goal is straightforward: give property owners, co-hosts, and
                real estate investors honest numbers and durability benchmarks before they place a
                single bulk order. Whether you are outfitting a studio condo or a five-bedroom
                vacation home, our comparisons focus on commercial washability, keyless smart-lock
                reliability, fire-code essentials, and total cost per booked night so you save
                both capital and housekeeping hours.
              </p>
            </article>

            <article className="rounded-3xl border border-[var(--line)] bg-rsbmist/70 p-7 sm:p-9">
              <span className="eyebrow">Transparency &amp; Policy Alignment</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-rsbink sm:text-3xl">
                Ownership &amp; Editorial Accountability Behind RentalSetupBudget.com
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                As the sole founder, legal proprietor, and editorial director of{" "}
                <strong>{SITE_DOMAIN}</strong>,{" "}
                <strong className="text-rsbink">
                  CARLOS EDEN LINGAN BORJA (Charlie Lingan)
                </strong>{" "}
                retains full legal and editorial responsibility for every cost guide, product
                specification table, and room inventory checklist hosted on this domain. Publishing
                under a clearly identified individual ensures readers, advertisers, and retail
                partners always know who stands behind the research.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                Our publishing practices are structured to meet{" "}
                <strong className="text-rsbink">Google AdSense</strong> publisher policies, the{" "}
                <strong className="text-rsbink">Amazon Associates Operating Agreement</strong>, and
                Google&apos;s <strong className="text-rsbink">E-E-A-T</strong> (Experience,
                Expertise, Authoritativeness, and Trustworthiness) quality standards. Commercial
                monetization — including display advertising and clearly disclosed Amazon affiliate
                links — never dictates which mattress protector, cookware set, or keypad deadbolt
                earns a recommendation.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
                <Link
                  href="/affiliate-disclosure/"
                  className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-rsbdeep hover:border-rsbemerald transition-colors"
                >
                  Read Amazon Affiliate Disclosure
                </Link>
                <Link
                  href="/legal-notice/"
                  className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-rsbdeep hover:border-rsbemerald transition-colors"
                >
                  View Legal Notice
                </Link>
                <Link
                  href="/privacy-policy/"
                  className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-rsbdeep hover:border-rsbemerald transition-colors"
                >
                  Privacy Policy
                </Link>
              </div>
            </article>
          </div>

          {/* Right Sidebar: Professional Credentials & Direct Contact */}
          <aside className="space-y-8 lg:col-span-5">
            <div className="rounded-3xl border border-rsbemerald/25 bg-gradient-to-br from-white via-rsbmist/50 to-rsbcream/30 p-7 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rsbemerald font-display text-lg font-extrabold text-white">
                  CL
                </span>
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-rsbdeep">
                    Entrepreneurial Track Record
                  </p>
                  <p className="font-display text-base font-bold text-rsbink">
                    Charlie Lingan — Brand Builder
                  </p>
                </div>
              </div>

              <h2 className="mt-5 font-display text-xl font-extrabold text-rsbink sm:text-2xl">
                Ventures Built Alongside RentalSetupBudget.com: You Minox, Venzzio &amp; Proflimsa
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Beyond independent hospitality budgeting media, Charlie Lingan is a digital
                entrepreneur focused on developing specialized brands, operational supply lines,
                and customer-centered commercial projects across digital and physical categories.
                His multi-sector business trajectory includes building and guiding established
                ventures that demand strict vendor vetting and cost discipline:
              </p>

              <ul className="mt-5 space-y-3">
                <li className="rounded-2xl border border-[var(--line)] bg-white p-4">
                  <p className="font-display text-sm font-bold text-rsbink">You Minox</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    Direct-to-consumer specialty brand project reflecting Charlie Lingan&apos;s
                    experience in product positioning, e-commerce operations, and transparent
                    customer communication.
                  </p>
                </li>
                <li className="rounded-2xl border border-[var(--line)] bg-white p-4">
                  <p className="font-display text-sm font-bold text-rsbink">Venzzio</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    Commercial brand initiative showcasing catalog curation, supplier evaluation,
                    and scalable digital growth architecture.
                  </p>
                </li>
                <li className="rounded-2xl border border-[var(--line)] bg-white p-4">
                  <p className="font-display text-sm font-bold text-rsbink">Proflimsa</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    Professional cleaning and maintenance venture whose real-world hygiene and
                    turnover standards directly inform the laundering, stain-prevention, and
                    housekeeping math featured on {SITE_DOMAIN}.
                  </p>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-rsbamber/40 bg-rsbink p-7 text-white sm:p-8">
              <span className="inline-flex rounded-full bg-rsbamber/20 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-rsbamber">
                Official Publisher Contact
              </span>
              <h2 className="mt-4 font-display text-xl font-extrabold text-white sm:text-2xl">
                Direct Desk for Host Questions, Cost Corrections &amp; Partnerships
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Spotted an outdated furnishing price, want to suggest a durability test for a
                vacation rental mattress or smart lock, or have a commercial or compliance inquiry
                regarding {SITE_DOMAIN}? Reach Carlos Eden Lingan Borja directly by email:
              </p>
              <div className="mt-5">
                <a
                  href="mailto:info@charlielingan.com"
                  className="btn btn-amber w-full text-center text-sm"
                >
                  info@charlielingan.com
                </a>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                All editorial feedback, factual corrections, data-privacy requests, and business
                proposals sent to{" "}
                <a
                  href="mailto:info@charlielingan.com"
                  className="text-rsbamber underline underline-offset-2"
                >
                  info@charlielingan.com
                </a>{" "}
                are reviewed directly by the publisher&apos;s team.
              </p>
            </div>
          </aside>
        </div>

        {/* Full-Width Founder Reference Band (Single Dofollow External Link) */}
        <div className="mt-12 rounded-3xl border border-[var(--line)] bg-rsbmist p-7 sm:p-10">
          <div className="max-w-3xl">
            <span className="eyebrow">Official Founder Hub</span>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-rsbink sm:text-3xl">
              Where to Read More About the Founder of RentalSetupBudget.com
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              If you would like to verify Charlie Lingan&apos;s broader publishing portfolio,
              entrepreneurial background, and current digital brand projects beyond US vacation
              rental furnishing calculators, you can visit the{" "}
              <a
                href="https://charlielingan.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-rsbemerald underline decoration-rsbemerald/60 underline-offset-4 hover:text-rsbdeep transition-colors"
              >
                official website of Charlie Lingan
              </a>{" "}
              for his full biography and active ventures.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
