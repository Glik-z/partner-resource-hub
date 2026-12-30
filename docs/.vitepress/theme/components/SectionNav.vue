<script setup lang="ts">
import { computed, inject, onMounted, ref, watch } from 'vue';
import { useData, withBase } from 'vitepress';
import { normalizeLang } from '../utils';

defineProps<{ screenMenu?: boolean }>();
const closeScreen = inject<() => void>('close-screen');
const { lang, frontmatter, page } = useData();
const links = computed(() => {
  const zh = normalizeLang(lang.value) === 'zh';
  const home = withBase(zh ? '/' : '/en/');
  return [
    { id: 'home', text: zh ? '首页' : 'Home', href: home },
    { id: 'resources', text: zh ? '资源中心' : 'Resources', href: home + '#resources' },
    { id: 'contribute', text: zh ? '参与共建' : 'Contribute', href: home + '#contribute' },
  ];
});

const section = ref('home');
const isHome = computed(() => frontmatter.value.layout === 'home');
const active = computed(() => isHome.value ? section.value : page.value.isNotFound ? '' : 'resources');

onMounted(() => {
  watch([isHome, lang], ([home], _, onCleanup) => {
    if (!home) return;

    function update() {
      // VitePress can replace the home sections during same-page history navigation.
      const resources = document.getElementById('resources');
      const contribute = document.getElementById('contribute');
      if (!resources || !contribute) return;

      const marker = 150;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // On tall screens multiple anchors can share the same final scroll position.
      if (atEnd && location.hash === '#contribute') section.value = 'contribute';
      else if (atEnd && location.hash === '#resources' && resources.getBoundingClientRect().top >= 0) section.value = 'resources';
      else if (window.scrollY <= 1) section.value = 'home';
      else if (atEnd || contribute.getBoundingClientRect().top <= marker) section.value = 'contribute';
      else if (resources.getBoundingClientRect().top <= marker) section.value = 'resources';
      else section.value = 'home';
    }

    function onScroll() {
      const previous = section.value;
      update();
      // Clear an anchor only after reaching it and scrolling away. Keep direct links
      // intact while VitePress is still positioning the page.
      if (previous === section.value || location.hash !== '#' + previous) return;
      const oldURL = location.href;
      history.replaceState(history.state, '', location.pathname + location.search);
      window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: location.href }));
    }

    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    onCleanup(() => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    });
  }, { immediate: true, flush: 'post' });
});
</script>

<template>
  <a
    v-for="item in links"
    :key="item.id"
    class="VPLink link"
    :class="[screenMenu ? 'VPNavScreenMenuLink' : 'VPNavBarMenuLink', { active: active === item.id }]"
    :href="item.href"
    :aria-current="active === item.id ? 'location' : undefined"
    @click="screenMenu && closeScreen?.()"
  >{{ item.text }}</a>
</template>

<style scoped>
a {
  display: block;
  padding: 0 12px;
  color: var(--vp-c-text-1);
  line-height: var(--vp-nav-height);
  font-size: 14px;
  font-weight: 500;
  transition: color 0.25s;
}

.VPNavScreenMenuLink {
  padding: 12px 0 11px;
  line-height: 24px;
  border-bottom: 1px solid var(--vp-c-divider);
}

a.active, a:hover {
  color: var(--vp-c-brand-1);
}
</style>
