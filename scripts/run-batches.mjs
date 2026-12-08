#!/usr/bin/env node
import { execSync } from "node:child_process";

const args = process.argv.slice(2);
const maxBatches = Number(args.find((a) => a.startsWith("--max-batches="))?.split("=")[1] || "100");
const concurrency = Number(args.find((a) => a.startsWith("--concurrency="))?.split("=")[1] || "8");

for (let b = 1; b <= maxBatches; b++) {
  console.log(`\n=== BATCH ${b} ===`);
  const out = execSync("node scripts/generate-batch.mjs --limit=25", { encoding: "utf8" });
  console.log(out.trim());
  if (out.includes("ALL_DONE")) {
    console.log("All 900 articles are generated and completed!");
    break;
  }

  const slugsMatch = out.match(/^SLUGS=(.+)$/m);
  const transMatch = out.match(/^TRANS_SLUGS=(.*)$/m);
  const allSlugs = slugsMatch?.[1]?.trim() || "";
  const transSlugs = transMatch?.[1]?.trim() || "";

  if (transSlugs) {
    execSync(`node scripts/generate-transactional-images.mjs --slugs="${transSlugs}" --concurrency=${concurrency}`, {
      stdio: "inherit",
    });
  }

  if (allSlugs) {
    execSync(`node scripts/mark-batch-completed.mjs --slugs="${allSlugs}"`, {
      stdio: "inherit",
    });
  }

  execSync("node scripts/audit-content.mjs", { stdio: "inherit" });
}
