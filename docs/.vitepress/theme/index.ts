import DefaultTheme from 'vitepress/theme';
import { withBase, type Theme } from 'vitepress';
import Layout from './Layout.vue';
import HomePage from './components/HomePage.vue';
import SectionNav from './components/SectionNav.vue';
import PptxViewer from './components/PptxViewer.vue';
import './custom.css';

// Theme imports run before VitePress registers its window click handler in both dev and build.
function prepareLocaleLink(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link?.closest('.VPNavBarTranslations, .VPNavScreenTranslations, .VPNavBarExtra .translations')) return;
  if (link.origin !== location.origin) return;

  // Manual scrolling changes the highlighted section but leaves the old hash in the URL.
  if (document.querySelector('.prh-home')) {
    const current = document.querySelector<HTMLAnchorElement>('.VPNavBarMenu a[aria-current="location"]');
    link.hash = current?.hash ?? '';
    link.search = location.search;
  }
  try {
    const next = link.pathname.startsWith(withBase('/en/')) ? 'en' : 'zh';
    localStorage.setItem('prh-lang-choice', next);
  } catch {
    // Navigation still works when storage is unavailable.
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('click', prepareLocaleLink, true);
  import.meta.hot?.dispose(() => window.removeEventListener('click', prepareLocaleLink, true));
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage);
    app.component('SectionNav', SectionNav);
    app.component('PptxViewer', PptxViewer);
  },
} satisfies Theme;
