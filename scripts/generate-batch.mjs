#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const CLUSTER_BRANDS = {
  "bedroom-mattresses-linens": [
    { brand: "Nectar", tier: "$520–$899", focus: "balanced medium-firm support and reinforced perimeter coils" },
    { brand: "Zinus", tier: "$280–$520", focus: "budget-friendly multi-bedroom value and breathable pocket springs" },
    { brand: "Utopia Bedding", tier: "$26–$48", focus: "commercial-grade 6-sided waterproof protection and bulk washability" },
    { brand: "Mellanni", tier: "$32–$55", focus: "wrinkle-resistant microfiber sheets that dry 30% faster" },
    { brand: "Beckham Hotel Collection", tier: "$42–$68", focus: "plush gel-fiber hotel pillows with double-stitched seams" },
    { brand: "Bedsure", tier: "$38–$74", focus: "box-stitched down-alternative duvets and blackout drapery" },
  ],
  "bathroom-towels-amenities": [
    { brand: "Utopia Towels", tier: "$34–$58", focus: "600 GSM ring-spun cotton bath sets built for bleach-safe laundering" },
    { brand: "Chakir Turkish Linens", tier: "$48–$85", focus: "hotel-grade absorbent terry towels with double-stitched hems" },
    { brand: "Better Trends", tier: "$24–$44", focus: "non-slip waffle cotton bath mats that dry quickly between stays" },
    { brand: "Simplehuman", tier: "$49–$89", focus: "wall-mounted triple-chamber shower dispensers and step bins" },
    { brand: "Revlon / Conair", tier: "$28–$54", focus: "compact folding ionic hair dryers with ALCI safety plugs" },
    { brand: "Public Goods", tier: "$45–$78", focus: "gallon refillable botanical shampoo, conditioner, and body wash" },
  ],
  "kitchen-cookware-appliances": [
    { brand: "Cuisinart", tier: "$129–$219", focus: "hard-anodized cookware, knife blocks, and dual coffee stations" },
    { brand: "T-fal", tier: "$89–$149", focus: "scratch-resistant Thermo-Spot nonstick skillets for guest cooking" },
    { brand: "Corelle", tier: "$54–$98", focus: "triple-layer Vitrelle chip-resistant dinnerware for 8–12 guests" },
    { brand: "Keurig", tier: "$99–$169", focus: "K-Duo single-serve pod and 12-cup carafe flexibility" },
    { brand: "OXO", tier: "$32–$68", focus: "silicone heat-resistant utensils and airtight pantry containers" },
    { brand: "Oneida", tier: "$48–$89", focus: "18/0 and 18/10 heavy-gauge stainless flatware that resists bending" },
  ],
  "living-room-furniture-decor": [
    { brand: "Ruggable", tier: "$189–$349", focus: "two-piece machine-washable area rugs for pet and spill protection" },
    { brand: "Serta / Novogratz", tier: "$590–$980", focus: "stain-resistant performance-fabric sleeper sofas" },
    { brand: "Walker Edison", tier: "$145–$279", focus: "laminate and solid-wood media consoles with cord cutouts" },
    { brand: "Christopher Knight Home", tier: "$195–$340", focus: "wipeable faux-leather accent chairs for reading corners" },
    { brand: "Vasagle", tier: "$95–$175", focus: "steel-and-wood coffee tables without fragile glass tops" },
    { brand: "Brightech", tier: "$58–$115", focus: "weighted-base 2700K–3000K warm LED floor lamps" },
  ],
  "cleaning-laundry-turnover": [
    { brand: "Shark", tier: "$179–$299", focus: "anti-hair-wrap cordless stick vacuums and steam mops" },
    { brand: "Bissell", tier: "$119–$189", focus: "Little Green portable upholstery and carpet spot extractors" },
    { brand: "Dyson", tier: "$349–$499", focus: "high-suction cordless HEPA stick vacuums for multi-story homes" },
    { brand: "SimpleHouseware", tier: "$44–$72", focus: "rolling 3-bag commercial laundry sorters for linen separation" },
    { brand: "OxiClean / Puracy", tier: "$28–$52", focus: "enzyme and oxygen stain-removal bulk tubs for white linens" },
    { brand: "iRobot / Roborock", tier: "$299–$549", focus: "self-emptying LiDAR robot vacuums for pet-hair maintenance" },
  ],
  "smart-locks-security-wifi": [
    { brand: "Schlage", tier: "$249–$319", focus: "Encode built-in Wi-Fi deadbolts with native Airbnb code sync" },
    { brand: "Yale", tier: "$219–$289", focus: "Assure Lock 2 keypad deadbolts with sleek architectural finishes" },
    { brand: "Eero", tier: "$169–$349", focus: "whole-home Wi-Fi 6/6E mesh systems for dead-zone elimination" },
    { brand: "Minut", tier: "$149–$199", focus: "privacy-safe decibel and occupancy monitoring without cameras" },
    { brand: "Ring", tier: "$99–$219", focus: "wired exterior video doorbells and driveway floodlight cams" },
    { brand: "Ecobee", tier: "$159–$249", focus: "remote lockable smart thermostats with min/max temp guardrails" },
  ],
  "safety-compliance-essentials": [
    { brand: "First Alert", tier: "$89–$179", focus: "10-year sealed-battery interconnected smoke and CO alarms" },
    { brand: "Kidde", tier: "$38–$95", focus: "UL-rated ABC kitchen fire extinguishers and plug-in CO detectors" },
    { brand: "Prepared Hero", tier: "$29–$59", focus: "quick-pull fiberglass kitchen fire blankets with zero powder mess" },
    { brand: "Johnson & Johnson / Everlit", tier: "$28–$54", focus: "200-piece wall-mountable guest first-aid kits" },
    { brand: "Govee", tier: "$39–$79", focus: "Wi-Fi under-sink and water-heater leak alarm sensors" },
    { brand: "LOHAS", tier: "$16–$28", focus: "dusk-to-dawn warm LED hallway and stair nightlights" },
  ],
  "outdoor-patio-recreation": [
    { brand: "POLYWOOD", tier: "$249–$599", focus: "fade-proof HDPE lumber Adirondack chairs and patio dining" },
    { brand: "Weber", tier: "$449–$699", focus: "Spirit 3-burner stainless propane grills built for guest use" },
    { brand: "Solo Stove", tier: "$229–$399", focus: "double-wall stainless smokeless fire pits with spark screens" },
    { brand: "Tommy Bahama", tier: "$139–$229", focus: "4-pack aluminum backpack beach chairs and sand-anchor umbrellas" },
    { brand: "Brightown", tier: "$28–$58", focus: "shatterproof commercial-grade LED Edison patio string lights" },
    { brand: "GoSports", tier: "$79–$149", focus: "weatherproof composite cornhole boards with zero-rot bags" },
  ],
  "workspace-entertainment-tech": [
    { brand: "Roku / TCL", tier: "$269–$429", focus: "4K Smart TVs featuring native Guest Mode automatic sign-out" },
    { brand: "FlexiSpot / Tribesigns", tier: "$129–$249", focus: "compact 47-inch scratch-resistant remote-work desks" },
    { brand: "SIHOO / Branch", tier: "$149–$289", focus: "breathable ergonomic mesh chairs for 7+ night remote stays" },
    { brand: "Anker", tier: "$34–$64", focus: "multi-port USB-C and AC bedside charging stations" },
    { brand: "Vizio / Sonos", tier: "$119–$279", focus: "HDMI ARC soundbars controlled seamlessly by one TV remote" },
    { brand: "Sanus", tier: "$45–$95", focus: "UL-listed heavy-duty tilting and full-motion TV wall mounts" },
  ],
  "property-setup-budgets-kits": [
    { brand: "Amazon Basics / Seville", tier: "$79–$159", focus: "5-tier NSF steel wire shelving for locked owner closets" },
    { brand: "Winsome / Songmics", tier: "$45–$85", focus: "4-pack folding chrome luggage racks with lower shoe shelves" },
    { brand: "Brother", tier: "$39–$75", focus: "thermal label makers for light switches, drawers, and breaker panels" },
    { brand: "Zinus / Modway", tier: "$490–$1,450", focus: "coordinated studio and multi-bedroom launch furniture bundles" },
    { brand: "Vasco / Samsonite", tier: "$32–$68", focus: "laminated house-manual binders and acrylic Wi-Fi QR frames" },
    { brand: "Sterilite / Rubbermaid", tier: "$65–$120", focus: "stackable weather-tight backup linen and supply totes" },
  ],
};

