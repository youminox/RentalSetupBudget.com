import Link from "next/link";
import type { ArticleData, SeoPlanItem } from "@/lib/articles";
import { CLUSTER_MAP, SITE_URL } from "@/lib/site";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import ReadingProgress from "./ReadingProgress";
import AmazonProductCard from "./AmazonProductCard";
import OpenChatButton from "./OpenChatButton";

interface Props {
  article: ArticleData;
  relatedItems: SeoPlanItem[];
  targetTransactional: SeoPlanItem | null;
}

export default function InformationalArticleLayout({
  article,
  relatedItems,
  targetTransactional,
}: Props) {
  const clusterMeta = CLUSTER_MAP[article.cluster];
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    dateModified: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    author: { "@id": `${SITE_URL}/#owner` },
    publisher: { "@id": `${SITE_URL}/#org` },
    inLanguage: "en-US",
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
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd} />

      <article className="bg-white pb-20">
        {/* Pure typographic header: strictly zero <img> tags or empty image wrappers */}
        <header className="border-b border-[var(--line)] bg-gradient-to-b from-rsbmist to-white py-10 sm:py-14">
          <div className="wrap max-w-4xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}/` },
                { label: article.title },
              ]}
            />
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-rsbdeep">
              <span className="eyebrow">{clusterMeta?.eyebrow || "Host Guide"}</span>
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
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {article.metaDescription}
            </p>
          </div>
        </header>

        <div className="wrap max-w-4xl pt-10">
          {/* Direct answer optimized for Featured Snippets & AI Overviews */}
          <section className="rounded-2xl border-l-4 border-rsbemerald bg-rsbmist p-6">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-rsbdeep">
              Quick Answer
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-rsbink">
              {article.directAnswer}
            </p>
          </section>

          {/* Main editorial sections */}
          <div className="mt-8 space-y-8 text-base leading-relaxed text-rsbink">
            {article.sections.map((sec, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-rsbink">{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-[var(--muted)] leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.list && (
                  <ul className="space-y-2 rounded-2xl border border-[var(--line)] bg-slate-50/70 p-5 text-sm text-rsbink">
                    {sec.list.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rsbemerald" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Structured HTML data table */}
          {article.dataTable && (
            <section className="my-10">
              {article.dataTable.caption && (
                <h3 className="mb-3 font-display text-lg font-bold text-rsbink">
                  {article.dataTable.caption}
                </h3>
              )}
              <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-white shadow-xs">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--line)] bg-rsbmist">
                      {article.dataTable.headers.map((h) => (
                        <th key={h} className="px-4 py-3 font-display text-xs font-bold uppercase text-rsbdeep">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)]">
                    {article.dataTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-rsbink" : "text-[var(--muted)]"}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Contextual Amazon Product Card */}
          <AmazonProductCard
            badge={article.amazonRecommendation.badge}
            title={article.amazonRecommendation.title}
            subtitle={article.amazonRecommendation.subtitle}
            specs={article.amazonRecommendation.specs}
            queryUS={article.amazonRecommendation.queryUS}
            queryES={article.amazonRecommendation.queryES}
            ctaLabel={article.amazonRecommendation.ctaLabel}
          />

          {/* Link to parent transactional buyer's guide */}
          {targetTransactional && (
            <section className="my-8 rounded-2xl border border-rsbamber/40 bg-rsbcream/40 p-6">
              <p className="font-display text-xs font-bold uppercase tracking-wider text-[#92400e]">
                Ready to Buy?
              </p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-rsbink">
                {targetTransactional.title}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--muted)]">
                Compare durability-tested models, exact specs, and host pricing in our full buyer&apos;s guide.
              </p>
              <Link
                href={`/${targetTransactional.cluster}/${targetTransactional.slug}/`}
                className="btn btn-amber mt-4 text-sm"
              >
                Compare Top Picks →
              </Link>
            </section>
          )}

          {/* FAQs */}
          <section className="mt-10 space-y-4">
            <h2 className="font-display text-2xl font-extrabold text-rsbink">
              Frequently Asked Questions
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

          {/* Related cluster articles + calculator CTA */}
          <section className="mt-12 rounded-2xl border border-[var(--line)] bg-rsbmist/60 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-extrabold text-rsbink">
                  More {clusterMeta?.shortName || "Setup"} Guides
                </h2>
                <p className="text-xs text-[var(--muted)]">
                  Explore complementary room checklists and budget tools.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/#calculator" className="btn btn-primary text-xs !py-2 !px-4">
                  Open Setup Calculator
                </Link>
                <OpenChatButton
                  prompt={`I'm reading about ${article.primaryKeyword}. Can you estimate my room budget?`}
                  label="Ask AI Advisor"
                  className="btn btn-ghost text-xs !py-2 !px-4"
                />
              </div>
            </div>

            {relatedItems.length > 0 && (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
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
            )}
          </section>
        </div>
      </article>
    </>
  );
}
