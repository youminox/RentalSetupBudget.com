import Link from "next/link";
import { CLUSTERS } from "@/lib/site";
import type { ArticleData } from "@/lib/articles";

export default function ClusterExplorer({
  informationalGuides,
  countsByCluster,
}: {
  informationalGuides: ArticleData[];
  countsByCluster: Record<string, number>;
}) {
  return (
    <>
      {informationalGuides.length > 0 && (
        <section id="guides" className="border-t border-[var(--line)] bg-rsbmist/50 py-14 sm:py-18" data-reveal>
          <div className="wrap">
            <span className="eyebrow">Host Cost &amp; Inventory Guides</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-rsbink sm:text-3xl">
              Essential Setup &amp; Budgeting Answers
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {informationalGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/${guide.cluster}/${guide.slug}/`}
                  className="rounded-2xl border border-[var(--line)] bg-white p-5 hover:border-rsbemerald transition-colors"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rsbemerald">
                    Host Guide · {guide.wordCount} words
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-extrabold text-rsbink">
                    {guide.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[var(--muted)]">
                    {guide.directAnswer}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="clusters" className="wrap py-14 sm:py-18" data-reveal>
        <span className="eyebrow">Browse by Room &amp; Category</span>
        <h2 className="mt-3 font-display text-2xl font-extrabold text-rsbink sm:text-3xl">
          10 Vacation Rental Setup Silos
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              className="rounded-2xl border border-[var(--line)] bg-white p-5 hover:border-rsbemerald hover:shadow-sm transition-all"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-rsbemerald">
                {c.eyebrow}
              </span>
              <h3 className="mt-1.5 font-display text-base font-extrabold text-rsbink">
                {c.shortName}
              </h3>
              <p className="mt-1.5 line-clamp-3 text-xs text-[var(--muted)]">{c.description}</p>
              <p className="mt-3 text-[11px] font-bold text-rsbdeep">
                {countsByCluster[c.slug] || 0} published guides →
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
