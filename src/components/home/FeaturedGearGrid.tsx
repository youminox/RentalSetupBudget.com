import Link from "next/link";
import type { ArticleData } from "@/lib/articles";
import { CLUSTER_MAP } from "@/lib/site";

export default function FeaturedGearGrid({ articles }: { articles: ArticleData[] }) {
  if (articles.length === 0) return null;

  return (
    <section id="top-gear" className="wrap py-14 sm:py-18" data-reveal>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Tested Gear Comparisons</span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-rsbink sm:text-3xl">
            Top Vacation Rental Product Comparisons
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--muted)]">
            Side-by-side reviews of commercial-grade mattresses, waterproof protectors, towels, vacuums, and smart locks with direct Amazon pricing.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((art) => {
          const cluster = CLUSTER_MAP[art.cluster];
          return (
            <Link
              key={art.slug}
              href={`/${art.cluster}/${art.slug}/`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-xs hover:border-rsbemerald hover:shadow-md transition-all"
            >
              {art.imagePath && (
                <div className="aspect-[3/2] w-full overflow-hidden bg-rsbmist">
                  <img
                    src={art.imagePath}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 800}
                    height={art.imageHeight || 533}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-rsbemerald">
                  {cluster?.shortName || art.cluster}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-extrabold text-rsbink group-hover:text-rsbemerald transition-colors">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                  {art.metaDescription}
                </p>
                <span className="mt-auto pt-4 text-xs font-bold text-rsbdeep">
                  Compare Models &amp; Specs →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
