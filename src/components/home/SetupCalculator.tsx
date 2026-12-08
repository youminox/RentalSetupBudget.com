"use client";

import { useMemo, useState } from "react";
import { buildDynamicAmazonSearchUrl, detectUserAmazonRegion } from "@/lib/amazon";

type BedType = "King" | "Queen" | "Full" | "Twin Pair" | "Bunk";
type FinishTier = "budget" | "standard" | "boutique";

interface LineItem {
  id: string;
  room: "Bedroom & Linens" | "Bathroom" | "Kitchen & Dining" | "Living Room" | "Cleaning & Turnover" | "Smart Locks & Safety";
  name: string;
  qty: number;
  unitCost: number;
  amazonQueryUS: string;
  amazonQueryES: string;
}

const TIER_MULTIPLIER: Record<FinishTier, { label: string; mult: number; desc: string }> = {
  budget: {
    label: "Budget Starter",
    mult: 0.78,
    desc: "Clean, durable basics for fast break-even",
  },
  standard: {
    label: "Superhost Standard",
    mult: 1.0,
    desc: "Commercial-grade comfort & 5-star reviews",
  },
  boutique: {
    label: "Boutique Luxury",
    mult: 1.45,
    desc: "Premium hybrid mattresses, hotel robes & designer finishes",
  },
};

const BED_BASE_COST: Record<BedType, number> = {
  King: 620,
  Queen: 490,
  Full: 410,
  "Twin Pair": 540,
  Bunk: 580,
};

