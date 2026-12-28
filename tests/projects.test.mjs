import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { CATEGORIES, rewritePath, scanContent } from '../scripts/content.mjs';

const md = '---\ntitle: Sample\ndate: 2026-01-01\nexcerpt: Sample\ntags: [test]\n---\n';

test('project resources use README pairs with shared files and validated translations', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'prh-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const { dir } of CATEGORIES) await mkdir(join(root, dir), { recursive: true });

  const project = join(root, 'solutions/sample');
  await mkdir(join(project, 'files'), { recursive: true });
  const en = join(project, 'README.en.md');
  await writeFile(join(project, 'README.zh.md'), md);
  assert.throws(() => scanContent(root), /README.en.md/);

  await writeFile(en, md + '[Download](<./files/示例 1.zip>)');
  assert.throws(() => scanContent(root), /示例 1.zip/);

  await writeFile(join(project, 'files/示例 1.zip'), 'abc');
  await writeFile(join(project, 'files/~$temp.pptx'), '');

  const { resources } = scanContent(root);
  assert.equal(resources.length, 1);
  const record = resources[0];
  assert.equal(record.slug, 'sample');
  assert.equal(record.translations.en.contentPath, 'solutions/sample/README.en.md');
  assert.equal(record.translations.zh.route, '/solutions/sample/');
  assert.equal(record.translations.en.route, '/en/solutions/sample/');
  assert.equal(record.translations.en.rewritePath, 'en/solutions/sample/index.md');
  assert.deepEqual(record.attachments, [
    {
      name: '示例 1.zip',
      path: 'solutions/sample/files/示例 1.zip',
      url: '/solutions/sample/files/%E7%A4%BA%E4%BE%8B%201.zip',
      size: 3,
    },
  ]);

  await writeFile(en, md + '![Diagram](./images/missing.png)');
  assert.throws(() => scanContent(root), /missing.png/);

  await writeFile(en, md.replace('01-01', '01-02'));
  assert.throws(() => scanContent(root), /date/);
});

test('single-file resources are no longer supported', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'prh-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const { dir } of CATEGORIES) await mkdir(join(root, dir), { recursive: true });

  await writeFile(join(root, 'demos/old.zh.md'), md);
  await writeFile(join(root, 'demos/old.en.md'), md);
  assert.throws(() => scanContent(root), /单文件/);
});

test('duplicate slug across categories is rejected', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'prh-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const { dir } of CATEGORIES) await mkdir(join(root, dir), { recursive: true });

  for (const category of ['solutions', 'demos']) {
    const project = join(root, category, 'sample');
    await mkdir(project, { recursive: true });
    await writeFile(join(project, 'README.zh.md'), md);
    await writeFile(join(project, 'README.en.md'), md);
  }
  assert.throws(() => scanContent(root), /冲突/);
});

test('rewritePath maps bilingual project files to VitePress routes', () => {
  assert.equal(rewritePath('solutions/nacos-cluster/README.zh.md'), 'solutions/nacos-cluster/index.md');
  assert.equal(rewritePath('solutions/nacos-cluster/README.en.md'), 'en/solutions/nacos-cluster/index.md');
  // 单文件不再映射，原样返回
  assert.equal(rewritePath('demos/foo.zh.md'), 'demos/foo.zh.md');
  assert.equal(rewritePath('index.md'), 'index.md');
  assert.equal(rewritePath('en/index.md'), 'en/index.md');
});
