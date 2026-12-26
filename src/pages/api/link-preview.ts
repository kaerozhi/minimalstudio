import type { APIRoute } from 'astro';

export const prerender = false;

interface LinkPreviewData {
  type: 'bilibili' | 'video' | 'website';
  url: string;
  title: string;
  description: string;
  image: string;
  siteName: string;
  favicon: string;
  stats?: {
    view?: number;
    danmaku?: number;
  };
}

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36';

function isBlockedHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    h === 'localhost' ||
    h === '0.0.0.0' ||
    h === '::1' ||
    h.endsWith('.local') ||
    h.endsWith('.internal')
  ) {
    return true;
  }
  // IPv4 private / loopback / link-local
  const ipv4 = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return true;
    }
  }
  return false;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .trim();
}

function toHttps(url: string): string {
  if (!url) return '';
  if (url.startsWith('//')) return `https:${url}`;
  if (url.startsWith('http://')) return `https://${url.slice(7)}`;
  return url;
}

function resolveUrl(raw: string, base: string): string {
  if (!raw) return '';
  try {
    return new URL(raw, base).toString();
  } catch {
    return '';
  }
}

function extractMeta(html: string, keys: string[]): string {
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const key of keys) {
    const lowerKey = key.toLowerCase();
    for (const tag of metaTags) {
      const propMatch = tag.match(/\b(?:property|name)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const attrName = (propMatch?.[1] || propMatch?.[2] || propMatch?.[3] || '').toLowerCase();
      if (attrName === lowerKey) {
        const contentMatch = tag.match(/\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const val = contentMatch?.[1] ?? contentMatch?.[2] ?? contentMatch?.[3] ?? '';
        if (val.trim()) return decodeHtmlEntities(val);
      }
    }
  }
  return '';
}

function extractTitle(html: string): string {
  const m = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decodeHtmlEntities(m[1].replace(/\s+/g, ' ')) : '';
}

function extractFavicon(html: string, baseUrl: string): string {
  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of linkTags) {
    if (/\brel\s*=\s*(?:"[^"]*icon[^"]*"|'[^']*icon[^']*')/i.test(tag)) {
      const hrefMatch = tag.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const href = hrefMatch?.[1] || hrefMatch?.[2] || hrefMatch?.[3] || '';
      if (href) return resolveUrl(href, baseUrl);
    }
  }
  try {
    return new URL('/favicon.ico', baseUrl).toString();
  } catch {
    return '';
  }
}