export default function SetupCalculator() {
  const [bedrooms, setBedrooms] = useState<number>(2);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [guests, setGuests] = useState<number>(6);
  const [tier, setTier] = useState<FinishTier>("standard");
  const [beds, setBeds] = useState<BedType[]>(["King", "Queen", "Queen", "Twin Pair", "Full"]);
  const [hasSleeperSofa, setHasSleeperSofa] = useState<boolean>(true);
  const [ownedIds, setOwnedIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const activeBeds = beds.slice(0, Math.max(1, bedrooms));
  const totalBedCount = activeBeds.length + (hasSleeperSofa ? 1 : 0);
  const mult = TIER_MULTIPLIER[tier].mult;
  const region = typeof window !== "undefined" ? detectUserAmazonRegion() : "US";

  const items: LineItem[] = useMemo(() => {
    const mattressTotal = activeBeds.reduce((sum, b) => sum + Math.round(BED_BASE_COST[b] * mult), 0);
    const avgMattressUnit = Math.round(mattressTotal / activeBeds.length);

    return [
      {
        id: "mattresses",
        room: "Bedroom & Linens",
        name: `Hybrid Mattresses (${activeBeds.join(", ")})`,
        qty: activeBeds.length,
        unitCost: avgMattressUnit,
        amazonQueryUS: "hybrid mattress in a box queen king medium firm",
        amazonQueryES: "colchon viscoelastico muelles ensacados",
      },
      {
        id: "protectors",
        room: "Bedroom & Linens",
        name: "6-Sided Waterproof Mattress Encasements",
        qty: totalBedCount,
        unitCost: Math.round(34 * mult),
        amazonQueryUS: "zippered waterproof mattress encasement",
        amazonQueryES: "funda colchon impermeable cremallera",
      },
      {
        id: "sheets",
        room: "Bedroom & Linens",
        name: "Sheet Sets (3x rotation per bed)",
        qty: totalBedCount * 3,
        unitCost: Math.round(36 * mult),
        amazonQueryUS: "hotel luxury bed sheet set deep pocket white",
        amazonQueryES: "juego sabanas blanco hotel microfibra",
      },
      {
        id: "pillows",
        room: "Bedroom & Linens",
        name: "Hotel Pillows + Zippered Protectors (4/bed)",
        qty: totalBedCount * 4,
        unitCost: Math.round(22 * mult),
        amazonQueryUS: "hotel gel pillows pack zippered protector",
        amazonQueryES: "almohadas viscoelastica pack funda protectora",
      },
      {
        id: "blackout",
        room: "Bedroom & Linens",
        name: "Blackout Curtains & Rods (per bedroom)",
        qty: Math.max(1, bedrooms),
        unitCost: Math.round(68 * mult),
        amazonQueryUS: "blackout curtains bedroom rod set",
        amazonQueryES: "cortinas opacas dormitorio barra",
      },
      {
        id: "towels",
        room: "Bathroom",
        name: "Bath Towel, Hand Towel & Washcloth Sets (2.5x/guest)",
        qty: Math.ceil(guests * 2.5),
        unitCost: Math.round(28 * mult),
        amazonQueryUS: "white hotel bath towel set bulk",
        amazonQueryES: "juego toallas bano blanco hotel",
      },
      {
        id: "bathmats",
        room: "Bathroom",
        name: "Quick-Dry Bath Mats, Shower Curtains & Dispensers",
        qty: bathrooms,
        unitCost: Math.round(75 * mult),
        amazonQueryUS: "bath mat waffle shower curtain refillable dispenser",
        amazonQueryES: "alfombrilla bano cortina ducha dispensador",
      },
      {
        id: "cookware",
        room: "Kitchen & Dining",
        name: "Nonstick & Stainless Cookware + Knife Block Set",
        qty: 1,
        unitCost: Math.round(210 * mult),
        amazonQueryUS: "nonstick cookware pots pans knife block set",
        amazonQueryES: "bateria cocina sartenes juego cuchillos",
      },
      {
        id: "dinnerware",
        room: "Kitchen & Dining",
        name: `Dinnerware, Glassware & Flatware (${guests * 2} place settings)`,
        qty: 1,
        unitCost: Math.round((95 + guests * 14) * mult),
        amazonQueryUS: "chip resistant dinnerware set service for 12",
        amazonQueryES: "vajilla completa porcelana cuberteria",
      },
      {
        id: "coffee",
        room: "Kitchen & Dining",
        name: "Dual Coffee Station (Drip + Pod) & Electric Kettle",
        qty: 1,
        unitCost: Math.round(135 * mult),
        amazonQueryUS: "dual coffee maker carafe pod electric kettle",
        amazonQueryES: "cafetera goteo capsulas hervidor agua",
      },
      {
        id: "sofa",
        room: "Living Room",
        name: hasSleeperSofa ? "Performance-Fabric Sleeper Sofa" : "Stain-Resistant Living Room Sofa",
        qty: 1,
        unitCost: Math.round((hasSleeperSofa ? 980 : 760) * mult),
        amazonQueryUS: "sleeper sofa sectional stain resistant",
        amazonQueryES: "sofa cama tela antimanchas",
      },
      {
        id: "rug-tv",
        room: "Living Room",
        name: "Washable Area Rug + 55\" 4K Smart TV & Mount",
        qty: 1,
        unitCost: Math.round(520 * mult),
        amazonQueryUS: "washable area rug 8x10 55 inch smart tv",
        amazonQueryES: "alfombra lavable salon smart tv 55",
      },
      {
        id: "vacuum",
        room: "Cleaning & Turnover",
        name: "Cordless Stick Vacuum + Steam Mop + Turnover Caddy",
        qty: 1,
        unitCost: Math.round(265 * mult),
        amazonQueryUS: "Shark cordless stick vacuum steam mop",
        amazonQueryES: "aspiradora escoba sin cable mopa vapor",
      },
      {
        id: "smartlock",
        room: "Smart Locks & Safety",
        name: "Wi-Fi Smart Keypad Deadbolt + Mesh Wi-Fi Router",
        qty: 1,
        unitCost: Math.round(340 * mult),
        amazonQueryUS: "Schlage Encode smart wifi deadbolt mesh router",
        amazonQueryES: "cerradura inteligente wifi teclado router mesh",
      },
      {
        id: "safety",
        room: "Smart Locks & Safety",
        name: "Smoke/CO Alarms, Fire Extinguisher & First-Aid Kit",
        qty: Math.max(2, bedrooms + 1),
        unitCost: Math.round(48 * mult),
        amazonQueryUS: "smoke carbon monoxide detector fire extinguisher first aid",
        amazonQueryES: "detector humo monoxido extintor botiquin",
      },
    ];
  }, [activeBeds, bedrooms, bathrooms, guests, hasSleeperSofa, mult, totalBedCount]);

  const grossTotal = useMemo(
    () => items.reduce((sum, it) => sum + it.qty * it.unitCost, 0),
    [items]
  );

  const ownedSavings = useMemo(
    () => items.reduce((sum, it) => (ownedIds[it.id] ? sum + it.qty * it.unitCost : sum), 0),
    [items, ownedIds]
  );

  const netBudget = grossTotal - ownedSavings;

  const toggleOwned = (id: string) => {
    setOwnedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopySummary = async () => {
    const lines = [
      `RentalSetupBudget.com Estimate (${bedrooms === 0 ? "Studio" : `${bedrooms}BR`} / ${bathrooms}BA, ${guests} guests, ${TIER_MULTIPLIER[tier].label})`,
      `Gross Setup Cost: $${grossTotal.toLocaleString()}`,
      `Already Owned Credit: -$${ownedSavings.toLocaleString()}`,
      `Net Cash Needed: $${netBudget.toLocaleString()}`,
      "",
      "Shopping List:",
      ...items
        .filter((i) => !ownedIds[i.id])
        .map((i) => `- [${i.room}] ${i.name} x${i.qty}: $${(i.qty * i.unitCost).toLocaleString()}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // noop
    }
  };

  return (
    <section id="calculator" className="wrap py-14 sm:py-20">
      <div className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-xl sm:p-10">
        <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow">Interactive USD Cost Planner</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-rsbink sm:text-3xl">
              Vacation Rental Room-by-Room Setup Budget Calculator
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
              Configure your bedrooms, bed sizes, and guest capacity. Check off items you already own to see your exact remaining USD investment and Amazon shopping list.
            </p>
          </div>
          <div className="rounded-2xl bg-rsbink px-6 py-4 text-white shadow-md">
            <p className="text-[11px] font-bold uppercase tracking-wider text-rsbamber">
              Remaining Setup Budget
            </p>
            <p className="mt-0.5 font-display text-3xl font-extrabold">
              ${netBudget.toLocaleString()}
            </p>
            <p className="text-xs text-slate-300">
              Gross: ${grossTotal.toLocaleString()} · Owned credit: -${ownedSavings.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="grid grid-cols-3 gap-3">
              <label className="block rounded-2xl border border-[var(--line)] bg-rsbmist/50 p-3">
                <span className="block text-[11px] font-bold uppercase text-rsbdeep">Bedrooms</span>
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  className="mt-1 w-full bg-transparent font-display text-lg font-extrabold text-rsbink focus:outline-none"
                >
                  <option value={0}>Studio</option>
                  <option value={1}>1 BR</option>
                  <option value={2}>2 BR</option>
                  <option value={3}>3 BR</option>
                  <option value={4}>4 BR</option>
                  <option value={5}>5 BR</option>
                </select>
              </label>

              <label className="block rounded-2xl border border-[var(--line)] bg-rsbmist/50 p-3">
                <span className="block text-[11px] font-bold uppercase text-rsbdeep">Bathrooms</span>
                <select
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  className="mt-1 w-full bg-transparent font-display text-lg font-extrabold text-rsbink focus:outline-none"
                >
                  <option value={1}>1 BA</option>
                  <option value={2}>2 BA</option>
                  <option value={3}>3 BA</option>
                  <option value={4}>4 BA</option>
                </select>
              </label>

              <label className="block rounded-2xl border border-[var(--line)] bg-rsbmist/50 p-3">
                <span className="block text-[11px] font-bold uppercase text-rsbdeep">Max Guests</span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="mt-1 w-full bg-transparent font-display text-lg font-extrabold text-rsbink focus:outline-none"
                >
                  {[2, 4, 6, 8, 10, 12, 14].map((g) => (
                    <option key={g} value={g}>
                      {g} Guests
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Bed size per bedroom */}
            <div className="rounded-2xl border border-[var(--line)] p-4">
              <p className="font-display text-xs font-bold uppercase tracking-wider text-rsbdeep">
                Bed Size by Bedroom
              </p>
              <div className="mt-3 space-y-2">
                {activeBeds.map((b, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-rsbink">
                      {bedrooms === 0 ? "Main Sleep Area" : `Bedroom ${idx + 1}`}
                    </span>
                    <select
                      value={b}
                      onChange={(e) => {
                        const next = [...beds];
                        next[idx] = e.target.value as BedType;
                        setBeds(next);
                      }}
                      className="rounded-lg border border-[var(--line)] px-3 py-1 text-xs font-bold text-rsbink"
                    >
                      <option value="King">King</option>
                      <option value="Queen">Queen</option>
                      <option value="Full">Full</option>
                      <option value="Twin Pair">Twin Pair (2x)</option>
                      <option value="Bunk">Bunk Bed</option>
                    </select>
                  </div>
                ))}
              </div>
              <label className="mt-3 flex items-center gap-2 border-t border-[var(--line)] pt-3 text-xs font-semibold text-rsbink cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasSleeperSofa}
                  onChange={(e) => setHasSleeperSofa(e.target.checked)}
                  className="h-4 w-4 accent-rsbemerald"
                />
                Include living room sleeper sofa (+1 bed set)
              </label>
            </div>

            {/* Finish Tier */}
            <div className="rounded-2xl border border-[var(--line)] p-4">
              <p className="font-display text-xs font-bold uppercase tracking-wider text-rsbdeep">
                Furnishing Tier
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {(Object.keys(TIER_MULTIPLIER) as FinishTier[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`rounded-xl border px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                      tier === t
                        ? "border-rsbemerald bg-rsbemerald text-white"
                        : "border-[var(--line)] bg-white text-rsbink hover:bg-rsbmist"
                    }`}
                  >
                    <span className="block font-display font-bold">{TIER_MULTIPLIER[t].label}</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[var(--muted)]">{TIER_MULTIPLIER[tier].desc}</p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button type="button" onClick={handleCopySummary} className="btn btn-primary text-xs">
                {copied ? "✓ Copied Budget List" : "Copy Shopping List"}
              </button>
              <button
                type="button"
                onClick={() => setOwnedIds({})}
                className="btn btn-ghost text-xs"
              >
                Reset Owned Items
              </button>
            </div>
          </div>

          {/* Room-by-Room Interactive Checklist */}
          <div className="lg:col-span-7">
            <div className="overflow-x-auto rounded-2xl border border-[var(--line)]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--line)] bg-rsbmist">
                    <th className="px-3 py-3 font-display text-[11px] font-bold uppercase text-rsbdeep">
                      Own?
                    </th>
                    <th className="px-3 py-3 font-display text-[11px] font-bold uppercase text-rsbdeep">
                      Item &amp; Room
                    </th>
                    <th className="px-3 py-3 font-display text-[11px] font-bold uppercase text-rsbdeep">
                      Qty
                    </th>
                    <th className="px-3 py-3 font-display text-[11px] font-bold uppercase text-rsbdeep">
                      Est. USD
                    </th>
                    <th className="px-3 py-3 font-display text-[11px] font-bold uppercase text-rsbdeep">
                      Shop
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {items.map((item) => {
                    const isOwned = Boolean(ownedIds[item.id]);
                    const lineTotal = item.qty * item.unitCost;
                    const href = buildDynamicAmazonSearchUrl(item.amazonQueryUS, item.amazonQueryES, region);
                    return (
                      <tr key={item.id} className={isOwned ? "bg-slate-50 opacity-60" : "bg-white"}>
                        <td className="px-3 py-2.5">
                          <input
                            type="checkbox"
                            checked={isOwned}
                            onChange={() => toggleOwned(item.id)}
                            aria-label={`Mark ${item.name} as already owned`}
                            className="h-4 w-4 accent-rsbemerald cursor-pointer"
                          />
                        </td>
                        <td className="px-3 py-2.5">
                          <span className={`block font-semibold ${isOwned ? "line-through text-[var(--muted)]" : "text-rsbink"}`}>
                            {item.name}
                          </span>
                          <span className="text-[11px] text-[var(--muted)]">{item.room}</span>
                        </td>
                        <td className="px-3 py-2.5 font-semibold text-rsbink">x{item.qty}</td>
                        <td className="px-3 py-2.5 font-display font-bold text-rsbink">
                          ${lineTotal.toLocaleString()}
                        </td>
                        <td className="px-3 py-2.5">
                          <a
                            href={href}
                            target="_blank"
                            rel="nofollow sponsored noopener noreferrer"
                            className="inline-block rounded-full bg-rsbamber/20 px-2.5 py-1 text-[11px] font-bold text-[#92400e] hover:bg-rsbamber hover:text-white transition-colors"
                          >
                            Amazon →
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
