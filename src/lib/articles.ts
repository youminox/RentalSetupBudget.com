import fs from "node:fs";
import path from "node:path";

export interface SeoPlanItem {
  id: number;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  title: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  targetWords: string;
  minWords: number;
  requiresImage: boolean;
  uniqueVisualBrief: {
    subject: string;
    action: string;
    setting: string;
    lighting: string;
    palette: string;
    cameraAngle: string;
  } | null;
  status: "pending" | "completed";
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  list?: { ordered?: boolean; items: string[] };
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface TransactionalProductReview {
  name: string;
  badge: string;
  bestFor: string;
  specs: string[];
  pros: string[];
  cons: string[];
  review: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceTier: string;
}

export interface ArticleData {
  id: number;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  updatedAt: string;
  readingTimeMinutes: number;
  wordCount: number;
  directAnswer: string;
  sections: ArticleSection[];
  dataTable?: ArticleTable;
  amazonRecommendation: {
    badge: string;
    title: string;
    subtitle: string;
    specs: string[];
    queryUS: string;
    queryES: string;
    ctaLabel: string;
  };
  targetTransactionalSlug: string;
  relatedSlugs: string[];
  faqs: ArticleFaq[];
  imagePath?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  products?: TransactionalProductReview[];
  buyingGuide?: {
    heading: string;
    paragraphs: string[];
  };
}

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

let cachedPlan: SeoPlanItem[] | null = null;

export function getSeoPlan(): SeoPlanItem[] {
  if (cachedPlan) return cachedPlan;
  if (!fs.existsSync(PLAN_PATH)) return [];
  cachedPlan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8")) as SeoPlanItem[];
  return cachedPlan;
}

export function getCompletedArticlesMeta(): SeoPlanItem[] {
  return getSeoPlan().filter((item) => {
    if (item.status !== "completed") return false;
    return fs.existsSync(path.join(ARTICLES_DIR, `${item.slug}.json`));
  });
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const file = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as ArticleData;
}

export function getCompletedArticlesByCluster(cluster: string): SeoPlanItem[] {
  return getCompletedArticlesMeta().filter((item) => item.cluster === cluster);
}

export function getFeaturedTransactionalArticles(limit = 6): ArticleData[] {
  const plan = getCompletedArticlesMeta().filter((a) => a.type === "transactional");
  const out: ArticleData[] = [];
  for (const item of plan.slice(0, limit)) {
    const art = getArticleBySlug(item.slug);
    if (art) out.push(art);
  }
  return out;
}

export function getFeaturedInformationalArticles(limit = 6): ArticleData[] {
  const plan = getCompletedArticlesMeta().filter((a) => a.type === "informational");
  const out: ArticleData[] = [];
  for (const item of plan.slice(0, limit)) {
    const art = getArticleBySlug(item.slug);
    if (art) out.push(art);
  }
  return out;
}
