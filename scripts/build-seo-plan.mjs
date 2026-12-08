#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
fs.mkdirSync(DATA_DIR, { recursive: true });

const SETTINGS = [
  "sunlit coastal Florida vacation condo",
  "modern Scottsdale desert Airbnb villa",
  "rustic Smoky Mountains timber cabin",
  "bright Austin urban short-term rental loft",
  "classic Charleston historic carriage house",
  "lakefront Tahoe cedar retreat",
  "minimalist Denver mountain-view apartment",
  "warm Savannah boutique guest suite",
  "clean Nashville music-district townhome",
  "airy San Diego beach-walk bungalow",
];

const LIGHTINGS = [
  "crisp morning window daylight",
  "warm late-afternoon golden sun",
  "soft diffused overcast natural light",
  "bright balanced architectural interior lighting",
  "gentle dusk warm ambient lamp glow",
];

const PALETTES = [
  "crisp white, sage green, warm oak",
  "sandstone beige, matte black, brushed brass",
  "coastal navy, linen ivory, driftwood gray",
  "terracotta accent, charcoal, natural walnut",
  "soft eucalyptus, slate, warm cream",
];

const ANGLES = [
  "eye-level three-quarter editorial shot",
  "slightly elevated 35-degree room overview",
  "tight horizontal lifestyle detail framing",
  "wide-angle corner architectural composition",
  "straight-on symmetrical interior framing",
];

