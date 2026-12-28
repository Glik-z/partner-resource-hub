<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useData } from 'vitepress';
import { withBase } from 'vitepress';
import { data as contentData } from '../../data/resources.data';
import {
  RESOURCE_ICONS,
  categoryName,
  feedbackUrl,
  formatDate,
  normalizeLang,
} from '../utils';

const { lang: siteLang } = useData();
const lang = computed(() => normalizeLang(siteLang.value));

const texts = computed(() =>
  lang.value === 'zh'
    ? {
        eyebrow: 'Overseas Partner Resource Hub',
        heroTitle1: '海外伙伴资源中心',
        heroTitle2: '一站式资源，加速全球业务落地',
        heroDesc:
          '汇聚解决方案、Demo、迁移指导与工具。每篇资源以 Markdown 编写，像读博客一样了解方案细节、动手步骤与最佳实践。',
        browse: '浏览资源',
        contribute: '了解如何共建',
        statCategories: '资源分类',
        statCategoriesUnit: '大类',
        statResources: '精选资源',
        statResourcesUnit: '篇',
        statContribute: '共建方式',
        statContributeNum: '开源',
        statContributeUnit: '共建',
        resourcesKicker: 'Latest Articles',
        resourcesTitle: '精选资源',
        resourcesDesc: '按分类筛选，或直接搜索关键词，快速找到你需要的资源文档。',
        searchPlaceholder: '搜索资源、标签…',
        searchAria: '搜索资源',
        filterAria: '资源分类筛选',
        all: '全部',
        statusEmpty: '没有匹配的资源',
        statusCount: (n: number) => `共 ${n} 篇资源`,
        statusKeyword: (q: string) => ` · 关键词「${q}」`,
        statusCategory: (c: string) => ` · 分类「${c}」`,
        emptyTitle: '没有找到匹配的资源',
        emptyDesc: '换个关键词试试，或者欢迎向社区贡献新的资源。',
        reset: '清空筛选条件',
        readMore: '阅读全文',
        minRead: (n: number) => `约 ${n} 分钟`,
        contributeKicker: 'Open Source · Co-build',
        contributeTitle: '和伙伴一起，让资源中心持续生长',
        contributeDesc:
          '每篇资源都是一个 Markdown 文件。新增内容只需在对应目录创建文件，提交 PR 后即可自动生成页面。',
        step1Title: 'Fork 仓库',
        step1Desc: '复制本项目到你的 GitHub 账号。',
        step2Title: '新增 Markdown 资源',
        step2Desc: '在 docs/ 对应分类目录下新增项目目录或 Markdown 文件。',
        step3Title: '提交 Pull Request',
        step3Desc: '运行 npm run build 验证并构建，审核通过后自动部署上线。',
        repo: '前往 GitHub 仓库',
        feedback: '反馈与建议',
      }
    : {
        eyebrow: 'Overseas Partner Resource Hub',
        heroTitle1: 'Partner Resource Hub',
        heroTitle2: 'One place for resources that take you global',
        heroDesc:
          'Solutions, demos, migration guides and tools. Every resource is written in Markdown so you can learn the details, steps and best practices like reading a blog.',
        browse: 'Browse resources',
        contribute: 'How to contribute',
        statCategories: 'Categories',
        statCategoriesUnit: 'types',
        statResources: 'Resources',
        statResourcesUnit: 'posts',
        statContribute: 'Built by',
        statContributeNum: 'Open',
        statContributeUnit: 'source',
        resourcesKicker: 'Latest Articles',
        resourcesTitle: 'Featured Resources',
        resourcesDesc: 'Filter by category or search keywords to quickly find the resource you need.',
        searchPlaceholder: 'Search resources, tags…',
        searchAria: 'Search resources',
        filterAria: 'Filter resources by category',
        all: 'All',
        statusEmpty: 'No matching resources',
        statusCount: (n: number) => `${n} resources`,
        statusKeyword: (q: string) => ` · keyword “${q}”`,
        statusCategory: (c: string) => ` · category “${c}”`,
        emptyTitle: 'No matching resources',
        emptyDesc: 'Try another keyword, or contribute a new resource to the community.',
        reset: 'Clear filters',
        readMore: 'Read more',
        minRead: (n: number) => `${n} min read`,
        contributeKicker: 'Open Source · Co-build',
        contributeTitle: 'Grow the hub together with partners',
        contributeDesc:
          'Every resource is a Markdown file. Add a new one in the right folder and open a pull request — the page is generated automatically.',
        step1Title: 'Fork the repository',
        step1Desc: 'Copy the project to your GitHub account.',
        step2Title: 'Add a Markdown resource',
        step2Desc: 'Create a project folder or Markdown file under the matching folder in docs/.',
        step3Title: 'Open a Pull Request',
        step3Desc: 'Run npm run build to validate and build; the site deploys after review.',
        repo: 'Go to GitHub repository',
        feedback: 'Feedback',
      }
);

