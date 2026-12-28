import fs from 'node:fs';
import path from 'node:path';

export const CATEGORIES = [
  { id: 'solution', name: { zh: '解决方案', en: 'Solutions' }, dir: 'solutions' },
  { id: 'demo', name: { zh: 'Demo', en: 'Demos' }, dir: 'demos' },
  { id: 'migration', name: { zh: '迁移指导', en: 'Migration Guides' }, dir: 'migration' },
  { id: 'tool', name: { zh: '工具', en: 'Tools' }, dir: 'tools' },
];

export const LANGUAGES = ['zh', 'en'];

const DEFAULT_LINK_TEXT = {
  zh: '查看官方资源',
  en: 'View official resource',
};
const REQUIRED_FIELDS = ['title', 'date', 'excerpt', 'tags'];

function stripQuotes(value) {
  const v = value.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1);
  }
  return v;
}

function parseScalar(value) {
  const v = value.trim();
  if (v.startsWith('[') && v.endsWith(']')) {
    const inner = v.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((item) => stripQuotes(item));
  }
  if (v === 'true') return true;
  if (v === 'false') return false;
  return stripQuotes(v);
}

/** 解析 Markdown 顶部的 YAML front matter（仅支持本项目使用的简单格式） */
export function parseFrontMatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) {
    throw new Error('缺少以 --- 包裹的 front matter');
  }

  const data = {};
  let currentListKey = null;

  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/, '');
    if (!line.trim() || line.trim().startsWith('#')) continue;

    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentListKey) {
      if (!Array.isArray(data[currentListKey])) data[currentListKey] = [];
      data[currentListKey].push(stripQuotes(listItem[1]));
      continue;
    }

    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();

    if (value === '') {
      currentListKey = key;
      data[key] = [];
    } else {
      currentListKey = null;
      data[key] = parseScalar(value);
    }
  }

  const body = raw.slice(match[0].length);
  return { data, body };
}

/** 粗略估算阅读时长（分钟） */
export function estimateReadingTime(markdown) {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_|~\-]/g, ' ');

  const cjkChars = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(1, Math.ceil(cjkChars / 350 + latinWords / 200));
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) return tags.map((t) => String(t).trim()).filter(Boolean);
  return String(tags || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
}

function normalizeDate(value) {
  const date = String(value || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`date 字段需为 YYYY-MM-DD 格式，当前为 "${date}"`);
  }
  return date;
}

function toPosix(value) {
  return value.split(path.sep).join('/');
}

function collectFilesSync(dir, prefix = '') {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (/^(\.|~\$)/.test(entry.name)) continue;
    const name = prefix + entry.name;
    const filePath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFilesSync(filePath, name + '/'));
    } else if (entry.isFile()) {
      files.push({ name, size: fs.statSync(filePath).size });
    }
  }
  return files.sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

