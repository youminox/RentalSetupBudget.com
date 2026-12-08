#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const slugsArg = process.argv.slice(2).find((a) => a.startsWith("--slugs="))?.split("=")[1] || "";
const slugSet = new Set(slugsArg.split(",").map((s) => s.trim()).filter(Boolean));

if (slugSet.size === 0) {
  console.error("Usage: node scripts/mark-batch-completed.mjs --slugs=a,b,c");
  process.exit(1);
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
let updated = 0;
for (const item of plan) {
  if (slugSet.has(item.slug) && item.status !== "completed") {
    item.status = "completed";
    updated++;
  }
}

fs.writeFileSync(PLAN_PATH, "[\n" + plan.map((r) => "  " + JSON.stringify(r)).join(",\n") + "\n]\n");
const completed = plan.filter((p) => p.status === "completed").length;
console.log(`✓ Marked ${updated} items completed. Total progress: ${completed}/${plan.length}`);