const CLUSTER_CONFIGS = [
  {
    cluster: "bedroom-mattresses-linens",
    tCount: 100,
    iCount: 12,
    tItems: [
      { base: "hybrid-mattress", kw: "hybrid mattress", focus: "Hybrid coil and memory foam mattress", act: "dressed with crisp white linens on a sturdy bed frame" },
      { base: "memory-foam-mattress", kw: "cooling memory foam mattress", focus: "Cooling gel memory foam mattress", act: "positioned in a guest bedroom with breathable bedding" },
      { base: "mattress-encasement", kw: "waterproof mattress encasement", focus: "6-sided zippered waterproof mattress protector", act: "fitted tightly over a guest bed mattress" },
      { base: "mattress-topper", kw: "plush mattress topper", focus: "2-inch cooling mattress topper", act: "layered cleanly on a rental bed for extra comfort" },
      { base: "microfiber-sheet-set", kw: "deep pocket microfiber sheet set", focus: "Wrinkle-resistant deep-pocket microfiber sheets", act: "folded neatly at the foot of a freshly turned bed" },
      { base: "cotton-percale-sheets", kw: "cotton percale sheet set", focus: "Crisp 300-thread-count cotton percale sheets", act: "made up with hotel-style hospital corners" },
      { base: "hotel-pillows", kw: "gel fiber hotel pillows", focus: "Medium-firm hypoallergenic hotel pillows", act: "arranged in pairs with zippered protectors" },
      { base: "duvet-insert", kw: "all-season duvet insert", focus: "Box-stitched down-alternative duvet insert", act: "styled inside a crisp white duvet cover" },
      { base: "blackout-curtains", kw: "thermal blackout curtains", focus: "100% light-blocking thermal curtains", act: "hanging floor-to-ceiling over a bedroom window" },
      { base: "platform-bed-frame", kw: "heavy duty platform bed frame", focus: "No-squeak steel and wood platform bed frame", act: "anchoring a primary vacation rental bedroom" },
    ],
    tModifiers: [
      { tag: "king-size", label: "King Size" },
      { tag: "queen-size", label: "Queen Size" },
      { tag: "full-size", label: "Full Size" },
      { tag: "twin-xl-bunk", label: "Twin XL & Bunk Beds" },
      { tag: "budget-host", label: "Budget-Conscious Hosts" },
      { tag: "luxury-boutique", label: "Luxury Boutique Rentals" },
      { tag: "high-occupancy", label: "High-Occupancy Turnovers" },
      { tag: "pet-friendly", label: "Pet-Friendly Airbnbs" },
      { tag: "coastal-humid", label: "Humid Coastal Climates" },
      { tag: "bulk-multi-unit", label: "Multi-Unit Portfolios" },
    ],
    iTopics: [
      { slug: "how-many-sheet-sets-per-bed-airbnb", kw: "how many sheet sets per bed airbnb", title: "How Many Sheet Sets Should You Buy Per Bed for an Airbnb?" },
      { slug: "best-mattress-firmness-for-vacation-rentals", kw: "best mattress firmness vacation rental", title: "What Mattress Firmness Works Best for Vacation Rental Guests?" },
      { slug: "mattress-protector-vs-encasement-airbnb", kw: "mattress protector vs encasement airbnb", title: "Mattress Protector vs. Full Encasement: Which Protects Your Investment?" },
      { slug: "white-sheets-vs-colored-sheets-airbnb", kw: "white sheets vs colored sheets airbnb", title: "White vs. Colored Sheets in Short-Term Rentals: Stain & Cost Math" },
      { slug: "how-often-to-replace-airbnb-mattresses", kw: "how often replace airbnb mattress", title: "How Often Should Hosts Replace Mattresses and Pillows?" },
      { slug: "king-vs-two-twins-vacation-rental", kw: "king bed vs two twins vacation rental", title: "King Bed vs. Split Twins: Which Maximizes Rental Occupancy?" },
      { slug: "duvet-cover-vs-quilt-fast-turnover", kw: "duvet cover vs quilt airbnb turnover", title: "Duvet Covers vs. Washable Quilts: Cutting Bedroom Turnover Time" },
      { slug: "bedroom-setup-cost-breakdown-airbnb", kw: "airbnb bedroom setup cost breakdown", title: "Complete Cost Breakdown to Furnish One Airbnb Bedroom in the US" },
      { slug: "prevent-bed-bugs-vacation-rental", kw: "prevent bed bugs vacation rental", title: "How to Prevent Bed Bugs in Vacation Rentals Without Ruining Comfort" },
      { slug: "pillow-menu-and-count-per-bed", kw: "how many pillows per bed airbnb", title: "How Many Pillows Per Bed Should a Short-Term Rental Provide?" },
      { slug: "blackout-curtains-guest-review-impact", kw: "do blackout curtains improve airbnb reviews", title: "Why Blackout Curtains Are One of the Highest-ROI Bedroom Upgrades" },
      { slug: "linen-closet-organization-system", kw: "airbnb linen closet organization", title: "How to Organize a Turnover Linen Closet for Multiple Bed Sizes" },
    ],
  },
  {
    cluster: "bathroom-towels-amenities",
    tCount: 80,
    iCount: 10,
    tItems: [
      { base: "bath-towel-set", kw: "commercial bath towel set", focus: "Bleach-safe 600 GSM cotton bath towel set", act: "rolled neatly on a bathroom vanity shelf" },
      { base: "makeup-washcloths", kw: "black makeup remover washcloths", focus: "Embroidered dark makeup remover cloths", act: "stacked beside a bathroom sink" },
      { base: "waffle-bath-mat", kw: "quick dry bath mat", focus: "Non-slip waffle weave cotton bath mat", act: "placed cleanly beside a walk-in glass shower" },
      { base: "shower-dispenser", kw: "wall mounted shower dispenser", focus: "Refillable 3-chamber wall shower dispenser", act: "mounted on tiled shower wall" },
      { base: "hair-dryer", kw: "ionic hotel hair dryer", focus: "Compact folding ionic guest hair dryer", act: "displayed in a woven bathroom basket" },
      { base: "shower-curtain-liner", kw: "hotel waffle shower curtain", focus: "Snap-in fabric liner and waffle shower curtain", act: "hanging neatly in a bright guest bathroom" },
      { base: "bulk-toiletries", kw: "refillable gallon shampoo conditioner", focus: "Paraben-free gallon amenity refills", act: "arranged beside glass pump bottles" },
      { base: "bathroom-trash-can", kw: "slim stainless step trash can", focus: "Soft-close stainless steel bathroom bin", act: "tucked neatly next to a modern vanity" },
    ],
    tModifiers: [
      { tag: "bleach-safe-white", label: "Bleach-Safe White" },
      { tag: "quick-dry-humid", label: "Quick-Dry Humid Baths" },
      { tag: "family-6-guest", label: "6+ Guest Homes" },
      { tag: "studio-compact", label: "Compact Condo Baths" },
      { tag: "spa-boutique", label: "Spa-Grade Boutique" },
      { tag: "budget-pack", label: "Bulk Value Packs" },
      { tag: "zero-waste-refill", label: "Zero-Waste Refillable" },
      { tag: "hard-water-areas", label: "Hard-Water Markets" },
      { tag: "coastal-sand-proof", label: "Beach Rentals" },
      { tag: "superhost-standard", label: "Superhost Standard" },
    ],
    iTopics: [
      { slug: "how-many-towels-per-guest-airbnb", kw: "how many towels per guest airbnb", title: "How Many Bath Towels Should You Stock Per Guest in an Airbnb?" },
      { slug: "refillable-dispensers-vs-mini-toiletries", kw: "refillable dispensers vs mini toiletries airbnb", title: "Refillable Shower Dispensers vs. Travel-Size Toiletries: Annual Cost" },
      { slug: "prevent-makeup-stains-on-white-towels", kw: "prevent makeup stains white towels airbnb", title: "How to Stop Makeup Stains From Ruining Your White Bath Towels" },
      { slug: "bathroom-setup-cost-vacation-rental", kw: "cost to stock airbnb bathroom", title: "How Much Does It Cost to Stock an Airbnb Bathroom From Scratch?" },
      { slug: "pool-towels-vs-bath-towels-separation", kw: "pool towels vs bath towels airbnb", title: "Why Separate Pool Towels Save Hundreds in Bath Linen Replacement" },
      { slug: "best-gsm-weight-for-rental-towels", kw: "best gsm bath towels vacation rental", title: "500 vs. 600 vs. 700 GSM Towels: Best Balance of Plushness and Drying Speed" },
      { slug: "essential-bathroom-amenities-checklist", kw: "airbnb bathroom amenities checklist", title: "The Complete Airbnb Bathroom Amenities Checklist Guests Expect" },
      { slug: "mold-free-shower-curtains-and-mats", kw: "prevent mildew shower curtain rental", title: "How to Keep Rental Shower Curtains and Bath Mats Mildew-Free" },
      { slug: "toilet-paper-and-soap-consumption-math", kw: "how much toilet paper to stock airbnb", title: "Calculating Monthly Toilet Paper, Soap, and Paper Goods per Guest Night" },
      { slug: "hair-dryer-and-mirror-placement-tips", kw: "airbnb bathroom hair dryer placement", title: "Smart Bathroom Vanity Setup: Mirrors, Outlets, and Hair Dryer Storage" },
    ],
  },
  {
    cluster: "kitchen-cookware-appliances",
    tCount: 110,
    iCount: 12,
    tItems: [
      { base: "cookware-set", kw: "scratch resistant cookware set", focus: "Hard-anodized nonstick & stainless pots and pans", act: "arranged neatly on a gas range" },
      { base: "knife-block-set", kw: "dishwasher safe knife block", focus: "Forged stainless steel knife block with sharpener", act: "sitting on a quartz kitchen counter" },
      { base: "dinnerware-set", kw: "chip resistant dinnerware set", focus: "Corelle or porcelain 12-person dinnerware", act: "stacked cleanly in an open kitchen cabinet" },
      { base: "dual-coffee-maker", kw: "dual drip and pod coffee maker", focus: "Carafe + single-serve pod coffee station", act: "set up with mugs on a coffee bar" },
      { base: "electric-kettle", kw: "stainless steel electric kettle", focus: "Auto-shutoff 1.7L stainless electric kettle", act: "positioned beside tea canisters" },
      { base: "toaster-oven", kw: "4-slice stainless toaster", focus: "Wide-slot 4-slice stainless steel toaster", act: "placed on a bright kitchen countertop" },
      { base: "blender-food-prep", kw: "countertop blender", focus: "High-powered glass-jar kitchen blender", act: "ready on a vacation kitchen island" },
      { base: "baking-sheet-set", kw: "heavy gauge baking sheets", focus: "Aluminized steel baking sheets and roasting pan", act: "displayed on a butcher-block counter" },
      { base: "utensil-crock-set", kw: "silicone kitchen utensil set", focus: "Heat-resistant silicone cooking utensils", act: "held upright in a ceramic counter crock" },
      { base: "flatware-silverware", kw: "heavyweight 18/10 flatware set", focus: "45-piece service-for-8 stainless flatware", act: "organized in a bamboo drawer tray" },
      { base: "food-storage-containers", kw: "glass food storage containers", focus: "Leakproof borosilicate glass leftover containers", act: "stacked neatly on a pantry shelf" },
    ],
    tModifiers: [
      { tag: "induction-ready", label: "Induction-Ready Kitchens" },
      { tag: "studio-kitchenette", label: "Studio Kitchenettes" },
      { tag: "service-for-8", label: "6–8 Guest Homes" },
      { tag: "service-for-12", label: "10–12 Guest Homes" },
      { tag: "dishwasher-safe", label: "Dishwasher-Safe Durability" },
      { tag: "budget-starter", label: "Budget Starter Kits" },
      { tag: "chef-cabin", label: "Gourmet Mountain Cabins" },
      { tag: "scratch-proof", label: "Scratch-Proof Nonstick" },
      { tag: "compact-condo", label: "Compact Condo Storage" },
      { tag: "superhost-favorite", label: "Superhost Favorites" },
    ],
    iTopics: [
      { slug: "complete-airbnb-kitchen-inventory-checklist", kw: "airbnb kitchen inventory checklist", title: "The Complete Airbnb Kitchen Inventory Checklist by Guest Capacity" },
      { slug: "how-much-to-budget-for-rental-kitchen", kw: "cost to stock airbnb kitchen", title: "How Much Does It Cost to Equip a Vacation Rental Kitchen?" },
      { slug: "keurig-vs-drip-coffee-maker-airbnb", kw: "keurig vs drip coffee maker airbnb", title: "Keurig vs. Drip Coffee Maker vs. Dual Brewer: What Guests Prefer" },
      { slug: "nonstick-vs-stainless-steel-pans-rentals", kw: "nonstick vs stainless steel pans airbnb", title: "Nonstick vs. Stainless Steel Cookware in Rentals: Lifespan Comparison" },
      { slug: "how-many-plates-cups-per-guest-airbnb", kw: "how many plates cups per guest airbnb", title: "How Many Plates, Bowls, and Glasses Should You Stock Per Guest?" },
      { slug: "glassware-vs-unbreakable-drinkware", kw: "glassware vs unbreakable cups rental", title: "Real Glassware vs. Shatterproof Drinkware Around Pools and Patios" },
      { slug: "pantry-staples-to-provide-in-airbnb", kw: "pantry staples to provide airbnb", title: "Which Cooking Oils, Spices, and Pantry Staples Should Hosts Stock?" },
      { slug: "dishwasher-detergent-pods-vs-liquid", kw: "dishwasher pods vs liquid airbnb", title: "Dishwasher Pods vs. Gel: Preventing Clutter and Sink Leaks" },
      { slug: "sharp-knives-safety-and-maintenance", kw: "best kitchen knives maintenance airbnb", title: "Keeping Vacation Rental Kitchen Knives Sharp Without High Replacement Costs" },
      { slug: "kitchenette-essentials-studio-airbnb", kw: "studio airbnb kitchenette essentials", title: "How to Equip a Studio Airbnb Kitchenette Without a Full Stove" },
      { slug: "trash-bag-and-recycling-station-setup", kw: "airbnb kitchen trash recycling setup", title: "Setting Up Foolproof Kitchen Trash and Recycling Stations for Guests" },
      { slug: "avoid-cheap-kitchen-appliances-mistakes", kw: "kitchen setup mistakes airbnb hosts", title: "7 Cheap Kitchen Purchases That Break Within 6 Months of Hosting" },
    ],
  },
  {
    cluster: "living-room-furniture-decor",
    tCount: 80,
    iCount: 10,
    tItems: [
      { base: "sleeper-sofa", kw: "performance fabric sleeper sofa", focus: "Queen pull-out sleeper sofa in stain-resistant weave", act: "anchoring a bright vacation living room" },
      { base: "washable-area-rug", kw: "machine washable area rug", focus: "Low-pile 8x10 machine-washable area rug", act: "laid under a modern coffee table" },
      { base: "storage-coffee-table", kw: "lift top storage coffee table", focus: "Solid wood or metal-frame coffee table", act: "styled with coasters and a welcome book" },
      { base: "accent-armchair", kw: "faux leather accent chair", focus: "Wipeable faux-leather barrel accent chair", act: "angled beside a sunlit reading corner" },
      { base: "throw-blankets", kw: "washable waffle throw blanket", focus: "Heavyweight cotton waffle throw blankets", act: "draped neatly over a sofa arm" },
      { base: "tv-media-console", kw: "solid wood tv console", focus: "65-inch media console with cord management", act: "positioned beneath a wall-mounted TV" },
      { base: "dining-table-set", kw: "extendable dining table set", focus: "Scratch-resistant 6-to-8-seat dining table", act: "set in an open-concept dining area" },
      { base: "floor-table-lamps", kw: "warm led floor lamp", focus: "Weighted-base dimmable floor lamp", act: "illuminating a cozy living room corner" },
    ],
    tModifiers: [
      { tag: "pet-friendly-stain-proof", label: "Pet-Friendly & Stain-Proof" },
      { tag: "small-condo-layout", label: "Small Condo Layouts" },
      { tag: "family-8-seating", label: "Large Family Seating" },
      { tag: "modern-farmhouse", label: "Modern Farmhouse" },
      { tag: "coastal-lightweight", label: "Coastal Light Neutrals" },
      { tag: "budget-durable", label: "Budget Durable Picks" },
      { tag: "kid-safe-rounded", label: "Kid-Safe Rounded Edges" },
      { tag: "mountain-lodge", label: "Mountain Lodge Style" },
      { tag: "easy-wipe-upholstery", label: "Easy-Wipe Upholstery" },
      { tag: "quick-ship-prime", label: "Fast-Delivery Picks" },
    ],
    iTopics: [
      { slug: "sleeper-sofa-vs-air-mattress-airbnb", kw: "sleeper sofa vs air mattress airbnb", title: "Sleeper Sofa vs. High-Rise Air Mattress: Guest Comfort & ROI" },
      { slug: "how-much-to-furnish-airbnb-living-room", kw: "cost to furnish airbnb living room", title: "How Much Does It Cost to Furnish a Vacation Rental Living Room?" },
      { slug: "best-sofa-fabrics-for-vacation-rentals", kw: "best sofa fabric vacation rental", title: "Performance Velvet vs. Faux Leather vs. Microfiber for Rental Sofas" },
      { slug: "washable-rugs-worth-it-for-airbnb", kw: "are washable rugs worth it airbnb", title: "Are Machine-Washable Rugs Worth It for High-Traffic Airbnbs?" },
      { slug: "dining-seating-capacity-rule-for-hosts", kw: "dining table seating capacity airbnb", title: "The Seating Rule: Why Dining Chairs Must Match Max Guest Capacity" },
      { slug: "decor-mistakes-that-slow-down-cleaners", kw: "airbnb decor mistakes cleaning", title: "Living Room Decor Mistakes That Add 30 Minutes to Every Turnover" },
      { slug: "choosing-stain-resistant-paint-and-trim", kw: "best interior paint finish airbnb", title: "Eggshell vs. Satin Paint: Protecting Rental Walls From Luggage Scuffs" },
      { slug: "lighting-temperature-for-listing-photos", kw: "best light bulb kelvin airbnb photos", title: "2700K vs. 3000K LED Bulbs: Making Your Living Room Pop in Photos" },
      { slug: "durable-coffee-tables-no-glass-tops", kw: "why avoid glass coffee tables airbnb", title: "Why Glass Coffee Tables Hurt Guest Safety and Cleaning Speed" },
      { slug: "cord-concealment-and-wall-protection", kw: "hide tv cords airbnb wall", title: "Clean Cable Management and Wall Guards for Rental Living Rooms" },
    ],
  },
  {
    cluster: "cleaning-laundry-turnover",
    tCount: 90,
    iCount: 11,
    tItems: [
      { base: "cordless-stick-vacuum", kw: "cordless stick vacuum", focus: "Anti-tangle cordless stick vacuum with dual battery", act: "docked neatly inside a utility closet" },
      { base: "steam-mop", kw: "hard floor steam mop", focus: "Fast-heating sanitizing steam mop", act: "gliding across sealed hardwood and tile floors" },
      { base: "upright-carpet-vacuum", kw: "bagless upright vacuum", focus: "HEPA sealed upright pet vacuum", act: "standing ready beside carpeted stairs" },
      { base: "spot-carpet-cleaner", kw: "portable upholstery spot cleaner", focus: "Heated portable carpet and sofa stain extractor", act: "positioned next to a fabric sofa" },
      { base: "laundry-sorter-hamper", kw: "rolling 3-bag laundry sorter", focus: "Heavy-duty rolling 3-compartment laundry cart", act: "organizing whites and towels in a laundry room" },
      { base: "iron-and-steamer", kw: "handheld garment steamer", focus: "Compact vertical garment steamer and mini board", act: "stored on a closet shelf" },
      { base: "cleaning-caddy-kit", kw: "housekeeping cleaning caddy", focus: "Partitioned turnover cleaning caddy with microfiber", act: "stocked with labeled spray bottles" },
      { base: "stain-remover-bulk", kw: "oxygen stain remover bulk", focus: "Commercial enzyme & oxygen laundry stain treatment", act: "placed beside a front-load washer" },
      { base: "robot-vacuum", kw: "self emptying robot vacuum", focus: "LiDAR mapping self-emptying robot vacuum", act: "docked under a console table" },
    ],
    tModifiers: [
      { tag: "pet-hair-heavy", label: "Pet Hair & Shedding" },
      { tag: "hardwood-tile-floors", label: "Hardwood & Tile Floors" },
      { tag: "plush-carpet-homes", label: "Carpeted Homes" },
      { tag: "same-day-turnovers", label: "4-Hour Same-Day Turnovers" },
      { tag: "beach-sand-cleanup", label: "Beach Sand Cleanup" },
      { tag: "budget-cleaner-kit", label: "Budget Cleaner Kits" },
      { tag: "multi-story-houses", label: "Multi-Story Houses" },
      { tag: "compact-closet", label: "Small Utility Closets" },
      { tag: "hypoallergenic-hepa", label: "HEPA Allergy Control" },
      { tag: "commercial-grade", label: "Commercial Housekeeping" },
    ],
    iTopics: [
      { slug: "airbnb-turnover-cleaning-supply-checklist", kw: "airbnb cleaning supplies checklist", title: "The Complete Airbnb Turnover Cleaning Supply Checklist for Hosts" },
      { slug: "should-hosts-provide-cleaning-supplies-for-guests", kw: "cleaning supplies for airbnb guests", title: "Which Cleaning Supplies Should Be Visible to Guests vs. Locked Away?" },
      { slug: "cordless-stick-vs-upright-vacuum-airbnb", kw: "cordless vs upright vacuum airbnb", title: "Cordless Stick vs. Upright Vacuum: Which Cuts Cleaner Labor Time?" },
      { slug: "how-to-remove-wine-coffee-stains-fast", kw: "remove wine coffee stains airbnb linens", title: "Fast Stain-Removal Protocol for Wine, Coffee, and Sunscreen on Linens" },
      { slug: "in-unit-washer-dryer-roi-airbnb", kw: "washer dryer roi vacation rental", title: "Does an In-Unit Washer and Dryer Pay for Itself in Higher Bookings?" },
      { slug: "color-coded-microfiber-cloth-system", kw: "color coded microfiber cloths housekeeping", title: "Color-Coded Microfiber Cloths: Preventing Bathroom-to-Kitchen Cross-Contamination" },
      { slug: "steam-mop-vs-spin-mop-rental-floors", kw: "steam mop vs spin mop rental", title: "Steam Mop vs. Spin Mop: Best Floor Care for LVP, Tile, and Hardwood" },
      { slug: "estimating-annual-laundry-and-supply-cost", kw: "airbnb cleaning supply cost per month", title: "Monthly Consumable Budget: Detergent, Trash Bags, and Stain Removers" },
      { slug: "owner-closet-lock-cleaning-inventory", kw: "airbnb owner closet inventory", title: "What to Stock Inside Your Locked Owner's Closet for Emergency Turnovers" },
      { slug: "pet-friendly-cleaning-kit-essentials", kw: "pet friendly airbnb cleaning kit", title: "Extra Cleaning Tools Every Pet-Friendly Vacation Rental Needs" },
      { slug: "preventing-lint-and-dryer-fire-hazards", kw: "airbnb dryer lint trap maintenance", title: "Laundry Room Safety: Dryer Vent Cleaning Schedules for High-Volume Rentals" },
    ],
  },
  {
    cluster: "smart-locks-security-wifi",
    tCount: 80,
    iCount: 10,
    tItems: [
      { base: "wifi-smart-deadbolt", kw: "wifi smart lock deadbolt", focus: "Built-in Wi-Fi keypad deadbolt with auto-codes", act: "installed on a sunlit front entry door" },
      { base: "keypad-lever-lock", kw: "keyless keypad door lever", focus: "Weatherproof backlit keypad entry lever", act: "mounted on an interior owner's closet door" },
      { base: "mesh-wifi-system", kw: "whole home mesh wifi 6", focus: "Tri-band Wi-Fi 6/6E mesh router 3-pack", act: "placed cleanly on a hallway shelf" },
      { base: "video-doorbell", kw: "wired smart video doorbell", focus: "Wide-angle 2K exterior smart video doorbell", act: "mounted beside an entry porch light" },
      { base: "noise-decibel-monitor", kw: "privacy safe noise monitor", focus: "Camera-free decibel & occupancy sensor", act: "plugged neatly into a living room outlet" },
      { base: "smart-thermostat", kw: "remote lockable smart thermostat", focus: "App-controlled smart thermostat with temp limits", act: "mounted on a neutral hallway wall" },
      { base: "exterior-floodlight-cam", kw: "exterior driveway floodlight camera", focus: "Motion-activated LED floodlight security cam", act: "mounted above a vacation home driveway" },
      { base: "backup-key-lockbox", kw: "heavy duty wall key lockbox", focus: "Shackle-free wall-mounted backup key safe", act: "secured discreetly beside a side gate" },
    ],
    tModifiers: [
      { tag: "airbnb-auto-sync", label: "Airbnb Auto-Code Sync" },
      { tag: "no-hub-required", label: "No-Hub Direct Wi-Fi" },
      { tag: "coastal-salt-air", label: "Coastal Salt-Air Rated" },
      { tag: "cold-winter-battery", label: "Sub-Zero Winter Climates" },
      { tag: "3000-sqft-homes", label: "Large 3,000+ Sq Ft Homes" },
      { tag: "condo-hoa-friendly", label: "HOA & Condo Compliant" },
      { tag: "rural-cabin-wifi", label: "Rural Cabins & Starlink" },
      { tag: "budget-smart-home", label: "Budget Smart Setup" },
      { tag: "commercial-grade-ansi", label: "ANSI Grade 1 Commercial" },
      { tag: "multi-door-access", label: "Multi-Door Properties" },
    ],
    iTopics: [
      { slug: "smart-lock-vs-lockbox-for-airbnb", kw: "smart lock vs lockbox airbnb", title: "Smart Wi-Fi Lock vs. Mechanical Lockbox: Security and Guest Reviews" },
      { slug: "how-automated-airbnb-door-codes-work", kw: "automated airbnb door codes", title: "How Automated Guest PIN Codes Work With Airbnb and Smart Locks" },
      { slug: "airbnb-exterior-camera-and-noise-rules", kw: "airbnb camera and noise monitor rules", title: "US Privacy Rules for Exterior Cameras and Noise Monitors in Rentals" },
      { slug: "how-much-wifi-speed-do-airbnb-guests-need", kw: "wifi speed needed for airbnb", title: "How Much Internet Speed and Mesh Coverage Does a Vacation Rental Need?" },
      { slug: "smart-thermostat-savings-vacation-rental", kw: "smart thermostat savings airbnb", title: "How Smart Thermostats Prevent $300+ Monthly HVAC Waste Between Stays" },
      { slug: "what-happens-if-smart-lock-battery-dies", kw: "smart lock battery dies airbnb", title: "Backup Access Plan: What to Do When a Smart Lock Battery Dies" },
      { slug: "qr-code-wifi-sign-best-practices", kw: "airbnb wifi qr code sign", title: "Setting Up Foolproof Guest Wi-Fi QR Codes and Separate Guest Networks" },
      { slug: "smart-home-tech-budget-for-str", kw: "smart home tech budget airbnb", title: "How Much to Budget for Smart Locks, Wi-Fi, and Thermostats" },
      { slug: "cold-weather-smart-lock-battery-tips", kw: "cold weather smart lock batteries", title: "Lithium vs. Alkaline Batteries in Exterior Smart Locks During Winter" },
      { slug: "preventing-parties-with-privacy-safe-tech", kw: "prevent airbnb parties noise monitor", title: "Using Decibel Monitors and Occupancy Alerts Without Violating Guest Privacy" },
    ],
  },
  {
    cluster: "safety-compliance-essentials",
    tCount: 60,
    iCount: 9,
    tItems: [
      { base: "smoke-co-combo-alarm", kw: "interconnected smoke and co detector", focus: "10-year sealed battery smoke & CO combo alarm", act: "mounted cleanly on a bedroom hallway ceiling" },
      { base: "kitchen-fire-extinguisher", kw: "compact kitchen fire extinguisher", focus: "UL-rated ABC dry chemical fire extinguisher", act: "mounted inside a visible kitchen cabinet" },
      { base: "fire-blanket-pouch", kw: "emergency fiberglass fire blanket", focus: "Quick-pull wall-mounted fiberglass fire blanket", act: "hanging beside a rental kitchen stove" },
      { base: "first-aid-kit", kw: "wall mountable first aid kit", focus: "200-piece OSHA-style guest first-aid kit", act: "stored in a clearly labeled hall closet" },
      { base: "plug-in-nightlights", kw: "dusk to dawn led nightlight", focus: "Auto-sensing warm LED hallway nightlights", act: "plugged into a low hallway outlet" },
      { base: "water-leak-sensor", kw: "wifi water leak detector", focus: "Smart under-sink & water-heater leak alarm", act: "placed beneath a kitchen sink trap" },
    ],
    tModifiers: [
      { tag: "10-year-battery", label: "10-Year Sealed Battery" },
      { tag: "wireless-interconnect", label: "Wireless Interconnected" },
      { tag: "multi-bedroom-pack", label: "Multi-Bedroom 4–6 Packs" },
      { tag: "gas-stove-homes", label: "Gas-Appliance Homes" },
      { tag: "family-childproof", label: "Family & Toddler Safe" },
      { tag: "coastal-pool-homes", label: "Pool & Waterfront Homes" },
      { tag: "strata-hoa-code", label: "HOA & City Permit Ready" },
      { tag: "budget-compliance", label: "Budget Code Compliance" },
      { tag: "hearing-impaired-strobe", label: "Strobe & Voice Alert" },
      { tag: "smart-app-alerts", label: "Remote App Alerts" },
    ],
    iTopics: [
      { slug: "us-airbnb-fire-safety-checklist", kw: "airbnb fire safety checklist usa", title: "US Vacation Rental Fire & Carbon Monoxide Safety Checklist" },
      { slug: "where-to-place-smoke-and-co-detectors", kw: "where to place smoke co detectors rental", title: "Exact Placement Rules for Smoke and CO Alarms in Short-Term Rentals" },
      { slug: "fire-blanket-vs-extinguisher-kitchen", kw: "fire blanket vs fire extinguisher airbnb", title: "Fire Blanket vs. ABC Extinguisher: What Every Rental Kitchen Needs" },
      { slug: "water-leak-sensors-save-thousands", kw: "water leak sensors vacation rental", title: "How $25 Wi-Fi Water Leak Sensors Prevent $10,000 Rental Floods" },
      { slug: "childproofing-extras-that-boost-bookings", kw: "childproofing airbnb essentials", title: "Outlet Covers, Nightlights, and Stair Gates: Safe Family Hosting" },
      { slug: "emergency-info-card-for-guests", kw: "airbnb emergency information sheet", title: "What Must Be on Your Printed Guest Emergency & Breaker Panel Card" },
      { slug: "str-insurance-safety-requirements", kw: "short term rental insurance safety requirements", title: "Safety Equipment Required by Most US Short-Term Rental Insurers" },
      { slug: "first-aid-kit-restocking-checklist", kw: "airbnb first aid kit checklist", title: "What to Stock (and Avoid) in a Vacation Rental First-Aid Kit" },
      { slug: "safety-budget-for-new-hosts", kw: "cost of safety equipment airbnb", title: "How Much Does Full Code-Ready Safety Gear Cost for a 3BR Rental?" },
    ],
  },
  {
    cluster: "outdoor-patio-recreation",
    tCount: 75,
    iCount: 8,
    tItems: [
      { base: "patio-dining-set", kw: "all weather patio dining set", focus: "Powder-coated aluminum 6-person patio dining set", act: "arranged on a sunlit backyard deck" },
      { base: "propane-bbq-grill", kw: "3-burner propane gas grill", focus: "Stainless 3-burner propane grill with cover", act: "stationed on a stone patio beside prep space" },
      { base: "smokeless-fire-pit", kw: "stainless smokeless fire pit", focus: "Double-wall stainless steel smokeless fire pit", act: "centered among Adirondack chairs" },
      { base: "adirondack-chairs", kw: "hdpe polywood adirondack chairs", focus: "Fade-proof HDPE outdoor Adirondack chairs", act: "angled toward a scenic mountain view" },
      { base: "beach-gear-bundle", kw: "backpack beach chairs and umbrella", focus: "4-pack aluminum backpack beach chairs + anchor umbrella", act: "lined up cleanly in a garage rack" },
      { base: "pool-beach-towels", kw: "oversized striped pool towels", focus: "Cabana-striped quick-dry cotton pool towels", act: "folded neatly in a woven patio basket" },
      { base: "outdoor-string-lights", kw: "shatterproof patio bistro lights", focus: "Commercial-grade LED Edison string lights", act: "strung warmly above a wooden pergola" },
      { base: "yard-games-cornhole", kw: "weatherproof cornhole board set", focus: "Solid wood or composite tournament cornhole set", act: "set up on a manicured lawn" },
    ],
    tModifiers: [
      { tag: "coastal-rust-proof", label: "Salt-Air Rust-Proof" },
      { tag: "small-balcony", label: "Condo Balconies" },
      { tag: "large-family-deck", label: "8+ Guest Decks" },
      { tag: "mountain-snow-rated", label: "Mountain & Snow Rated" },
      { tag: "desert-uv-resistant", label: "Desert UV-Resistant" },
      { tag: "zero-maintenance-hdpe", label: "Zero-Maintenance HDPE" },
      { tag: "budget-curb-appeal", label: "Budget Curb Appeal" },
      { tag: "poolside-quick-dry", label: "Poolside Quick-Dry" },
      { tag: "wind-resistant", label: "High-Wind Patios" },
      { tag: "resort-backyard", label: "Resort-Style Backyards" },
    ],
    iTopics: [
      { slug: "outdoor-amenities-highest-nightly-rate-roi", kw: "outdoor amenities increase airbnb rate", title: "Which Outdoor Amenities Actually Raise Your Airbnb Nightly Rate?" },
      { slug: "propane-vs-charcoal-grill-rentals", kw: "propane vs charcoal grill airbnb", title: "Propane vs. Charcoal Grill for Vacation Rentals: Safety & Upkeep" },
      { slug: "hdpe-poly-wood-vs-wicker-patio-furniture", kw: "polywood vs wicker patio furniture rental", title: "HDPE Poly Lumber vs. Resin Wicker: Lifespan in Full Sun" },
      { slug: "fire-pit-safety-and-insurance-rules", kw: "airbnb fire pit safety rules", title: "Fire Pit Placement, Spark Screens, and Insurance Rules for Hosts" },
      { slug: "how-much-to-budget-for-patio-setup", kw: "cost to furnish airbnb patio", title: "How Much Should You Budget to Furnish a Rental Patio or Deck?" },
      { slug: "beach-gear-storage-and-rinse-station", kw: "airbnb beach gear organization", title: "Organizing Beach Chairs, Coolers, and Sand Rinse Stations" },
      { slug: "outdoor-lighting-for-evening-listing-photos", kw: "patio string lights airbnb photos", title: "How Bistro String Lights Transform Twilight Listing Photos" },
      { slug: "low-maintenance-yard-games-for-guests", kw: "best yard games for airbnb guests", title: "Durable Yard Games That Survive Heavy Guest Use Without Lost Pieces" },
    ],
  },
  {
    cluster: "workspace-entertainment-tech",
    tCount: 65,
    iCount: 8,
    tItems: [
      { base: "remote-work-desk", kw: "compact writing desk for bedroom", focus: "47-inch scratch-resistant remote work desk", act: "positioned near a bright window outlet" },
      { base: "ergonomic-desk-chair", kw: "mesh ergonomic office chair", focus: "Breathable lumbar-support task chair", act: "tucked cleanly under a bedroom desk" },
      { base: "smart-tv-4k", kw: "55 inch 4k roku smart tv", focus: "55-inch 4K Smart TV with guest-mode auto-logout", act: "mounted flat on a living room wall" },
      { base: "bedside-charging-station", kw: "multi port usb c nightstand charger", focus: "6-port USB-C & AC bedside power hub", act: "resting on a solid wood nightstand" },
      { base: "compact-soundbar", kw: "hdmi arc tv soundbar", focus: "2.1 channel Bluetooth & HDMI ARC soundbar", act: "centered cleanly beneath a mounted TV" },
      { base: "board-game-bundle", kw: "family board game bundle", focus: "Classic strategy and party board game collection", act: "stacked neatly inside a media credenza" },
      { base: "full-motion-tv-mount", kw: "heavy duty tilting tv wall mount", focus: "UL-listed articulating 32–75 inch TV mount", act: "supporting a flatscreen in a bedroom" },
    ],
    tModifiers: [
      { tag: "digital-nomad-ready", label: "Digital Nomad Ready" },
      { tag: "bedroom-nook-compact", label: "Compact Bedroom Nooks" },
      { tag: "43-inch-bedroom", label: "43-Inch Bedroom TVs" },
      { tag: "65-inch-living-room", label: "65-Inch Living Room TVs" },
      { tag: "budget-tech-setup", label: "Budget Tech Setup" },
      { tag: "family-game-room", label: "Family Game Rooms" },
      { tag: "universal-usb-c", label: "Universal USB-C Ready" },
      { tag: "anti-theft-cable", label: "Cord-Locked Host Setup" },
      { tag: "minimalist-aesthetic", label: "Minimalist Aesthetic" },
      { tag: "remote-work-retreat", label: "Remote-Work Retreats" },
    ],
    iTopics: [
      { slug: "setting-up-airbnb-guest-mode-on-smart-tvs", kw: "airbnb guest mode smart tv", title: "Roku Guest Mode vs. Fire TV: Auto-Logging Out Guests After Checkout" },
      { slug: "remote-work-setup-checklist-for-hosts", kw: "airbnb dedicated workspace checklist", title: "What Airbnb Requires to List a Dedicated Workspace (and Boost Weekday Bookings)" },
      { slug: "how-many-tvs-should-a-vacation-rental-have", kw: "how many tvs in airbnb", title: "Living Room Only vs. Every Bedroom: How Many TVs Should You Install?" },
      { slug: "bedside-charging-convenience-guests-love", kw: "airbnb bedside charging outlets", title: "Why Bedside USB-C Charging Hubs Eliminate Common 4-Star Complaints" },
      { slug: "ergonomic-chair-vs-dining-chair-workspace", kw: "desk chair for airbnb workspace", title: "Dedicated Task Chair vs. Accent Chair: ROI for 7+ Night Stays" },
      { slug: "best-board-games-without-tiny-pieces", kw: "best board games for airbnb", title: "10 Crowd-Pleasing Board Games With Minimal Pieces to Lose" },
      { slug: "hdmi-and-remote-control-labeling-tips", kw: "simple tv remote airbnb guests", title: "Preventing 'TV Doesn't Work' Calls With Single-Remote Setups" },
      { slug: "workspace-and-tv-budget-breakdown", kw: "cost of tv and desk setup airbnb", title: "How Much to Budget for Smart TVs and Workstations in a 2BR–4BR Home" },
    ],
  },
  {
    cluster: "property-setup-budgets-kits",
    tCount: 60,
    iCount: 10,
    tItems: [
      { base: "studio-starter-bundle", kw: "studio airbnb furnishing essentials kit", focus: "Complete studio apartment launch essentials", act: "arranged across a cohesive open-plan studio" },
      { base: "owner-closet-shelving", kw: "heavy duty steel storage shelving", focus: "5-tier NSF steel wire shelving with lockable bins", act: "organizing bulk linens in an owner closet" },
      { base: "welcome-book-binder", kw: "customizable house manual binder", focus: "Laminated house manual & acrylic QR frame", act: "displayed on an entryway console table" },
      { base: "luggage-racks", kw: "folding chrome luggage rack", focus: "Heavy-duty folding suitcase stand with lower shelf", act: "placed neatly in a guest bedroom corner" },
      { base: "entryway-bench-hooks", kw: "entryway coat rack shoe bench", focus: "Mudroom storage bench with heavy-duty wall hooks", act: "anchoring a clean vacation rental foyer" },
      { base: "label-maker-inventory", kw: "housekeeping label maker kit", focus: "Thermal label maker for cabinets & breaker panels", act: "labeling kitchen drawers and light switches" },
    ],
    tModifiers: [
      { tag: "studio-1br", label: "Studio & 1BR Condos" },
      { tag: "2br-apartment", label: "2BR Apartments" },
      { tag: "3br-family-home", label: "3BR Family Homes" },
      { tag: "4br-vacation-house", label: "4BR Vacation Houses" },
      { tag: "5br-group-lodge", label: "5BR+ Group Lodges" },
      { tag: "budget-launch", label: "Budget Launch Under $5K" },
      { tag: "superhost-standard", label: "Superhost Standard" },
      { tag: "boutique-designer", label: "Boutique Designer Tier" },
      { tag: "remote-self-managed", label: "Remote Self-Managed" },
      { tag: "co-host-ready", label: "Co-Host & Cleaner Ready" },
    ],
    iTopics: [
      { slug: "how-much-does-it-cost-to-furnish-a-2-bedroom-airbnb", kw: "how much to furnish 2 bedroom airbnb", title: "How Much Does It Cost to Furnish a 2-Bedroom Airbnb in the US?" },
      { slug: "studio-vs-1br-airbnb-setup-budget", kw: "cost to furnish studio 1br airbnb", title: "Studio vs. 1-Bedroom Vacation Rental Setup Budget Breakdown" },
      { slug: "3-bedroom-vacation-home-setup-cost", kw: "cost to furnish 3 bedroom airbnb", title: "Complete 3-Bedroom Vacation Home Furnishing Budget ($11K–$18K)" },
      { slug: "4-to-5-bedroom-str-furnishing-budget", kw: "cost to furnish 4 bedroom airbnb", title: "Furnishing a 4- to 5-Bedroom Group Rental: Room-by-Room Budget" },
      { slug: "using-existing-furniture-vs-buying-new", kw: "using existing furniture in airbnb", title: "Using Furniture You Already Own vs. Buying New: Where to Save & Where to Upgrade" },
      { slug: "airbnb-startup-tax-deductions-section-179", kw: "airbnb furnishing tax deductions usa", title: "How US Hosts Track Setup Receipts for Depreciation and Startup Deductions" },
      { slug: "4-week-airbnb-launch-shopping-timeline", kw: "airbnb furnishing timeline checklist", title: "4-Week Ordering & Assembly Timeline Before Your First Guest Check-In" },
      { slug: "luggage-racks-save-bedspreads-and-walls", kw: "why airbnb needs luggage racks", title: "Why Folding Luggage Racks Prevent Dirty Bedding and Scuffed Walls" },
      { slug: "buffer-budget-for-shipping-assembly-and-spares", kw: "airbnb setup contingency budget", title: "Why You Need a 12% Contingency Buffer for Spares, Hardware, and Shipping" },
      { slug: "annual-replacement-reserve-for-str-hosts", kw: "airbnb furniture replacement budget", title: "Annual CapEx Reserve: Budgeting 8–10% for Linen and Gear Replacement" },
    ],
  },
];

