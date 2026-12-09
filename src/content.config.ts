import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// 好物開箱文：src/content/picks/*.md
const picks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/picks" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(), // 對應 src/data/site.ts 的 categories key
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    product: z.object({
      name: z.string(),
      brand: z.string().optional(),
      price: z.string().optional(), // 例如 "約 NT$1,290"
    }),
    youtubeId: z.string().optional(),
    cover: z.string().optional(), // 圖片網址或 /images/xxx.jpg；未填則用 YouTube 縮圖
    coverMobile: z.string().optional(), // 手機版封面（建議 4:3），有填才會切換
    coverAlt: z.string().optional(),
    socialImage: z.string().optional(), // 分享到社群用的 1200×630 圖；未填則用 cover
    verdict: z.string().optional(), // 一句話總結
    bestFor: z.array(z.string()).default([]),
    highlights: z.array(z.string()).default([]),
    cautions: z.array(z.string()).default([]),
    affiliate: z
      .object({
        label: z.string().default("前往蝦皮查看"),
        url: z.string().url(),
        checkedDate: z.coerce.date().optional(),
      })
      .optional(),
  }),
});

// YouTube 影片：src/content/videos/*.md
const videos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/videos" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
    pubDate: z.coerce.date(),
    format: z.enum(["short", "long"]).default("short"),
    relatedPick: z.string().optional(), // 對應開箱文檔名
    tags: z.array(z.string()).default([]),
  }),
});

// AI 知識：src/content/ai/*.md
const ai = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/ai" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    topic: z.string(), // 對應 src/data/site.ts 的 aiTopics key
    level: z.enum(["入門", "進階"]).default("入門"),
    cover: z.string().optional(), // 封面圖路徑，例如 /images/ai/xxx/cover.jpg（建議 16:9）
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// 生活指南：獨立於商品開箱與 AI 教學
const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: z.string().optional(),
    coverMobile: z.string().optional(),
    coverAlt: z.string().optional(),
    socialImage: z.string().optional(),
    quickFacts: z.array(z.object({ label: z.string(), value: z.string(), href: z.string() })).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { picks, videos, ai, guides };
