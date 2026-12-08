import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import {
  getArticleBySlug,
  getCompletedArticlesByCluster,
  getCompletedArticlesMeta,
} from "@/lib/articles";
import InformationalArticleLayout from "@/components/InformationalArticleLayout";
import TransactionalArticleLayout from "@/components/TransactionalArticleLayout";

export function generateStaticParams() {
  return getCompletedArticlesMeta().map((item) => ({
    cluster: item.cluster,
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) return {};
  const url = `${SITE_URL}/${cluster}/${slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      url,
      type: "article",
      images: article.imagePath ? [{ url: `${SITE_URL}${article.imagePath}` }] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) notFound();

  const clusterItems = getCompletedArticlesByCluster(cluster);
  const relatedItems = clusterItems
    .filter((i) => i.slug !== slug && (article.relatedSlugs.includes(i.slug) || true))
    .slice(0, 4);

  if (article.type === "transactional") {
    return <TransactionalArticleLayout article={article} relatedItems={relatedItems} />;
  }

  const targetTransactional =
    clusterItems.find((i) => i.slug === article.targetTransactionalSlug) ||
    clusterItems.find((i) => i.type === "transactional") ||
    null;

  return (
    <InformationalArticleLayout
      article={article}
      relatedItems={relatedItems}
      targetTransactional={targetTransactional}
    />
  );
}