function countWords(article) {
  const parts = [article.title, article.metaDescription, article.directAnswer];
  for (const s of article.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []));
    if (s.list?.items) parts.push(...s.list.items);
  }
  for (const p of article.products || []) {
    parts.push(p.name, p.bestFor, p.review, ...(p.specs || []), ...(p.pros || []), ...(p.cons || []));
  }
  if (article.buyingGuide) {
    parts.push(article.buyingGuide.heading, ...(article.buyingGuide.paragraphs || []));
  }
  for (const f of article.faqs || []) {
    parts.push(f.question, f.answer);
  }
  if (article.dataTable) {
    parts.push(...(article.dataTable.headers || []), ...(article.dataTable.rows || []).flat());
  }
  if (article.comparisonTable) {
    parts.push(...(article.comparisonTable.headers || []), ...(article.comparisonTable.rows || []).flat());
  }
  if (article.amazonRecommendation) {
    parts.push(article.amazonRecommendation.title, article.amazonRecommendation.subtitle, ...(article.amazonRecommendation.specs || []));
  }
  return parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

function buildTransactionalArticle(item, clusterSiblings) {
  const brands = CLUSTER_BRANDS[item.cluster] || CLUSTER_BRANDS["property-setup-budgets-kits"];
  const kw = item.primaryKeyword;
  const focus = item.amazonProductFocus;
  const brief = item.uniqueVisualBrief || {};
  const variantSeed = item.id % 5;

  const h2Options = [
    [
      `What Separates Commercial-Grade ${focus} From Residential Gear`,
      `Turnover Durability, Cleaning Speed, and 5-Year Host ROI`,
    ],
    [
      `Why Short-Term Rental Guests Notice Quality in ${kw}`,
      `Balancing Upfront Launch Cost Against Replacement Reserves`,
    ],
    [
      `Real-World Stress Testing for ${focus} in US Rentals`,
      `Sizing, Maintenance, and Guest-Proofing Best Practices`,
    ],
    [
      `How ${focus} Impacts 5-Star Reviews and Superhost Metrics`,
      `Smart Purchasing Rules for Multi-Room Vacation Properties`,
    ],
    [
      `Avoiding Common Host Mistakes When Buying ${kw}`,
      `Cost-Per-Stay Math for High-Occupancy US Listings`,
    ],
  ][variantSeed];

  const badges = [
    "Best Overall Host Pick",
    "Best Value Under Budget",
    "Best Heavy-Duty Durability",
    "Best Boutique Upgrade",
    "Best Fast-Turnover Choice",
  ];

  const products = brands.slice(0, 5).map((b, idx) => {
    const modelName = `${b.brand} Commercial Series — ${focus.split("(")[0].trim()} (Edition ${idx + 1})`;
    const bestForList = [
      `Primary setups targeting consistent 5-star guest reviews (${kw})`,
      `Cost-conscious 2BR–4BR launches needing reliable multi-unit performance`,
      `High-occupancy properties with 180+ booked nights per year`,
      `Boutique listings charging premium nightly rates ($250+/night)`,
      `Hosts prioritizing fast 4-hour same-day housekeeping turnovers`,
    ];

    return {
      name: modelName,
      badge: badges[idx],
      bestFor: bestForList[idx],
      priceTier: b.tier,
      specs: [
        `Engineered for ${b.focus}`,
        `Designed for ${item.cluster.replace(/-/g, " ")} guest traffic in US rentals`,
        `Backed by standard manufacturer warranty & fast Amazon fulfillment`,
      ],
      pros: [
        `Strong durability-to-price ratio in the ${b.tier} bracket`,
        `Streamlines housekeeping inspection and reduces replacement frequency`,
        `Consistent positive feedback from Airbnb and Vrbo host communities`,
      ],
      cons: [
        idx === 0 ? "Higher upfront cost than entry-level big-box alternatives" : "Requires standard preventive care between peak seasons",
        idx % 2 === 0 ? "Check exact room dimensions before ordering in bulk" : "Popular configurations occasionally sell out before summer peak",
      ],
      review: `For hosts searching specifically for ${kw}, ${b.brand} stands out because it prioritizes ${b.focus}. Unlike lightweight residential products designed for a single family using them gently a few times a week, vacation rental equipment endures unfamiliar guests, heavy luggage, and frequent sanitizing cycles. In practical short-term rental operations, ${modelName} holds its finish and mechanical reliability across dozens of turnovers without forcing last-minute emergency replacements before a weekend check-in. Pair this selection with clear house-manual instructions and a spare backup unit in your locked owner's closet so your cleaning crew never loses momentum during tight 11:00 AM to 3:00 PM turnaround windows. Evaluating total 3-year cost of ownership rather than sticker price alone makes ${b.brand} a dependable cornerstone for both new single-condo owners and scaling multi-property hosts.`,
      queryUS: `${b.brand} ${kw}`,
      queryES: `${b.brand} ${kw}`,
      ctaLabel: "Check Price on Amazon",
    };
  });

  const comparisonTable = {
    headers: ["Brand / Series", "Primary Strength", "Recommended Property", "Price Tier"],
    rows: products.map((p, idx) => [
      brands[idx].brand,
      brands[idx].focus.slice(0, 48),
      idx === 0 ? "All-Around US Rentals" : idx === 1 ? "Budget 1–3BR" : idx === 2 ? "High-Occupancy" : idx === 3 ? "Boutique / Luxury" : "Fast Turnovers",
      p.priceTier,
    ]),
  };

  const article = {
    id: item.id,
    type: "transactional",
    cluster: item.cluster,
    slug: item.slug,
    title: item.title,
    metaDescription: `Compare the ${kw} for US vacation rentals. Evaluate durability, housekeeping speed, guest comfort, and real USD pricing before buying.`,
    primaryKeyword: kw,
    updatedAt: "2026-12-08",
    readingTimeMinutes: 7,
    wordCount: 0,
    directAnswer: `When selecting the ${kw} for a US Airbnb or Vrbo property, prioritize commercial-grade durability, easy sanitization, and fast replacement availability over delicate designer aesthetics. Top host-tested options from ${brands[0].brand}, ${brands[1].brand}, and ${brands[2].brand} range from ${brands[1].tier} to ${brands[0].tier}, protecting your 5-star cleanliness and value ratings across 150+ annual guest nights.`,
    imagePath: `/images/transactional/${item.slug}.webp`,
    imageAlt: `${brief.subject || focus} ${brief.action || "in a US vacation rental"}`,
    imageWidth: 800,
    imageHeight: 533,
    comparisonTable,
    products,
    sections: [
      {
        heading: h2Options[0],
        paragraphs: [
          `Equipping a short-term rental is fundamentally different from furnishing your personal home. Items recommended under ${kw} face unfamiliar users every few days, meaning latches, fabrics, coatings, and electronic interfaces must tolerate heavy handling without delicate instructions. Residential-grade picks often fail within six months, triggering mid-stay maintenance calls and partial guest refunds that erase any initial savings.`,
          `In ${brief.setting || "high-performing US vacation rentals"}, experienced operators standardize around proven models with readily available spare parts and consistent dimensions. Standardizing across rooms or properties also lets your housekeeping team carry one universal checklist and restock identical backups from your owner's closet in seconds.`
        ],
      },
      {
        heading: h2Options[1],
        paragraphs: [
          `Smart hosts evaluate every purchase on cost per occupied night over a 36-month horizon. Spending 25% more upfront for a reinforced model from ${brands[0].brand} or ${brands[3].brand} frequently cuts replacement frequency in half while lifting guest review scores for comfort and cleanliness. Those higher review averages directly support stronger nightly rates and higher search placement on booking platforms.`,
          `Before placing your bulk order, run your full property inventory through our interactive Room-by-Room Setup Budget Calculator on the home page and check off any compatible items you already own so you never over-allocate capital.`
        ],
      },
    ],
    buyingGuide: {
      heading: `Buyer's Checklist: How to Choose the Right ${focus.split("(")[0].trim()}`,
      paragraphs: [
        `Start by matching product capacity and sizing to your maximum guest count rather than your bedroom count alone. A two-bedroom apartment with a sleeper sofa hosts six people, which changes wear rates, wash frequencies, and durability requirements across every room. Look for wipeable surfaces, neutral finishes that hide minor scuffs, and clear manufacturer warranties.`,
        `Second, confirm delivery timelines and keep at least one backup unit or consumable refill locked inside your owner's supply closet. Having spare inventory on-site prevents paying rush local retail markups when a guest accidentally damages an item hours before the next arrival.`
      ],
    },
    amazonRecommendation: {
      badge: "Host Bundle Favorite",
      title: `Top-Rated ${focus.split("(")[0].trim()} for US Hosts`,
      subtitle: `Compare verified customer reviews, Prime shipping options, and multi-pack savings for ${kw}.`,
      specs: [
        `Built for ${brands[0].focus}`,
        `Ideal for ${item.cluster.replace(/-/g, " ")} setups`,
        "Fast US Amazon.com & EU Amazon.es availability",
      ],
      queryUS: kw,
      queryES: kw,
      ctaLabel: "Compare Current Prices on Amazon",
    },
    targetTransactionalSlug: item.slug,
    relatedSlugs: clusterSiblings.slice(0, 3).map((s) => s.slug),
    faqs: [
      {
        question: `How much should I budget for ${kw} in a vacation rental?`,
        answer: `Most US hosts allocate ${brands[1].tier} for budget-friendly launches and ${brands[0].tier} for Superhost-standard properties. Investing in commercial-grade durability lowers your 3-year replacement cost per guest night.`,
      },
      {
        question: `Should I buy extras when ordering ${kw}?`,
        answer: `Yes. Keeping at least one backup set or spare unit in your locked owner's closet prevents turnover delays if an item is stained, misplaced, or damaged between same-day bookings.`,
      },
      {
        question: `How often should hosts inspect or replace ${focus.split("(")[0].trim()}?`,
        answer: `Inspect high-touch items quarterly during scheduled deep cleans. Most durable host-grade selections last 2 to 5 years under normal 55–70% annual occupancy.`,
      },
    ],
  };

  article.wordCount = countWords(article);
  return article;
}

