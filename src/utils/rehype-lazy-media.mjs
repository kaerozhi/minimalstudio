import { visit } from 'unist-util-visit';

/**
 * rehypeLazyMedia
 *
 * 给 Markdown 正文里的媒体元素补懒加载属性，避免长图文一次拉满带宽：
 *   - <img>    → loading="lazy" / decoding="async" / fetchpriority="low"
 *                前 eagerFirst 张保持 eager + high，用于 LCP
 *   - <video>  → preload="none"（autoplay 的不加，否则会黑屏）
 *   - <iframe> → loading="lazy"（B 站 / YouTube 嵌入不再拖慢首屏）
 *
 * 作者显式写过的属性一律保留，只补缺失项。
 *
 * 两条处理路径缺一不可：
 *   1. element 节点 —— Markdown 语法 `![](x.png)` 生成的 img
 *   2. raw 节点     —— Markdown 里手写的 HTML（<video>、<iframe>、<img>）
 */

const MEDIA_TAG = /<(img|video|iframe)\b([^>]*)>/gi;

function hasAttr(attrs, name) {
  return new RegExp(`\\s${name}\\s*=`, 'i').test(attrs);
}

function extraAttrs(tag, attrs, imgIndex, eagerFirst) {
  const lower = tag.toLowerCase();
  let extra = '';
  if (lower === 'img') {
    if (!hasAttr(attrs, 'loading')) extra += ` loading="${imgIndex < eagerFirst ? 'eager' : 'lazy'}"`;
    if (!hasAttr(attrs, 'decoding')) extra += ' decoding="async"';
    if (imgIndex >= eagerFirst && !hasAttr(attrs, 'fetchpriority')) extra += ' fetchpriority="low"';
  } else if (lower === 'video') {
    const autoplay = /\sautoplay(\s|=|$)/i.test(attrs);
    if (!autoplay && !hasAttr(attrs, 'preload')) extra += ' preload="none"';
  } else if (lower === 'iframe') {
    if (!hasAttr(attrs, 'loading')) extra += ' loading="lazy"';
  }
  return extra;
}

export default function rehypeLazyMedia(options = {}) {
  const { eagerFirst = 0 } = options;

  return (tree) => {
    const state = { imgIndex: 0 };

    // 1) Markdown 语法生成的元素节点
    visit(tree, 'element', (node) => {
      const tag = node.tagName;
      if (!tag) return;
      const props = node.properties || (node.properties = {});
      const idx = state.imgIndex;

      if (tag === 'img') {
        if (props.loading == null) props.loading = idx < eagerFirst ? 'eager' : 'lazy';
        if (props.decoding == null) props.decoding = 'async';
        if (idx >= eagerFirst && props.fetchpriority == null) props.fetchpriority = 'low';
        state.imgIndex += 1;
      } else if (tag === 'video') {
        const autoplay = props.autoplay === true || props.autoplay === '' || props.autoplay === 'autoplay';
        if (!autoplay && props.preload == null) props.preload = 'none';
      } else if (tag === 'iframe') {
        if (props.loading == null) props.loading = 'lazy';
      }
    });

    // 2) 正文里手写的 HTML 标签（raw 节点）
    visit(tree, 'raw', (node) => {
      if (typeof node.value !== 'string' || !node.value.includes('<')) return;
      node.value = node.value.replace(MEDIA_TAG, (m, tag, attrs) => {
        const extra = extraAttrs(tag, attrs, state.imgIndex, eagerFirst);
        if (tag.toLowerCase() === 'img') state.imgIndex += 1;
        return extra ? `<${tag}${attrs}${extra}>` : m;
      });
    });
  };
}