async function fetchBilibiliPreview(targetUrl: URL): Promise<LinkPreviewData | null> {
  let finalHref = targetUrl.toString();

  // 解析 b23.tv 短链
  if (targetUrl.hostname === 'b23.tv' || targetUrl.hostname.endsWith('.b23.tv')) {
    try {
      const r = await fetch(finalHref, {
        method: 'HEAD',
        redirect: 'follow',
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(4000),
      });
      if (r.url) finalHref = r.url;
    } catch {
      // ignore redirect errors
    }
  }

  const bvMatch = finalHref.match(/\b(BV[0-9A-Za-z]{10})\b/);
  const avMatch = finalHref.match(/\/video\/av(\d+)/i);
  if (!bvMatch && !avMatch) return null;

  const apiUrl = bvMatch
    ? `https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(bvMatch[1])}`
    : `https://api.bilibili.com/x/web-interface/view?aid=${encodeURIComponent(avMatch![1])}`;

  const res = await fetch(apiUrl, {
    headers: {
      'User-Agent': UA,
      Referer: 'https://www.bilibili.com/',
    },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return null;

  const json = await res.json();
  if (json?.code !== 0 || !json?.data) return null;

  const d = json.data;
  const rawDesc = typeof d.desc === 'string' ? d.desc.replace(/\s+/g, ' ').trim() : '';
  return {
    type: 'bilibili',
    url: targetUrl.toString(),
    title: d.title || targetUrl.toString(),
    description: rawDesc === '-' ? '' : rawDesc,
    image: toHttps(d.pic || ''),
    siteName: '哔哩哔哩',
    favicon: 'https://www.bilibili.com/favicon.ico',
    stats: {
      view: typeof d.stat?.view === 'number' ? d.stat.view : undefined,
      danmaku: typeof d.stat?.danmaku === 'number' ? d.stat.danmaku : undefined,
    },
  };
}

async function fetchYouTubePreview(targetUrl: URL): Promise<LinkPreviewData | null> {
  const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(targetUrl.toString())}&format=json`;
  const res = await fetch(oembedUrl, {
    headers: { 'User-Agent': UA },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return null;

  const json = await res.json();
  if (!json?.title) return null;

  return {
    type: 'video',
    url: targetUrl.toString(),
    title: json.title,
    description: json.author_name ? `YouTube · ${json.author_name}` : 'YouTube',
    image: json.thumbnail_url || '',
    siteName: 'YouTube',
    favicon: 'https://www.youtube.com/favicon.ico',
  };
}

async function fetchGenericPreview(targetUrl: URL): Promise<LinkPreviewData | null> {
  const res = await fetch(targetUrl.toString(), {
    redirect: 'follow',
    headers: {
      'User-Agent': UA,
      Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    },
    signal: AbortSignal.timeout(5000),
  });

  if (!res.ok) return null;
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('text/html') && !contentType.includes('application/xhtml')) {
    return null;
  }

  // 仅读取前 256KB，足够覆盖 <head> 中的 meta 标签
  const reader = res.body?.getReader();
  let html = '';
  if (reader) {
    const decoder = new TextDecoder('utf-8', { fatal: false });
    let total = 0;
    const LIMIT = 256 * 1024;
    while (total < LIMIT) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      html += decoder.decode(value, { stream: true });
      if (html.includes('</head>')) break;
    }
    reader.cancel().catch(() => {});
  } else {
    html = (await res.text()).slice(0, 256 * 1024);
  }

  const finalUrl = res.url || targetUrl.toString();
  const title =
    extractMeta(html, ['og:title', 'twitter:title']) ||
    extractTitle(html);

  if (!title) return null;

  const description = extractMeta(html, ['og:description', 'twitter:description', 'description']);
  const rawImage = extractMeta(html, ['og:image', 'twitter:image', 'twitter:image:src']);
  const image = rawImage ? resolveUrl(rawImage, finalUrl) : '';
  const siteName =
    extractMeta(html, ['og:site_name', 'application-name']) ||
    targetUrl.hostname.replace(/^www\./, '');
  const favicon = extractFavicon(html, finalUrl);

  return {
    type: 'website',
    url: targetUrl.toString(),
    title,
    description,
    image,
    siteName,
    favicon,
  };
}

export const GET: APIRoute = async ({ url }) => {
  const rawTarget = new URL(url).searchParams.get('url')?.trim();
  if (!rawTarget) {
    return new Response(JSON.stringify({ error: 'Missing url' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  let targetUrl: URL;
  try {
    targetUrl = new URL(rawTarget);
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid url' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  if (targetUrl.protocol !== 'http:' && targetUrl.protocol !== 'https:') {
    return new Response(JSON.stringify({ error: 'Unsupported protocol' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  if (isBlockedHost(targetUrl.hostname)) {
    return new Response(JSON.stringify({ error: 'Blocked host' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  try {
    const host = targetUrl.hostname.toLowerCase();
    let data: LinkPreviewData | null = null;

    if (
      host === 'bilibili.com' ||
      host.endsWith('.bilibili.com') ||
      host === 'b23.tv' ||
      host.endsWith('.b23.tv')
    ) {
      data = await fetchBilibiliPreview(targetUrl);
    } else if (
      host === 'youtube.com' ||
      host.endsWith('.youtube.com') ||
      host === 'youtu.be'
    ) {
      data = await fetchYouTubePreview(targetUrl);
    }

    if (!data) {
      data = await fetchGenericPreview(targetUrl);
    }

    if (!data) {
      return new Response(JSON.stringify({ error: 'Preview unavailable' }), {
        status: 404,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'public, max-age=300, s-maxage=3600',
        },
      });
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Fetch failed' }), {
      status: 502,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
      },
    });
  }
};
