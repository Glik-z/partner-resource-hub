import fs from 'node:fs';
import path from 'node:path';

const CATEGORY_DIRS = ['solutions', 'demos', 'migration', 'tools'];
const ASSET_RE = /^(solutions|demos|migration|tools)\/[^/]+\/(images|files)\/.+/;

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.zip': 'application/zip',
  '.txt': 'text/plain; charset=utf-8',
};

function walk(dir, prefix, out) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (/^(\.|~\$)/.test(entry.name)) continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(abs, rel, out);
    else if (entry.isFile()) out.push({ rel, abs });
  }
}

/**
 * 项目目录下的 images/ 与 files/ 保持在 README 旁边：
 * dev 时由中间件直接提供，build 时写入最终产物。
 */
export function projectAssetsPlugin(docsDir) {
  let base = '/';

  function listAssets() {
    const files = [];
    for (const category of CATEGORY_DIRS) {
      const categoryDir = path.join(docsDir, category);
      if (!fs.existsSync(categoryDir)) continue;
      for (const entry of fs.readdirSync(categoryDir, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
        for (const sub of ['images', 'files']) {
          walk(
            path.join(categoryDir, entry.name, sub),
            `${category}/${entry.name}/${sub}`,
            files
          );
        }
      }
    }
    return files;
  }

  return {
    name: 'prh-project-assets',
    configResolved(config) {
      base = config.base || '/';
      if (!base.endsWith('/')) base += '/';
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next();
        let pathname;
        try {
          const requestUrl = new URL(req.url, 'http://localhost');
          // 图片等资源被 Markdown / Vue 以 ESM 方式导入时带有 ?import 等查询参数，
          // 必须交给 Vite 处理，不能直接返回原始二进制。
          for (const key of ['import', 'url', 'raw', 'inline', 'worker', 'sharedworker', 'html-proxy', 'direct']) {
            if (requestUrl.searchParams.has(key)) return next();
          }
          pathname = decodeURIComponent(requestUrl.pathname);
        } catch {
          return next();
        }
        if (base !== '/' && pathname.startsWith(base)) {
          pathname = '/' + pathname.slice(base.length);
        }
        const rel = pathname.replace(/^\/+/, '');
        if (!ASSET_RE.test(rel)) return next();
        const abs = path.resolve(docsDir, rel);
        const root = path.resolve(docsDir);
        if (!abs.startsWith(root + path.sep) || !fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
          return next();
        }
        const info = fs.statSync(abs);
        res.statusCode = 200;
        res.setHeader('Content-Type', MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream');
        res.setHeader('Content-Length', info.size);
        res.setHeader('Cache-Control', 'no-store');
        if (req.method === 'HEAD') return res.end();
        fs.createReadStream(abs).pipe(res);
      });
    },
    generateBundle() {
      for (const { rel, abs } of listAssets()) {
        this.emitFile({
          type: 'asset',
          fileName: rel,
          source: fs.readFileSync(abs),
        });
      }
    },
  };
}
