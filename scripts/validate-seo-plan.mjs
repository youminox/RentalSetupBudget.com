#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const transactional = plan.filter((p) => p.type === "transactional");
const informational = plan.filter((p) => p.type === "informational");

const errors = [];

if (transactional.length !== 800) {
  errors.push(`Expected 800 transactional entries, got ${transactional.length}`);
}
if (informational.length !== 100) {
  errors.push(`Expected 100 informational entries, got ${informational.length}`);
}
if (plan.length !== 900) {
  errors.push(`Expected 900 total entries, got ${plan.length}`);
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kwNorm = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kwNorm)) errors.push(`Duplicate primaryKeyword: ${kwNorm}`);
  keywords.add(kwNorm);

  const titleNorm = item.title.toLowerCase().trim();
  if (titles.has(titleNorm)) errors.push(`Duplicate title: ${titleNorm}`);
  titles.add(titleNorm);

  if (item.type === "informational") {
    if (item.requiresImage !== false) errors.push(`Informational must have requiresImage: false (${item.slug})`);
    if (item.uniqueVisualBrief !== null) errors.push(`Informational must have uniqueVisualBrief: null (${item.slug})`);
    if (item.minWords < 850) errors.push(`Informational minWords < 850 (${item.slug})`);
  } else {
    if (item.requiresImage !== true) errors.push(`Transactional must have requiresImage: true (${item.slug})`);
    if (!item.uniqueVisualBrief) errors.push(`Transactional missing uniqueVisualBrief (${item.slug})`);
    if (item.minWords < 1100) errors.push(`Transactional minWords < 1100 (${item.slug})`);
  }
}

for (const item of informational) {
  if (!slugs.has(item.targetTransactionalSlug)) {
    errors.push(`Invalid targetTransactionalSlug "${item.targetTransactionalSlug}" on ${item.slug}`);
  }
}

if (errors.length > 0) {
  console.error(`SEO Plan validation failed (${errors.length} errors):\n` + errors.slice(0, 20).join("\n"));
  process.exit(1);
}

console.log(`✓ SEO Plan valid: ${plan.length} total (${transactional.length} transactional, ${informational.length} informational), 0 duplicates, 0 cannibalization.`);
