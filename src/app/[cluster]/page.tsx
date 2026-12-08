import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CLUSTERS, CLUSTER_MAP, SITE_URL } from "@/lib/site";
import { getCompletedArticlesByCluster } from "@/lib/articles";
import Breadcrumbs from "@/components/Breadcrumbs";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AFFILIATE_KITS } from "@/lib/amazon";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) return {};
  return {
    title: meta.name,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/${meta.slug}/` },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) notFound();

  const items = getCompletedArticlesByCluster(cluster);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");

  return (
    <div className="bg-white pb-20">
      <header className="border-b border-[var(--line)] bg-gradient-to-b from-rsbmist to-white py-12">
        <div className="wrap">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: meta.shortName }]} />
          <span className="eyebrow mt-4">{meta.eyebrow}</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-rsbink sm:text-4xl">
            {meta.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[var(--muted)]">{meta.description}</p>
        </div>
      </header>

      <div className="wrap pt-10 space-y-12">
        <AmazonProductCard
          badge={FEATURED_AFFILIATE_KITS[1].badge}
          title={FEATURED_AFFILIATE_KITS[1].title}
          subtitle={FEATURED_AFFILIATE_KITS[1].subtitle}
          specs={FEATURED_AFFILIATE_KITS[1].specs}
          queryUS={FEATURED_AFFILIATE_KITS[1].queryUS}
          queryES={FEATURED_AFFILIATE_KITS[1].queryES}
          ctaLabel={FEATURED_AFFILIATE_KITS[1].ctaLabel}
        />

        {transactional.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-extrabold text-rsbink">
              Product Comparisons &amp; Buyer&apos;s Guides ({transactional.length})
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {transactional.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.cluster}/${item.slug}/`}
                  className="rounded-2xl border border-[var(--line)] bg-white p-5 hover:border-rsbemerald transition-colors"
                >
                  <span className="text-[11px] font-bold uppercase text-rsbemerald">
                    Buyer&apos;s Guide
                  </span>
                  <h3 className="mt-1 font-display text-base font-extrabold text-rsbink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--muted)]">{item.searchIntentSummary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {informational.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-extrabold text-rsbink">
              Host Planning &amp; Cost Guides ({informational.length})
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {informational.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.cluster}/${item.slug}/`}
                  className="rounded-2xl border border-[var(--line)] bg-rsbmist/40 p-5 hover:border-rsbemerald transition-colors"
                >
                  <span className="text-[11px] font-bold uppercase text-rsbdeep">
                    Host Guide
                  </span>
                  <h3 className="mt-1 font-display text-base font-extrabold text-rsbink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--muted)]">{item.searchIntentSummary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
