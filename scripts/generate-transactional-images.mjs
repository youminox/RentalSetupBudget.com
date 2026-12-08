#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const OUT_DIR = path.join(ROOT, "public", "images", "transactional");
const IMAGE_ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/rentalsetupbudget-images";
const MAX_BYTES = 100 * 1024; // Strictly < 100 KB

fs.mkdirSync(OUT_DIR, { recursive: true });
if (!fs.existsSync(USED_PROMPTS_PATH)) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify([], null, 2));
}

function loadJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function buildUniquePrompt(item, usedPrompts) {
  const brief = item.uniqueVisualBrief || {
    subject: item.amazonProductFocus,
    action: "styled cleanly inside a US vacation rental property",
    setting: "bright modern Airbnb guest room",
    lighting: "natural morning window daylight",
    palette: "crisp white, warm oak, sage green",
    cameraAngle: "eye-level three-quarter editorial shot",
  };

  const recentCombos = new Set(
    usedPrompts.slice(-30).map((u) => `${u.setting}|${u.lighting}|${u.cameraAngle}`)
  );
  let cameraAngle = brief.cameraAngle;
  if (recentCombos.has(`${brief.setting}|${brief.lighting}|${cameraAngle}`)) {
    cameraAngle = `${cameraAngle}, slightly wider environmental framing`;
  }

  const prompt = [
    `Realistic editorial interior photograph, ${cameraAngle}.`,
    `Subject: ${brief.subject} ${brief.action}.`,
    `Setting: ${brief.setting}.`,
    `Lighting: ${brief.lighting}. Color palette: ${brief.palette}.`,
    "Sharp focus, authentic textures, realistic hospitality photography, no text, no watermarks, no overlaid labels, no distorted letters, no AI plastic look.",
  ].join(" ");

  return { prompt, brief: { ...brief, cameraAngle } };
}

async function compressUnder100KB(rawBuffer, outFile) {
  const widths = [800, 720, 640, 560];
  const qualities = [72, 60, 50, 42, 35, 28];

  for (const width of widths) {
    for (const quality of qualities) {
      const buf = await sharp(rawBuffer)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toBuffer();
      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outFile, buf);
        const meta = await sharp(buf).metadata();
        return { bytes: buf.length, width: meta.width, height: meta.height };
      }
    }
  }
  throw new Error(`Could not compress ${outFile} below 100 KB`);
}

async function generateOne(item, usedPrompts) {
  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refusing image generation for non-transactional slug: ${item.slug}`);
  }

  const { prompt, brief } = buildUniquePrompt(item, usedPrompts);
  let data = null;
  let lastErr = null;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(IMAGE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, size: "1536x1024" }),
      });
      data = await res.json();
      if (res.ok && data?.ok && data?.b64_json) break;
      lastErr = new Error(`Image API failed for ${item.slug} (HTTP ${res.status}): ${data?.error || JSON.stringify(data)}`);
    } catch (e) {
      lastErr = e;
    }
    await new Promise((r) => setTimeout(r, attempt * 2000));
  }
  if (!data?.ok || !data?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const outFile = path.join(OUT_DIR, `${item.slug}.webp`);
  const stats = await compressUnder100KB(rawBuf, outFile);

  return {
    slug: item.slug,
    subject: brief.subject,
    action: brief.action,
    setting: brief.setting,
    lighting: brief.lighting,
    palette: brief.palette,
    cameraAngle: brief.cameraAngle,
    bytes: stats.bytes,
    width: stats.width,
    height: stats.height,
    createdAt: new Date().toISOString(),
  };
}

async function main() {
  const args = process.argv.slice(2);
  const slugFilter = args.find((a) => a.startsWith("--slug="))?.split("=")[1];
  const slugsArg = args.find((a) => a.startsWith("--slugs="))?.split("=")[1];
  const slugSet = slugsArg ? new Set(slugsArg.split(",").map((s) => s.trim()).filter(Boolean)) : null;
  const limitArg = Number(args.find((a) => a.startsWith("--limit="))?.split("=")[1] || "0");
  const concurrency = Math.max(1, Number(args.find((a) => a.startsWith("--concurrency="))?.split("=")[1] || "4"));

  const plan = loadJson(PLAN_PATH);
  const usedPrompts = loadJson(USED_PROMPTS_PATH);

  const candidates = plan.filter((item) => {
    if (item.type !== "transactional" || item.requiresImage !== true) return false;
    if (slugFilter && item.slug !== slugFilter) return false;
    if (slugSet && !slugSet.has(item.slug)) return false;
    const outFile = path.join(OUT_DIR, `${item.slug}.webp`);
    if (fs.existsSync(outFile) && fs.statSync(outFile).size < MAX_BYTES) return false;
    return true;
  });

  const batch = limitArg > 0 ? candidates.slice(0, limitArg) : candidates;
  if (batch.length === 0) {
    console.log("No pending transactional images to generate.");
    return;
  }

  console.log(`Generating ${batch.length} transactional images (< 100 KB, gpt-image-2.5-flare, quality: low, concurrency: ${concurrency})...`);

  let cursor = 0;
  async function worker() {
    while (cursor < batch.length) {
      const idx = cursor++;
      const item = batch[idx];
      const record = await generateOne(item, usedPrompts);
      usedPrompts.push(record);
      fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(usedPrompts, null, 2));
      console.log(`✓ ${item.slug}.webp -> ${(record.bytes / 1024).toFixed(1)} KB (${record.width}x${record.height})`);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, batch.length) }, () => worker()));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
