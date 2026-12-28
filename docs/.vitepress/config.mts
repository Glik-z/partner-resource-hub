import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';
import { rewritePath, scanContent } from '../../scripts/content.mjs';
import { contentMarkdownPlugin } from './content-md.mjs';
import { projectAssetsPlugin } from './project-assets.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsDir = path.resolve(__dirname, '..');
const { resources } = scanContent(docsDir);

function normalizeBase(value: string | undefined) {
  let base = value || '/partner-resource-hub/';
  if (!base.startsWith('/')) base = '/' + base;
  if (!base.endsWith('/')) base += '/';
  return base;
}

const base = normalizeBase(process.env.BASE_PATH);

// 浏览器语言自动跳转：内联到 <head> 的最前面，在首帧渲染前执行，避免中文闪现
const langRedirectClient = fs
  .readFileSync(path.resolve(__dirname, 'lang-redirect.client.js'), 'utf8')
  .replaceAll('__PRH_BASE__', JSON.stringify(base));

export default defineConfig({
  base,
  cleanUrls: true,
  sitemap: {
    hostname: `https://huaweicloud-samples.github.io${base}`,
  },
  head: [
    ['script', {}, langRedirectClient],
    ['link', { rel: 'icon', href: `${base}logo.svg`, type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#c7000b' }],
  ],
  rewrites: rewritePath,
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: '海外伙伴资源中心 · Partner Resource Hub',
      description:
        '海外伙伴资源中心：汇集解决方案、Demo、迁移指导与工具的 Markdown 资源站点，助力伙伴高效拓展全球业务。',
      themeConfig: {
        nav: [
          { text: '首页', link: '/' },
          { text: '资源中心', link: '/#resources' },
          { text: '参与共建', link: '/#contribute' },
        ],
        outline: { level: [2, 3], label: '本页目录' },
        docFooter: { prev: '上一篇', next: '下一篇' },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        langMenuLabel: '切换语言',
        footer: {
          message: '海外伙伴资源中心 · 汇聚解决方案、Demo、迁移指导与工具',
          copyright: '由社区伙伴共同维护',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Partner Resource Hub',
      description:
        'Partner Resource Hub - solutions, demos, migration guides and tools for partners expanding globally.',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Resources', link: '/en/#resources' },
          { text: 'Contribute', link: '/en/#contribute' },
        ],
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        returnToTopLabel: 'Return to top',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light theme',
        darkModeSwitchTitle: 'Switch to dark theme',
        langMenuLabel: 'Change language',
        footer: {
          message: 'Partner Resource Hub · Solutions, Demos, Migration Guides and Tools',
          copyright: 'Maintained by community partners',
        },
      },
    },
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Partner Resource Hub',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/huaweicloud-samples/partner-resource-hub' },
    ],
  },
  markdown: {
    config(md) {
      contentMarkdownPlugin({ docsDir, resources, base })(md);
    },
  },
  vite: {
    plugins: [projectAssetsPlugin(docsDir)],
    build: {
      // PPTX 浏览器渲染包按需懒加载，单块体积较大属预期
      chunkSizeWarningLimit: 1600,
    },
  },
  transformPageData(pageData) {
    const fm = pageData.frontmatter || {};
    if (fm.date instanceof Date) {
      fm.date = fm.date.toISOString().slice(0, 10);
    }
    if (!fm.description && fm.excerpt) {
      fm.description = String(fm.excerpt);
    }
    if (fm.description) {
      (pageData as any).description = String(fm.description);
    }
  },
});
