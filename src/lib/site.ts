export const SITE_NAME = "RentalSetupBudget";
export const SITE_DOMAIN = "RentalSetupBudget.com";
export const SITE_URL = "https://rentalsetupbudget.com";
export const SITE_EMAIL = "info@charlielingan.com";
export const SITE_OWNER = "CARLOS EDEN LINGAN BORJA";
export const SITE_LOCATION = "Lima, Peru";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  eyebrow: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "bedroom-mattresses-linens",
    name: "Bedroom Mattresses, Protectors & Linens",
    shortName: "Bedrooms & Linens",
    eyebrow: "Sleep & Turnover",
    description:
      "Commercial-grade mattresses, waterproof encasements, 3-set sheet rotation math, blackout curtains, and pillows built for high-occupancy US vacation rentals.",
  },
  {
    slug: "bathroom-towels-amenities",
    name: "Bathroom Towels, Mats & Guest Amenities",
    shortName: "Bath & Towels",
    eyebrow: "5-Star Bath",
    description:
      "Bleach-resistant bath towel sets, quick-dry bath mats, refillable shower dispensers, hair dryers, and hotel-style vanity kits for Airbnb and Vrbo hosts.",
  },
  {
    slug: "kitchen-cookware-appliances",
    name: "Kitchen Cookware, Dining & Small Appliances",
    shortName: "Kitchen & Dining",
    eyebrow: "Culinary Essentials",
    description:
      "Scratch-resistant cookware sets, durable dinnerware, Keurig and drip coffee stations, knife blocks, and full kitchen inventory checklists by guest capacity.",
  },
  {
    slug: "living-room-furniture-decor",
    name: "Living Room Furniture, Rugs & Lighting",
    shortName: "Living Room",
    eyebrow: "High-Traffic Comfort",
    description:
      "Sleeper sofas, washable area rugs, durable coffee tables, accent lighting, and stain-resistant upholstery engineered for family and group stays.",
  },
  {
    slug: "cleaning-laundry-turnover",
    name: "Cleaning Vacuums, Laundry & Turnover Kits",
    shortName: "Cleaning & Laundry",
    eyebrow: "Fast Turnovers",
    description:
      "Cordless stick vacuums, steam mops, laundry hampers, stain-removal kits, and housekeeping supply caddies that cut turnover time between guests.",
  },
  {
    slug: "smart-locks-security-wifi",
    name: "Smart Locks, Mesh Wi-Fi & Exterior Security",
    shortName: "Smart Locks & Wi-Fi",
    eyebrow: "Keyless Access",
    description:
      "Keypad deadbolts with automated Airbnb code sync, whole-home mesh Wi-Fi systems, privacy-safe noise monitors, and exterior smart doorbells.",
  },
  {
    slug: "safety-compliance-essentials",
    name: "Fire Safety, First Aid & STR Compliance",
    shortName: "Safety & Compliance",
    eyebrow: "Code & Insurance",
    description:
      "Interconnected smoke and CO detectors, kitchen fire extinguishers, fire blankets, first-aid kits, lockboxes, and host liability essentials.",
  },
  {
    slug: "outdoor-patio-recreation",
    name: "Outdoor Patio, Grills & Beach/Pool Gear",
    shortName: "Outdoor & Patio",
    eyebrow: "Curb Appeal",
    description:
      "Weatherproof patio dining sets, propane and charcoal grills, fire pits, beach chairs, pool towels, and family yard games that boost nightly rates.",
  },
  {
    slug: "workspace-entertainment-tech",
    name: "Remote Workstations, Smart TVs & Charging",
    shortName: "Work & Entertainment",
    eyebrow: "Guest Tech",
    description:
      "Ergonomic remote-work desks, 4K Roku/Fire Smart TVs, multi-device bedside charging stations, and soundbars for digital-nomad bookings.",
  },
  {
    slug: "property-setup-budgets-kits",
    name: "Property Setup Budgets & Room-by-Room Kits",
    shortName: "Full Property Budgets",
    eyebrow: "Total ROI Planning",
    description:
      "Complete startup budget breakdowns from Studio condos to 5-bedroom vacation homes, owner-closet storage systems, and cost-per-room benchmarks.",
  },
];

export const CLUSTER_MAP = Object.fromEntries(CLUSTERS.map((c) => [c.slug, c]));

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_DOMAIN,
  url: `${SITE_URL}/`,
  email: SITE_EMAIL,
  founder: { "@id": `${SITE_URL}/#owner` },
};

export const personLd = {
  "@type": "Person",
  "@id": `${SITE_URL}/#owner`,
  name: "Carlos Eden Lingan Borja",
  alternateName: "Charlie Lingan",
  url: "https://charlielingan.com",
  sameAs: ["https://charlielingan.com"],
  email: SITE_EMAIL,
  homeLocation: {
    "@type": "Place",
    name: SITE_LOCATION,
  },
};
