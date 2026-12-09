/**
 * 系列（series）工具
 *
 * 架构：一个系列 = src/content/series/<系列名>/ 下的一个文件夹
 *   - 文件夹内必须有一个 `*总览.md` / `index.md` / 与文件夹同名的 md 作为系列 meta
 *   - 其余 md 为该系列的分集，靠 entry.id 的目录前缀归组
 *
 * URL 约定：
 *   /project/series/<系列名>           系列总览
 *   /project/series/<系列名>/<集slug>  分集详情
 */
import type { CollectionEntry } from 'astro:content';

/** 系列的 URL 前缀 */
export const SERIES_BASE = '/project/series';

/** 判断某个 entry 是否属于系列文件夹（id 含 '/'） */
export function isSeriesEntry(entry: { id: string }): boolean {
  return entry.id.includes('/');
}

/** 从 entry.id 中提取系列名（第一段目录） */
export function getSeriesName(entry: { id: string }): string | null {
  const parts = entry.id.split('/');
  return parts.length > 1 ? parts[0] : null;
}

/** 去掉系列名前缀，得到分集自身的 slug */
export function getEpisodeSlug(entry: { id: string }): string {
  const parts = entry.id.split('/');
  return parts.length > 1 ? parts.slice(1).join('/') : entry.id;
}

/** 系列总览页 URL */
export function getSeriesPath(seriesName: string): string {
  return `${SERIES_BASE}/${seriesName}`;
}

/** 分集详情页 URL */
export function getEpisodePath(entry: { id: string }): string {
  return `${SERIES_BASE}/${entry.id}`;
}

/** 从一组 entry 里按系列名分桶 */
export function groupBySeries<T extends { id: string }>(entries: T[]): Map<string, T[]> {
  const map = new Map<string, T[]>();
  for (const entry of entries) {
    const name = getSeriesName(entry);
    if (!name) continue;
    const bucket = map.get(name) ?? [];
    bucket.push(entry);
    map.set(name, bucket);
  }
  return map;
}

/**
 * 分集排序：优先 seriesOrder，其次 date 升序
 * —— 修订日期会让 date 乱掉，所以 seriesOrder 是主排序依据
 */
export function sortEpisodes<T extends { data: { seriesOrder?: number; date: Date } }>(entries: T[]): T[] {
  return [...entries].sort((a, b) => {
    const oa = a.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
    const ob = b.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
    if (oa !== ob) return oa - ob;
    return Date.parse(String(a.data.date)) - Date.parse(String(b.data.date));
  });
}

export type SeriesEntry = CollectionEntry<'series'>;
