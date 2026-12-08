"use client";

import { buildDynamicAmazonSearchUrl, detectUserAmazonRegion } from "@/lib/amazon";

export default function AmazonCtaButton({
  queryUS,
  queryES,
  label = "Check Price on Amazon",
  className = "btn btn-amber shine text-xs sm:text-sm",
}: {
  queryUS: string;
  queryES?: string;
  label?: string;
  className?: string;
}) {
  const region = typeof window !== "undefined" ? detectUserAmazonRegion() : "US";
  const href = buildDynamicAmazonSearchUrl(queryUS, queryES, region);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={className}
    >
      {label} →
    </a>
  );
}
