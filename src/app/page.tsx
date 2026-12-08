import Hero from "@/components/home/Hero";
import SetupCalculator from "@/components/home/SetupCalculator";
import FeaturedGearGrid from "@/components/home/FeaturedGearGrid";
import ClusterExplorer from "@/components/home/ClusterExplorer";
import AmazonProductCard from "@/components/AmazonProductCard";
import { JsonLd } from "@/components/Breadcrumbs";
import { FEATURED_AFFILIATE_KITS } from "@/lib/amazon";
import {
  getCompletedArticlesMeta,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticles,
} from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export default function HomePage() {
  const featuredTransactional = getFeaturedTransactionalArticles(6);
  const featuredInformational = getFeaturedInformationalArticles(6);
  const completedMeta = getCompletedArticlesMeta();

  const countsByCluster: Record<string, number> = {};
  for (const item of completedMeta) {
    countsByCluster[item.cluster] = (countsByCluster[item.cluster] || 0) + 1;
  }

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_DOMAIN} Setup Budget Calculator`,
    url: `${SITE_URL}/`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <JsonLd data={webAppLd} />
      <Hero />
      <SetupCalculator />
      <FeaturedGearGrid articles={featuredTransactional} />

      <section className="wrap py-8" data-reveal>
        <AmazonProductCard
          badge={FEATURED_AFFILIATE_KITS[0].badge}
          title={FEATURED_AFFILIATE_KITS[0].title}
          subtitle={FEATURED_AFFILIATE_KITS[0].subtitle}
          specs={FEATURED_AFFILIATE_KITS[0].specs}
          queryUS={FEATURED_AFFILIATE_KITS[0].queryUS}
          queryES={FEATURED_AFFILIATE_KITS[0].queryES}
          ctaLabel={FEATURED_AFFILIATE_KITS[0].ctaLabel}
        />
      </section>

      <ClusterExplorer
        informationalGuides={featuredInformational}
        countsByCluster={countsByCluster}
      />
    </>
  );
}
