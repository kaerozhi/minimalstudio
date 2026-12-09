// src/content.config.ts — Content Layer API (Astro 5+/7)
// 迁移自旧 src/content/config.ts (legacy content collections API, Astro 6 起移除)
// 注意：glob loader 的 entry.id = 相对 base 的文件路径去扩展名（旧 API 的 slug 同义）
// dot 开头的 .md（Obsidian 草稿）默认被 glob 排除，与旧行为一致
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const baseSchema = {
  title: z.string(),
  description: z.string().max(256).optional(),
  date: z.coerce.date(),
  photos: z.array(z.string()).optional(),
  tags: z.array(z.string()).default([]),
  categories: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  toc: z.boolean().default(false),
  series: z.string().optional(),
  /** 系列内集数顺序（系列分集用；不填则回退按 date 排序） */
  seriesOrder: z.number().optional(),
  /** 视频地址（系列分集 / 视频类项目用） */
  video: z.string().optional(),
  /** 视频封面（首屏可作 poster） */
  poster: z.string().optional(),
};

const blog = defineCollection({
  loader: glob({ pattern: ['**/[^_]*.{md,mdx}', '!**/.*'], base: './src/content/blog' }),
  schema: z.object({
    ...baseSchema,
    author: z.string().default('Kaero Zhi'),
    link: z.string().optional(),
  }),
});

const design = defineCollection({
  loader: glob({ pattern: ['**/[^_]*.{md,mdx}', '!**/.*'], base: './src/content/design' }),
  schema: z.object({
    ...baseSchema,
    client: z.string(),
    color: z.string(),
    visit: z.string().optional(),
  }),
});

const photography = defineCollection({
  loader: glob({ pattern: ['**/[^_]*.{md,mdx}', '!**/.*'], base: './src/content/photography' }),
  schema: z.object(baseSchema),
});

const writing = defineCollection({
  loader: glob({ pattern: ['**/[^_]*.{md,mdx}', '!**/.*'], base: './src/content/writing' }),
  schema: z.object(baseSchema),
});

/**
 * 系列集合：一个系列 = 一个文件夹
 *   src/content/series/美人无事图卷/_总览.md   ← 系列 meta
 *   src/content/series/美人无事图卷/第一集.md  ← 分集
 * 文件名以 _ 开头的会在这里被 glob 排除，所以系列 meta 用「与文件夹同名」的方式：
 *   src/content/series/美人无事图卷/美人无事图卷.md
 */
const series = defineCollection({
  loader: glob({ pattern: ['**/[^_]*.{md,mdx}', '!**/.*'], base: './src/content/series' }),
  schema: z.object({
    ...baseSchema,
    /** 系列总览视频（首屏背景用短循环版） */
    video: z.string().optional(),
    /** 完整版视频（点开播放） */
    videoFull: z.string().optional(),
    /** 首屏 poster 图 */
    poster: z.string().optional(),
    /** 是否作为首页 feature project 展示 */
    featureOnHome: z.boolean().default(false),
    /** 置顶排序（数字小的在前） */
    featuredOrder: z.number().default(999),
    /** 系列一句话副标题 */
    subtitle: z.string().optional(),
  }),
});

// travels 已并入 blog 作为分类（54 篇物理移动至 src/content/blog）
export const collections = { blog, design, photography, writing, series };
