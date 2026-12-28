<script setup lang="ts">
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { categoryName, formatDate, type Lang } from '../utils';

const props = defineProps<{
  resource: any;
  translation: any;
  lang: Lang;
}>();

const t = computed(() => ({
  home: props.lang === 'zh' ? '首页' : 'Home',
  resources: props.lang === 'zh' ? '资源' : 'Resources',
  minRead: (n: number) => (props.lang === 'zh' ? `约 ${n} 分钟` : `${n} min read`),
}));

const homeLink = computed(() => withBase(props.lang === 'en' ? '/en/' : '/'));
const categoryLink = computed(
  () => homeLink.value.replace(/\/$/, '') + `/?category=${encodeURIComponent(props.resource.category)}`
);
const categoryLabel = computed(() => categoryName(props.resource.categoryName, props.lang));
</script>

<template>
  <header class="prh-post-header">
    <nav class="prh-breadcrumb" :aria-label="lang === 'zh' ? '面包屑导航' : 'Breadcrumb'">
      <a :href="homeLink">{{ t.home }}</a>
      <span aria-hidden="true">/</span>
      <a :href="categoryLink">{{ categoryLabel }}</a>
      <span aria-hidden="true">/</span>
      <span class="prh-breadcrumb-current">{{ translation.title }}</span>
    </nav>

    <div class="prh-post-badges">
      <span class="prh-badge" :class="`prh-badge-${resource.category}`">{{ categoryLabel }}</span>
    </div>

    <h1>{{ translation.title }}</h1>
    <p class="prh-post-excerpt">{{ translation.excerpt }}</p>

    <div class="prh-post-meta">
      <span>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 7v10H5V9h14Z" />
        </svg>
        {{ formatDate(resource.date, lang) }}
      </span>
      <span>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 10.6-4.2 2.5-.8-1.3L11 12V6h2v6.6Z" />
        </svg>
        {{ t.minRead(Number(translation.readingTime) || 1) }}
      </span>
    </div>

    <ul v-if="translation.tags?.length" class="prh-tags prh-post-tags">
      <li v-for="tag in translation.tags" :key="tag">{{ tag }}</li>
    </ul>

    <div v-if="translation.link" class="prh-official-link">
      <a
        class="prh-btn prh-btn-primary"
        :href="translation.link"
        target="_blank"
        rel="noopener"
      >
        {{ translation.linkText }}
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M5 5h6v2H7v10h10v-4h2v6H5V5Zm8 0h6v6h-2V8.41l-6.3 6.3-1.4-1.42L15.58 7H13V5Z" />
        </svg>
      </a>
    </div>
  </header>
</template>
