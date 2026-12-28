<script setup lang="ts">
import { computed } from 'vue';
import { withBase, useData } from 'vitepress';
import { data as contentData } from '../../data/resources.data';
import { categoryName, formatDate, type Lang } from '../utils';

const props = defineProps<{
  resource: any;
  translation: any;
  lang: Lang;
}>();

const { frontmatter } = useData();

const t = computed(() =>
  props.lang === 'zh'
    ? {
        files: '项目附件',
        download: '下载',
        related: '相关资源',
        readMore: '阅读全文',
        minRead: (n: number) => `约 ${n} 分钟`,
      }
    : {
        files: 'Project attachments',
        download: 'Download',
        related: 'Related resources',
        readMore: 'Read more',
        minRead: (n: number) => `${n} min read`,
      }
);

const related = computed(() => {
  // 默认不展示相关资源；仅当 Markdown front matter 显式声明 related: [slug, ...] 时才展示
  const declared = frontmatter.value?.related;
  if (!Array.isArray(declared) || declared.length === 0) return [];
  return declared
    .filter((slug: string) => slug && slug !== props.resource.slug)
    .map((slug: string) => contentData.resources.find((r: any) => r.slug === slug))
    .filter(Boolean)
    .slice(0, 6);
});

function rtr(resource: any) {
  return resource.translations[props.lang] || resource.translations.en;
}

function formatSize(size: number) {
  const kb = size / 1024;
  return kb < 1024 ? `${Math.ceil(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`;
}

</script>

<template>
  <section v-if="resource.attachments?.length" class="prh-attachments" :aria-label="t.files">
    <h2>{{ t.files }}</h2>
    <div class="prh-file-list">
      <div v-for="file in resource.attachments" :key="file.path" class="prh-file-row">
        <a
          :href="withBase(file.url)"
          :download="file.name"
          :title="`${t.download} ${file.name}`"
        >
          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
            <path fill="currentColor" d="M12 3v10.6l3.3-3.3 1.4 1.4L12 17.4l-4.7-5.7 1.4-1.4L12 13.6V3h0Zm-7 16h14v2H5v-2Z" />
          </svg>
          {{ file.name }}
        </a>
        <small>{{ formatSize(file.size) }}</small>
      </div>
    </div>
  </section>

  <section v-if="related.length" class="prh-related">
    <h2>{{ t.related }}</h2>
    <div class="prh-related-grid">
      <article v-for="item in related" :key="item.slug" class="prh-card prh-related-card">
        <div class="prh-card-top">
          <span class="prh-badge" :class="`prh-badge-${item.category}`">
            {{ categoryName(item.categoryName, lang) }}
          </span>
        </div>
        <h3>
          <a :href="withBase(rtr(item).route)">{{ rtr(item).title }}</a>
        </h3>
        <p>{{ rtr(item).excerpt }}</p>
        <div class="prh-card-foot">
          <span class="prh-card-meta">
            {{ formatDate(item.date, lang) }} · {{ t.minRead(Number(rtr(item).readingTime) || 1) }}
          </span>
          <a class="prh-card-link" :href="withBase(rtr(item).route)">
            {{ t.readMore }} <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    </div>
  </section>
</template>
