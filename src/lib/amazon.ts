export const AMAZON_TAG_US = "rentalsetupbudget-20";
export const AMAZON_TAG_ES = "rentalsetupbudget-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  specs: string[];
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES || product.queryUS);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildDynamicAmazonSearchUrl(
  queryUS: string,
  queryES?: string,
  region: AmazonStoreRegion = "US"
): string {
  if (region === "ES") {
    const q = encodeURIComponent(queryES || queryUS);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  const q = encodeURIComponent(queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export const FEATURED_AFFILIATE_KITS: AmazonProductRecommendation[] = [
  {
    id: "hotel-sheet-bundle",
    badge: "Most Ordered by Hosts",
    title: "6-Piece Microfiber & Cotton-Blend Airbnb Sheet Sets",
    subtitle: "Wrinkle-resistant, fast-drying commercial sheets sized for 3x per-bed turnover rotation.",
    specs: [
      "Deep 16-inch pockets fit pillow-top & hybrid mattresses",
      "Color-coded size hem tags speed up housekeeping",
      "Withstands 150+ hot-water wash cycles",
    ],
    queryUS: "hotel luxury bed sheet set deep pocket white bulk",
    queryES: "juego sabanas hotel microfibra blanco cama",
    ctaLabel: "Check Price on Amazon",
  },
  {
    id: "waterproof-encasement",
    badge: "Mattress Protection",
    title: "6-Sided Zippered Waterproof & Bed-Bug Mattress Encasement",
    subtitle: "Essential barrier that protects $500–$1,200 mattresses from spills, stains, and allergens.",
    specs: [
      "100% waterproof polyurethane membrane with silent top",
      "Micro-zipper Velcro lock seals all 6 sides",
      "Machine washable without crinkly plastic noise",
    ],
    queryUS: "zippered waterproof mattress encasement protector",
    queryES: "funda colchon impermeable cremallera completa",
    ctaLabel: "Check Price on Amazon",
  },
  {
    id: "smart-lock-keypad",
    badge: "Keyless Check-In",
    title: "Schlage Encode Smart Wi-Fi Deadbolt (Built-In Wi-Fi)",
    subtitle: "Generates unique guest PIN codes automatically for every reservation without an external hub.",
    specs: [
      "Direct Wi-Fi integration with Airbnb & major PMS tools",
      "Stores up to 100 time-scheduled guest access codes",
      "ANSI/BHMA Grade 1 commercial deadbolt security",
    ],
    queryUS: "Schlage Encode Smart WiFi Deadbolt",
    queryES: "cerradura inteligente wifi teclado puerta",
    ctaLabel: "Check Price on Amazon",
  },
  {
    id: "cordless-turnover-vacuum",
    badge: "Turnover Speed",
    title: "Shark / Dyson Cordless Stick Vacuum for Fast STR Turnovers",
    subtitle: "Lightweight cordless suction with anti-tangle brush roll for hardwood, tile, and area rugs.",
    specs: [
      "40–60 min runtime covers 1,800 sq ft per charge",
      "HEPA filtration captures pet dander and fine dust",
      "Self-emptying or quick-release dust cup for cleaners",
    ],
    queryUS: "Shark cordless stick vacuum anti hair wrap",
    queryES: "aspiradora escoba sin cable potente",
    ctaLabel: "Check Price on Amazon",
  },
];
