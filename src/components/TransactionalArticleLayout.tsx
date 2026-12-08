import Link from "next/link";
import type { ArticleData, SeoPlanItem } from "@/lib/articles";
import { CLUSTER_MAP, SITE_URL } from "@/lib/site";
import AmazonCtaButton from "./AmazonCtaButton";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import ReadingProgress from "./ReadingProgress";
import ComparisonTable from "./ComparisonTable";
import AmazonProductCard from "./AmazonProductCard";

interface Props {
  article: ArticleData;
  relatedItems: SeoPlanItem[];
}

export default function TransactionalArticleLayout({ article, relatedItems }: Props) {
  const clusterMeta = CLUSTER_MAP[article.cluster];
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    dateModified: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    image: article.imagePath ? `${SITE_URL}${article.imagePath}` : undefined,
    author: { "@id": `${SITE_URL}/#owner` },
    publisher: { "@id": `${SITE_URL}/#org` },
    inLanguage: "en-US",
  };

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: (article.products || []).map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: p.name,
      description: p.bestFor,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterMeta?.shortName || article.cluster,
        item: `${SITE_URL}/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  return (
    <>
      <ReadingProgress />
      <JsonLd data={articleLd} />
      <JsonLd data={itemListLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd} />

      <article className="bg-white pb-20">
        <header className="border-b border-[var(--line)] bg-gradient-to-b from-rsbmist to-white py-10 sm:py-12">
          <div className="wrap max-w-5xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}/` },
                { label: article.title },
              ]}
            />
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-rsbdeep">
              <span className="eyebrow">Buyer&apos;s Guide &amp; Comparison</span>
              <span>•</span>
              <span>{article.readingTimeMinutes} min read</span>
              <span>•</span>
              <span>{article.wordCount.toLocaleString()} words</span>
              <span>•</span>
              <span>Updated {article.updatedAt}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-rsbink sm:text-4xl lg:text-[2.6rem]">
              {article.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {article.directAnswer}
            </p>
          </div>
        </header>

        <div className="wrap max-w-5xl pt-8">
          {/* Above-the-fold comparison table */}
          {article.comparisonTable && (
            <section>
              <h2 className="font-display text-xl font-extrabold text-rsbink">
                Quick Spec &amp; Host ROI Comparison
              </h2>
              <ComparisonTable
                headers={article.comparisonTable.headers}
                rows={article.comparisonTable.rows}
              />
            </section>
          )}

          {/* Realistic .webp < 100 KB photo */}
          {article.imagePath && (
            <figure className="my-8 overflow-hidden rounded-2xl border border-[var(--line)] bg-rsbmist shadow-xs">
              <img
                src={article.imagePath}
                alt={article.imageAlt || article.title}
                width={article.imageWidth || 800}
                height={article.imageHeight || 533}
                className="h-auto w-full object-cover"
              />
            </figure>
          )}

          {/* Detailed product reviews */}
          {article.products && article.products.length > 0 && (
            <section className="mt-10 space-y-6">
              <h2 className="font-display text-2xl font-extrabold text-rsbink">
                In-Depth Product Reviews for Vacation Rental Hosts
              </h2>

              {article.products.map((prod, idx) => {
                return (
                  <div
                    key={prod.name}
                    className="rounded-2xl border border-[var(--line)] bg-white p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-rsbamber/20 px-3 py-0.5 text-xs font-bold text-[#92400e]">
                            #{idx + 1} · {prod.badge}
                          </span>
                          <span className="rounded-full bg-rsbmist px-2.5 py-0.5 text-xs font-semibold text-rsbdeep">
                            {prod.priceTier}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-extrabold text-rsbink">
                          {prod.name}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-rsbemerald">
                          Best for: {prod.bestFor}
                        </p>
                      </div>

                      <AmazonCtaButton
                        queryUS={prod.queryUS}
                        queryES={prod.queryES}
                        label={prod.ctaLabel || "Check Price on Amazon"}
                      />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{prod.review}</p>

                    <div className="mt-5 grid gap-4 sm:grid-cols-3">
                      <div className="rounded-xl bg-rsbmist/60 p-3.5">
                        <p className="font-display text-xs font-bold uppercase text-rsbdeep">Key Specs</p>
                        <ul className="mt-2 space-y-1 text-xs text-rsbink">
                          {prod.specs.map((s) => (
                            <li key={s}>• {s}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl bg-emerald-50/70 p-3.5">
                        <p className="font-display text-xs font-bold uppercase text-emerald-800">Pros</p>
                        <ul className="mt-2 space-y-1 text-xs text-emerald-950">
                          {prod.pros.map((pro) => (
                            <li key={pro}>✓ {pro}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl bg-amber-50/70 p-3.5">
                        <p className="font-display text-xs font-bold uppercase text-amber-900">Cons</p>
                        <ul className="mt-2 space-y-1 text-xs text-amber-950">
                          {prod.cons.map((con) => (
                            <li key={con}>– {con}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {/* Editorial sections & Buying Guide */}
          <div className="mt-10 space-y-7">
            {article.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-display text-2xl font-extrabold text-rsbink">{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            {article.buyingGuide && (
              <section className="rounded-2xl border border-[var(--line)] bg-rsbmist/50 p-6 space-y-3">
                <h2 className="font-display text-2xl font-extrabold text-rsbink">
                  {article.buyingGuide.heading}
                </h2>
                {article.buyingGuide.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                    {p}
                  </p>
                ))}
              </section>
            )}
          </div>

          <AmazonProductCard
            badge={article.amazonRecommendation.badge}
            title={article.amazonRecommendation.title}
            subtitle={article.amazonRecommendation.subtitle}
            specs={article.amazonRecommendation.specs}
            queryUS={article.amazonRecommendation.queryUS}
            queryES={article.amazonRecommendation.queryES}
            ctaLabel={article.amazonRecommendation.ctaLabel}
          />

          {/* FAQs */}
          <section className="mt-10 space-y-4">
            <h2 className="font-display text-2xl font-extrabold text-rsbink">
              Buyer&apos;s Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {article.faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl border border-[var(--line)] bg-white p-5">
                  <h3 className="font-display text-base font-bold text-rsbink">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {relatedItems.length > 0 && (
            <section className="mt-12 rounded-2xl border border-[var(--line)] bg-rsbmist/60 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg font-extrabold text-rsbink">
                  Related {clusterMeta?.shortName || "Setup"} Guides
                </h2>
                <Link href="/#calculator" className="btn btn-primary text-xs !py-2 !px-4">
                  Calculate Full Room Budget
                </Link>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {relatedItems.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/${rel.cluster}/${rel.slug}/`}
                      className="block rounded-xl border border-[var(--line)] bg-white p-3.5 text-sm font-semibold text-rsbink hover:border-rsbemerald hover:text-rsbemerald transition-colors"
                    >
                      {rel.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