const plan = [];
let id = 1;

for (const cfg of CLUSTER_CONFIGS) {
  const clusterTransSlugs = [];

  // Build exact tCount transactional items with 0% overlap
  let tBuilt = 0;
  for (let mIdx = 0; mIdx < cfg.tModifiers.length && tBuilt < cfg.tCount; mIdx++) {
    for (let iIdx = 0; iIdx < cfg.tItems.length && tBuilt < cfg.tCount; iIdx++) {
      const item = cfg.tItems[iIdx];
      const mod = cfg.tModifiers[mIdx];
      const slug = `best-${item.base}-for-${mod.tag}`;
      const primaryKeyword = `best ${item.kw} for ${mod.label.toLowerCase()}`;
      const title = `Best ${item.kw.replace(/\b\w/g, (c) => c.toUpperCase())} for ${mod.label} (Host Buyer's Guide)`;

      clusterTransSlugs.push(slug);
      plan.push({
        id: id++,
        type: "transactional",
        cluster: cfg.cluster,
        slug,
        primaryKeyword,
        searchIntentSummary: `Commercial buyer's guide comparing top ${item.kw} models tailored for ${mod.label.toLowerCase()} in US vacation rentals.`,
        title,
        targetTransactionalSlug: slug,
        amazonProductFocus: `${item.focus} (${mod.label})`,
        targetWords: "1200-1800",
        minWords: 1100,
        requiresImage: true,
        uniqueVisualBrief: {
          subject: `${item.focus} (${mod.label.toLowerCase()})`,
          action: item.act,
          setting: SETTINGS[(id + mIdx) % SETTINGS.length],
          lighting: LIGHTINGS[(id + iIdx) % LIGHTINGS.length],
          palette: PALETTES[(id + mIdx + iIdx) % PALETTES.length],
          cameraAngle: ANGLES[(id * 3 + mIdx) % ANGLES.length],
        },
        status: "pending",
      });
      tBuilt++;
    }
  }

  // Build exact iCount informational items
  for (let idx = 0; idx < cfg.iCount; idx++) {
    const topic = cfg.iTopics[idx];
    const targetTransSlug = clusterTransSlugs[idx % clusterTransSlugs.length];
    plan.push({
      id: id++,
      type: "informational",
      cluster: cfg.cluster,
      slug: topic.slug,
      primaryKeyword: topic.kw,
      searchIntentSummary: `Educational host guide answering "${topic.title}" with USD cost math, tables, and practical STR setup advice.`,
      title: topic.title,
      targetTransactionalSlug: targetTransSlug,
      amazonProductFocus: `Essential ${cfg.cluster.replace(/-/g, " ")} kit for US hosts`,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
      status: "pending",
    });
  }
}

const outPath = path.join(DATA_DIR, "seo-plan.json");
const lines = plan.map((row) => "  " + JSON.stringify(row));
fs.writeFileSync(outPath, "[\n" + lines.join(",\n") + "\n]\n");

const usedPromptsPath = path.join(DATA_DIR, "used-image-prompts.json");
if (!fs.existsSync(usedPromptsPath)) {
  fs.writeFileSync(usedPromptsPath, "[]\n");
}

console.log(`Generated ${plan.length} entries (${plan.filter((p) => p.type === "transactional").length} transactional, ${plan.filter((p) => p.type === "informational").length} informational) -> ${outPath}`);