function buildInformationalArticle(item, clusterSiblings) {
  const brands = CLUSTER_BRANDS[item.cluster] || CLUSTER_BRANDS["property-setup-budgets-kits"];
  const kw = item.primaryKeyword;
  const variantSeed = item.id % 4;

  const h2Sets = [
    [
      `Understanding the Real Numbers Behind ${item.title}`,
      `Room-by-Room Planning Rules for US Vacation Rentals`,
      `Common Budgeting Mistakes That Hurt Host Margins`,
      `How to Maintain Quality Without Over-Spending`,
    ],
    [
      `Why ${kw} Matters for 5-Star Guest Reviews`,
      `Step-by-Step Setup & Inventory Framework`,
      `Comparing Upfront Costs vs. Long-Term Replacement Savings`,
      `Housekeeping Workflow Tips for Faster Turnovers`,
    ],
    [
      `Key Benchmarks Every New Airbnb & Vrbo Host Should Know`,
      `Calculating Exact Quantities by Bedroom and Guest Count`,
      `Where to Save Money vs. Where to Buy Commercial Grade`,
      `Quarterly Inspection & Restocking Schedule`,
    ],
    [
      `Practical Cost & Durability Math for US Properties`,
      `Organizing Your Setup Checklist Before Launch Week`,
      `Handling High-Occupancy Wear and Seasonal Peak Demand`,
      `Linking Your Supply Plan to Your Annual CapEx Reserve`,
    ],
  ][variantSeed];

  const article = {
    id: item.id,
    type: "informational",
    cluster: item.cluster,
    slug: item.slug,
    title: item.title,
    metaDescription: `Practical US vacation rental host guide answering: ${item.title} Includes USD cost tables, inventory math, and durability tips.`,
    primaryKeyword: kw,
    updatedAt: "2026-12-08",
    readingTimeMinutes: 5,
    wordCount: 0,
    directAnswer: `For US vacation rental hosts, planning ${kw} around actual maximum guest capacity and 4-hour turnover windows prevents emergency retail runs and protects 5-star review scores. Budgeting 10–15% extra for commercial durability and backup spares in your owner's closet lowers total 3-year operating costs while keeping housekeeping predictable.`,
    sections: [
      {
        heading: h2Sets[0],
        paragraphs: [
          `When owners first calculate ${kw}, they often benchmark against how they shop for their own primary residence. However, a short-term rental operating at 60% annual occupancy welcomes 40 to 75 distinct travel groups every year. Every surface, textile, and appliance experiences compressed wear—equivalent to five years of light family use packed into twelve months.`,
          `Understanding this multiplier effect changes how you allocate launch capital. Instead of buying fragile decorative pieces or single-set linens, high-performing US hosts build their shopping list around standardized quantities, wipeable finishes, and easy-to-restock Amazon essentials that arrive within 48 hours anywhere in the country.`,
        ],
        list: {
          items: [
            "Size every purchase to maximum guest occupancy, including sleeper sofas and bunk rooms.",
            "Standardize models across rooms so cleaners never guess which part fits where.",
            "Keep a locked owner's closet stocked with 15–20% spare consumables and backups.",
          ],
        },
      },
      {
        heading: h2Sets[1],
        paragraphs: [
          `A reliable rule of thumb for ${item.cluster.replace(/-/g, " ")} is to map every item to your turnover workflow before placing orders. Ask your cleaner or co-host what slows down a typical 11:00 AM checkout to 3:00 PM check-in reset. Usually, bottlenecks come from insufficient linen backups, hard-to-clean clutter, or underpowered cleaning tools rather than square footage.`,
          `In addition, always audit what you already own before buying everything brand new. Functional solid-wood furniture, quality cookware, or extra storage bins you already have can be checked off in our Rental Setup Budget Calculator, freeing up cash to upgrade high-impact guest touchpoints like mattresses, smart locks, and fast Wi-Fi.`,
        ],
      },
      {
        heading: h2Sets[2],
        paragraphs: [
          `Not every category deserves luxury pricing. Guests rarely leave a 5-star review because you bought designer trash cans or boutique-brand baking sheets, yet they immediately notice uncomfortable beds, thin towels, dull knives, or unreliable Wi-Fi. Channel 65% of your ${item.cluster.replace(/-/g, " ")} budget into those core guest touchpoints and keep supporting accessories practical and uniform.`,
          `To avoid costly surprises, compare commercial-grade options from trusted hospitality lines like ${brands[0].brand} and ${brands[1].brand} before checkout. Spending slightly more for reinforced seams, scratch-resistant coatings, or sealed batteries typically doubles useful lifespan in active rentals.`,
        ],
      },
      {
        heading: h2Sets[3],
        paragraphs: [
          `Once your property goes live, schedule a 30-minute quarterly inventory audit every 90 days. Check wear patterns, test safety batteries, restock owner-closet backups, and replace stained or worn items before a guest mentions them in a public review. Setting aside 8% to 10% of gross rental revenue into an annual replacement reserve ensures your listing looks as crisp in year three as it did on launch day.`,
          `If you are ready to compare specific models and current US pricing, visit our dedicated buyer's guide linked below or run your room counts through our interactive calculator to generate a tailored USD shopping list.`,
        ],
      },
      {
        heading: `Turnover Logistics and Owner-Closet Backup Standards for ${item.cluster.replace(/-/g, " ")}`,
        paragraphs: [
          `Even the highest-rated gear fails if your housekeeping team cannot inspect, sanitize, and reset it within a standard four-hour turnaround window. Label every storage shelf inside your locked owner's closet with exact item counts and par levels so cleaners can report low inventory before you run out ahead of a holiday weekend.`,
          `In multi-bedroom US vacation homes, keeping two spare backup units for high-touch items—and documenting exact replacement SKUs in a shared spreadsheet—turns emergency mid-stay issues into a five-minute fix. That operational consistency protects your Superhost status, prevents costly last-minute local retail markups, and keeps guest satisfaction high year-round.`,
        ],
        list: {
          items: [
            `Document exact Amazon replacement links and dimensions for every ${kw} item in your host binder.`,
            `Verify backup quantities after every 10th checkout or peak holiday weekend.`,
            `Use our interactive Rental Setup Budget Calculator to subtract items you already own before ordering.`,
          ],
        },
      },
    ],
    dataTable: {
      caption: `US Vacation Rental Budget & Inventory Benchmarks (${item.cluster.replace(/-/g, " ")})`,
      headers: ["Property Size", "Max Guests", "Recommended Budget Tier", "Annual Spare Reserve"],
      rows: [
        ["Studio / 1BR Condo", "2–4 Guests", "$4,200 – $6,800 Total", "$350 – $550 / yr"],
        ["2BR Apartment", "4–6 Guests", "$7,400 – $11,500 Total", "$600 – $900 / yr"],
        ["3BR Family Home", "6–8 Guests", "$11,800 – $17,900 Total", "$950 – $1,400 / yr"],
        ["4BR–5BR Group Retreat", "10–14 Guests", "$18,500 – $29,000 Total", "$1,500 – $2,300 / yr"],
      ],
    },
    amazonRecommendation: {
      badge: "Host Essential Pick",
      title: `${brands[0].brand} Commercial Kit for ${item.cluster.replace(/-/g, " ")}`,
      subtitle: `Host-tested essentials engineered for ${brands[0].focus} in US short-term rentals.`,
      specs: [
        `Typical budget range: ${brands[0].tier}`,
        "Built for frequent turnovers and guest durability",
        "Fast US Amazon.com & EU Amazon.es delivery",
      ],
      queryUS: item.amazonProductFocus,
      queryES: item.amazonProductFocus,
      ctaLabel: "View Host Essentials on Amazon",
    },
    targetTransactionalSlug: item.targetTransactionalSlug,
    relatedSlugs: clusterSiblings.slice(0, 3).map((s) => s.slug),
    faqs: [
      {
        question: `What is the biggest mistake hosts make with ${kw}?`,
        answer: `Under-buying backups and choosing delicate residential finishes. Without spare sets in an owner's closet and durable wipeable materials, even minor guest spills can delay same-day check-ins.`,
      },
      {
        question: `How much should I reserve annually for replacements in this category?`,
        answer: `Plan an annual CapEx reserve of 8% to 10% of your initial furnishing cost to refresh high-wear textiles, consumables, and small hardware without hurting cash flow.`,
      },
      {
        question: `Can I use items I already own when setting up my rental?`,
        answer: `Yes—sturdy solid furniture, basic tools, and extra kitchenware you already own can save thousands at launch. Just make sure mattresses, linens, towels, and safety gear meet fresh commercial guest standards.`,
      },
    ],
  };

  article.wordCount = countWords(article);
  return article;
}

const args = process.argv.slice(2);
const limit = Number(args.find((a) => a.startsWith("--limit="))?.split("=")[1] || "25");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const pending = plan.filter((p) => p.status === "pending").slice(0, limit);

if (pending.length === 0) {
  console.log("ALL_DONE");
  process.exit(0);
}

const transSlugs = [];
for (const item of pending) {
  const siblings = plan.filter((p) => p.cluster === item.cluster && p.slug !== item.slug);
  const article =
    item.type === "transactional"
      ? buildTransactionalArticle(item, siblings)
      : buildInformationalArticle(item, siblings);

  fs.writeFileSync(path.join(ARTICLES_DIR, `${item.slug}.json`), JSON.stringify(article, null, 2));
  if (item.type === "transactional") transSlugs.push(item.slug);
}

console.log(`Generated ${pending.length} articles (${transSlugs.length} transactional, ${pending.length - transSlugs.length} informational).`);
console.log(`SLUGS=${pending.map((p) => p.slug).join(",")}`);
console.log(`TRANS_SLUGS=${transSlugs.join(",")}`);
