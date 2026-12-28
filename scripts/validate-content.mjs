#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, scanContent } from './content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'docs');

try {
  const { resources } = scanContent(DOCS_DIR);
  console.log(`✓ 内容校验通过，共 ${resources.length} 项资源（中英文各 ${resources.length} 篇）`);
  for (const c of CATEGORIES) {
    const count = resources.filter((r) => r.category === c.id).length;
    console.log(`  - ${c.name.zh} / ${c.name.en}：${count} 篇`);
  }
} catch (err) {
  console.error(`✗ 内容校验失败：${err.message}`);
  process.exit(1);
}