function extractLocalRefs(markdown) {
  const refs = new Set();
  const visible = markdown.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '');
  const re = /(!?)\[[^\]]*\]\(\s*(<[^>]+>|[^)\s]+)(?:\s+[^)]*)?\)/g;
  for (const match of visible.matchAll(re)) {
    const isImage = match[1] === '!';
    let href = match[2].trim();
    if (href.startsWith('<') && href.endsWith('>')) href = href.slice(1, -1);
    if (!href || /^(?:[a-z][\w+.-]*:|[/?#])/i.test(href)) continue;
    let ref = href.split(/[?#]/)[0];
    try {
      ref = decodeURIComponent(ref);
    } catch {}
    if (isImage || /^(?:\.\/)*(?:files|images)\//.test(ref)) refs.add(ref);
  }
  return refs;
}

function routeFor(categoryDir, slug, lang, project) {
  const prefix = lang === 'en' ? '/en' : '';
  return project
    ? `${prefix}/${categoryDir}/${slug}/`
    : `${prefix}/${categoryDir}/${slug}`;
}

function rewritePathFor(categoryDir, slug, lang, project) {
  if (project) {
    return lang === 'zh'
      ? `${categoryDir}/${slug}/index.md`
      : `en/${categoryDir}/${slug}/index.md`;
  }
  return lang === 'zh' ? `${categoryDir}/${slug}.md` : `en/${categoryDir}/${slug}.md`;
}

/**
 * 扫描 docs 下的所有资源，返回资源和校验错误。
 * 仅支持项目目录结构（README.zh.md / README.en.md + images/ + files/），
 * 与 nacos-cluster 示例一致，不再支持旧版单文件资源。
 */
export function scanContent(docsDir, { validate = true } = {}) {
  const errors = [];
  const bySlug = new Map();

  for (const category of CATEGORIES) {
    const categoryPath = path.join(docsDir, category.dir);
    let entries = [];
    try {
      entries = fs.readdirSync(categoryPath, { withFileTypes: true });
    } catch {
      // 允许分类目录暂时不存在
      continue;
    }

    const articles = [];
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const rel = `${category.dir}/${entry.name}`;
      if (entry.isDirectory()) {
        const children = fs.readdirSync(path.join(categoryPath, entry.name), { withFileTypes: true });
        const docs = children.filter((f) => f.isFile() && /^README\.(zh|en)\.md$/.test(f.name));
        if (!docs.length) {
          errors.push(`${rel}：请提供 README.zh.md 和 README.en.md`);
          continue;
        }
        for (const doc of docs) {
          articles.push({
            slug: entry.name,
            lang: doc.name.split('.')[1],
            project: true,
            relPath: `${rel}/${doc.name}`,
          });
        }
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        errors.push(
          `${rel}：不再支持单文件资源，请改为目录结构：<slug>/README.zh.md 与 <slug>/README.en.md`
        );
      }
    }

    for (const { slug, lang, project, relPath } of articles) {
      try {
        const raw = fs.readFileSync(path.join(docsDir, relPath), 'utf8').replace(/^\uFEFF/, '');
        const { data, body } = parseFrontMatter(raw);

        if (project) {
          const refs = extractLocalRefs(body);
          for (const ref of refs) {
            const target = path.posix.join(path.posix.dirname(relPath), ref);
            const abs = path.join(docsDir, target);
            if (!target.startsWith(`${category.dir}/`) || !fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
              throw new Error('本地图片或附件不存在：' + ref);
            }
          }
        }

        for (const field of REQUIRED_FIELDS) {
          if (data[field] === undefined || data[field] === '') {
            throw new Error(`缺少必填字段 ${field}`);
          }
        }

        const tags = normalizeTags(data.tags);
        if (tags.length === 0) throw new Error('tags 不能为空');

        const translation = {
          title: String(data.title).trim(),
          excerpt: String(data.excerpt).trim(),
          tags,
          link: data.link ? String(data.link).trim() : '',
          linkText: data.linkText
            ? String(data.linkText).trim()
            : DEFAULT_LINK_TEXT[lang],
          readingTime: estimateReadingTime(body),
          contentPath: relPath,
          route: routeFor(category.dir, slug, lang, project),
        };

        let record = bySlug.get(slug);
        if (!record) {
          record = {
            slug,
            category: category.id,
            categoryName: category.name,
            date: normalizeDate(data.date),
            project,
            attachments: project
              ? collectFilesSync(path.join(categoryPath, slug, 'files')).map((file) => ({
                  name: file.name,
                  path: path.posix.join(category.dir, slug, 'files', file.name),
                  url: `/${category.dir}/${slug}/files/${file.name.split('/').map(encodeURIComponent).join('/')}`,
                  size: file.size,
                }))
              : [],
            translations: {},
          };
          bySlug.set(slug, record);
        } else if (record.category !== category.id || record.project !== project) {
          throw new Error(`slug "${slug}" 与已有资源冲突，资源目录名需全局唯一`);
        } else if (record.date !== normalizeDate(data.date)) {
          throw new Error(`中英文版本的 date 不一致（${record.date} / ${data.date}）`);
        }

        if (record.translations[lang]) {
          throw new Error(`重复的 ${lang} 版本：${slug}.${lang}.md`);
        }

        translation.rewritePath = rewritePathFor(category.dir, slug, lang, project);
        record.translations[lang] = translation;
      } catch (err) {
        errors.push(`${relPath}：${err.message}`);
      }
    }
  }

  for (const record of bySlug.values()) {
    for (const lang of LANGUAGES) {
      if (!record.translations[lang]) {
        errors.push(`${record.slug}：缺少 ${lang} 语言版本（需提供 README.${lang}.md）`);
      }
    }
  }

  if (validate && errors.length > 0) {
    throw new Error(`发现 ${errors.length} 个内容文件问题：\n  - ${errors.join('\n  - ')}`);
  }

  const resources = Array.from(bySlug.values())
    .filter((record) => record.translations.zh && record.translations.en)
    .map((record) => {
      const base = record.translations.zh;
      return {
        slug: record.slug,
        category: record.category,
        categoryName: record.categoryName,
        date: record.date,
        project: record.project,
        title: base.title,
        excerpt: base.excerpt,
        tags: base.tags,
        link: base.link,
        linkText: base.linkText,
        readingTime: base.readingTime,
        contentPath: base.contentPath,
        route: base.route,
        lang: 'zh',
        attachments: record.attachments,
        translations: record.translations,
      };
    });

  resources.sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.title.localeCompare(b.title, 'zh-CN');
  });

  return { resources, errors };
}

/** 生成 VitePress 路由重写映射（供配置和测试使用） */
export function rewritePath(id) {
  const m = /^((?:solutions|demos|migration|tools)\/[^/]+)\/README\.(zh|en)\.md$/.exec(id);
  if (m) return m[2] === 'zh' ? `${m[1]}/index.md` : `en/${m[1]}/index.md`;
  return id;
}
