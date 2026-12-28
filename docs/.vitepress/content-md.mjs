import fs from 'node:fs';
import path from 'node:path';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function splitSuffix(href) {
  const m = /^([^?#]*)([?#].*)?$/.exec(href);
  return { pathPart: m?.[1] || href, suffix: m?.[2] || '' };
}

/**
 * 把同一项目下的 ./images/...、./files/... 相对路径解析成站点绝对路径。
 */
function resolveAssetUrl(href, env, docsDir) {
  if (!href || /^(?:[a-z][\w+.-]*:|\/\/|#|\/)/i.test(href)) return null;
  const { pathPart, suffix } = splitSuffix(href);
  if (!pathPart) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(pathPart);
  } catch {
    decoded = pathPart;
  }
  const baseDir = path.posix.dirname(env.relativePath || '');
  const resolved = path.posix.normalize(path.posix.join(baseDir, decoded));
  if (resolved.startsWith('..') || resolved.startsWith('/')) return null;
  const candidates = [resolved];
  if ((env.relativePath || '').startsWith('en/') && resolved.startsWith('en/')) {
    candidates.push(resolved.slice(3));
  }
  let target = null;
  for (const candidate of candidates) {
    const abs = path.join(docsDir, candidate);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) {
      target = candidate;
      break;
    }
  }
  if (!target) return null;
  return '/' + target.split('/').map(encodeURIComponent).join('/') + suffix;
}

function resolvePageLink(href, env, linkMap) {
  if (!href || /^(?:[a-z][\w+.-]*:|\/\/|#|\/)/i.test(href)) return null;
  const { pathPart, suffix } = splitSuffix(href);
  if (!/\.md$/i.test(pathPart)) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(pathPart);
  } catch {
    decoded = pathPart;
  }
  const baseDir = path.posix.dirname(env.relativePath || '');
  const resolved = path.posix.normalize(path.posix.join(baseDir, decoded));
  let entry = linkMap.get(resolved);
  if (!entry && (env.relativePath || '').startsWith('en/') && resolved.startsWith('en/')) {
    entry = linkMap.get(resolved.slice(3));
  }
  if (!entry) return null;
  const lang = (env.relativePath || '').startsWith('en/') ? 'en' : 'zh';
  const target = entry.record.translations[lang] || entry.record.translations.en;
  return target.route + suffix;
}

/**
 * - 重写项目内图片/附件链接
 * - 重写中英文 Markdown 互链，保持当前界面语言
 * - 独立成段的 .pptx 链接转换为 <PptxViewer>
 * - 外部链接新窗口打开，附件链接添加 download
 */
export function contentMarkdownPlugin({ docsDir, resources, base = '/' }) {
  const normalizedBase = base.endsWith('/') ? base : base + '/';
  const withBase = (url) => {
    if (!url.startsWith('/')) return url;
    return normalizedBase.replace(/\/$/, '') + url;
  };
  const linkMap = new Map();
  for (const record of resources) {
    for (const lang of ['zh', 'en']) {
      const tr = record.translations[lang];
      if (!tr) continue;
      linkMap.set(tr.contentPath, { record });
      linkMap.set(tr.rewritePath, { record });
    }
  }

  return function plugin(md) {
    md.core.ruler.after('inline', 'prh-content-links', (state) => {
      const env = state.env || {};
      const tokens = state.tokens;

      for (const token of tokens) {
        if (token.type !== 'inline' || !token.children) continue;
        for (let i = 0; i < token.children.length; i++) {
          const child = token.children[i];
          if (child.type === 'link_open') {
            const href = child.attrGet('href');
            if (!href) continue;
            const pageTarget = resolvePageLink(href, env, linkMap);
            const assetTarget = pageTarget ? null : resolveAssetUrl(href, env, docsDir);
            const next = pageTarget || assetTarget;
            if (next) {
              const isDownload =
                assetTarget && /\/files\//.test(assetTarget) && !/\.pdf(?:[?#]|$)/i.test(assetTarget);
              child.attrSet('href', isDownload ? withBase(next) : next);
              if (isDownload) {
                child.attrSet('download', '');
              }
            } else if (/^(?:https?:)?\/\//i.test(href)) {
              child.attrSet('target', '_blank');
              child.attrSet('rel', 'noopener');
            }
          } else if (child.type === 'image') {
            const src = child.attrGet('src');
            if (!src) continue;
            const assetTarget = resolveAssetUrl(src, env, docsDir);
            if (assetTarget) child.attrSet('src', assetTarget);
          }
        }
      }

      // 独立成段的 PPTX 链接转换成客户端渲染组件
      for (let i = 0; i < tokens.length; i++) {
        const open = tokens[i];
        const inline = tokens[i + 1];
        const close = tokens[i + 2];
        if (
          open.type !== 'paragraph_open' ||
          inline?.type !== 'inline' ||
          close?.type !== 'paragraph_close'
        ) {
          continue;
        }
        const children = inline.children || [];
        if (
          children.length !== 3 ||
          children[0].type !== 'link_open' ||
          children[1].type !== 'text' ||
          children[2].type !== 'link_close'
        ) {
          continue;
        }
        const href = children[0].attrGet('href') || '';
        if (!/\.pptx(?:[?#].*)?$/i.test(href)) continue;
        const token = new state.Token('html_block', '', 0);
        token.block = true;
        token.content =
          `<PptxViewer src="${escapeHtml(href)}" label="${escapeHtml(children[1].content)}" />\n`;
        tokens.splice(i, 3, token);
        i += 1;
      }
    });
  };
}