const resources = computed(() => contentData.resources);
const categories = computed(() => contentData.categories);

const filter = ref<'all' | string>('all');
const query = ref('');
const searchInput = ref<HTMLInputElement | null>(null);

function tr(resource: any) {
  return resource.translations[lang.value] || resource.translations.en;
}

function cardLink(resource: any) {
  return withBase(tr(resource).route);
}

const visible = computed(() => {
  const q = query.value.trim().toLowerCase();
  return resources.value.filter((r: any) => {
    if (filter.value !== 'all' && r.category !== filter.value) return false;
    if (!q) return true;
    const t = tr(r);
    const haystack = [
      t.title,
      t.excerpt,
      categoryName(r.categoryName, lang.value),
      ...(t.tags || []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
});

const statusText = computed(() => {
  const t = texts.value;
  const n = visible.value.length;
  const q = query.value.trim();
  if (n === 0) return t.statusEmpty;
  return (
    t.statusCount(n) +
    (q ? t.statusKeyword(q) : '') +
    (filter.value !== 'all'
      ? t.statusCategory(
          categoryName(
            categories.value.find((c: any) => c.id === filter.value)?.name,
            lang.value
          )
        )
      : '')
  );
});

function selectFilter(id: string) {
  filter.value = id;
  try {
    const url = new URL(window.location.href);
    if (id === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', id);
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch {}
}

function resetFilters() {
  query.value = '';
  selectFilter('all');
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target as HTMLElement | null;
  if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
  if (target?.isContentEditable) return;
  event.preventDefault();
  searchInput.value?.focus();
}

const feedbackHref = ref('');
const repoHref = 'https://github.com/huaweicloud-samples/partner-resource-hub';

onMounted(() => {
  feedbackHref.value = feedbackUrl(lang.value);
  try {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    if (category && categories.value.some((c: any) => c.id === category)) {
      selectFilter(category);
    }
  } catch {}
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div class="prh-home">
    <section class="prh-hero">
      <div class="prh-hero-bg" aria-hidden="true">
        <span class="prh-orb prh-orb-a"></span>
        <span class="prh-orb prh-orb-b"></span>
        <span class="prh-grid-lines"></span>
      </div>
      <div class="prh-container prh-hero-inner">
        <p class="prh-eyebrow">
          <span class="prh-pulse-dot" aria-hidden="true"></span>
          {{ texts.eyebrow }}
        </p>
        <h1>
          {{ texts.heroTitle1 }}<br />
          <span class="prh-gradient-text">{{ texts.heroTitle2 }}</span>
        </h1>
        <p class="prh-hero-desc">{{ texts.heroDesc }}</p>
        <div class="prh-hero-cta">
          <a class="prh-btn prh-btn-primary" href="#resources">
            {{ texts.browse }}
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="currentColor" d="m13.2 5.8 6.2 6.2-6.2 6.2-1.4-1.4 3.8-3.8H4.6v-2h11l-3.8-3.8 1.4-1.4Z" />
            </svg>
          </a>
          <a class="prh-btn prh-btn-ghost" href="#contribute">{{ texts.contribute }}</a>
        </div>
        <dl class="prh-hero-stats">
          <div>
            <dt>{{ texts.statCategories }}</dt>
            <dd>
              <span class="prh-stat-num">{{ categories.length }}</span>
              <span class="prh-stat-unit">{{ texts.statCategoriesUnit }}</span>
            </dd>
          </div>
          <div>
            <dt>{{ texts.statResources }}</dt>
            <dd>
              <span class="prh-stat-num">{{ resources.length }}</span>
              <span class="prh-stat-unit">{{ texts.statResourcesUnit }}</span>
            </dd>
          </div>
          <div>
            <dt>{{ texts.statContribute }}</dt>
            <dd>
              <span class="prh-stat-num prh-stat-num-text">{{ texts.statContributeNum }}</span>
              <span class="prh-stat-unit">{{ texts.statContributeUnit }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <section id="resources" class="prh-section prh-resources">
      <div class="prh-container">
        <div class="prh-section-head">
          <div>
            <p class="prh-section-kicker">{{ texts.resourcesKicker }}</p>
            <h2 class="prh-section-title">{{ texts.resourcesTitle }}</h2>
            <p class="prh-section-desc">{{ texts.resourcesDesc }}</p>
          </div>
          <div class="prh-search-box">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="currentColor" d="M10.5 3a7.5 7.5 0 1 0 4.55 13.46l4.25 4.24 1.41-1.41-4.24-4.25A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z" />
            </svg>
            <input
              ref="searchInput"
              v-model="query"
              type="search"
              :placeholder="texts.searchPlaceholder"
              :aria-label="texts.searchAria"
              autocomplete="off"
            />
            <kbd aria-hidden="true">/</kbd>
          </div>
        </div>

        <div class="prh-filter-bar" role="group" :aria-label="texts.filterAria">
          <button
            class="prh-filter-btn"
            :class="{ 'is-active': filter === 'all' }"
            type="button"
            :aria-pressed="filter === 'all'"
            @click="selectFilter('all')"
          >
            {{ texts.all }} <span class="prh-count">{{ resources.length }}</span>
          </button>
          <button
            v-for="category in categories"
            :key="category.id"
            class="prh-filter-btn"
            :class="{ 'is-active': filter === category.id }"
            type="button"
            :aria-pressed="filter === category.id"
            @click="selectFilter(category.id)"
          >
            {{ categoryName(category.name, lang) }}
            <span class="prh-count">
              {{ resources.filter((r: any) => r.category === category.id).length }}
            </span>
          </button>
        </div>

        <p class="prh-result-status" aria-live="polite">{{ statusText }}</p>

        <div v-if="visible.length" class="prh-card-grid">
          <article
            v-for="resource in visible"
            :key="resource.slug"
            class="prh-card"
            :data-category="resource.category"
          >
            <div class="prh-card-top">
              <span class="prh-card-icon" :class="`prh-icon-${resource.category}`" aria-hidden="true" v-html="RESOURCE_ICONS[resource.category] || RESOURCE_ICONS.tool"></span>
              <span class="prh-badge" :class="`prh-badge-${resource.category}`">
                {{ categoryName(resource.categoryName, lang) }}
              </span>
            </div>
            <h3>
              <a :href="cardLink(resource)">{{ tr(resource).title }}</a>
            </h3>
            <p>{{ tr(resource).excerpt }}</p>
            <ul class="prh-tags">
              <li v-for="tag in tr(resource).tags" :key="tag">{{ tag }}</li>
            </ul>
            <div class="prh-card-foot">
              <span class="prh-card-meta">
                {{ formatDate(resource.date, lang) }} · {{ texts.minRead(Number(tr(resource).readingTime) || 1) }}
              </span>
              <a class="prh-card-link" :href="cardLink(resource)">
                {{ texts.readMore }} <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>

        <div v-else class="prh-empty-state">
          <svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true">
            <path fill="currentColor" d="M10.5 3a7.5 7.5 0 1 0 4.55 13.46l4.25 4.24 1.41-1.41-4.24-4.25A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z" />
          </svg>
          <h3>{{ texts.emptyTitle }}</h3>
          <p>{{ texts.emptyDesc }}</p>
          <button class="prh-btn prh-btn-primary" type="button" @click="resetFilters">
            {{ texts.reset }}
          </button>
        </div>
      </div>
    </section>

    <section id="contribute" class="prh-section prh-contribute">
      <div class="prh-container">
        <div class="prh-contribute-panel">
          <p class="prh-section-kicker prh-kicker-light">{{ texts.contributeKicker }}</p>
          <h2>{{ texts.contributeTitle }}</h2>
          <p class="prh-contribute-desc">{{ texts.contributeDesc }}</p>
          <ol class="prh-steps">
            <li>
              <span>1</span>
              <div>
                <strong>{{ texts.step1Title }}</strong>
                <p>{{ texts.step1Desc }}</p>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <strong>{{ texts.step2Title }}</strong>
                <p>{{ texts.step2Desc }}</p>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <strong>{{ texts.step3Title }}</strong>
                <p>{{ texts.step3Desc }}</p>
              </div>
            </li>
          </ol>
          <div class="prh-contribute-cta">
            <a class="prh-btn prh-btn-light" :href="repoHref" target="_blank" rel="noopener">
              {{ texts.repo }}
            </a>
            <a class="prh-btn prh-btn-outline-light" :href="feedbackHref" target="_blank" rel="noopener">
              {{ texts.feedback }}
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
