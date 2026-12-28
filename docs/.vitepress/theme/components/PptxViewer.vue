<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import { normalizeLang } from '../utils';

const props = defineProps<{
  src: string;
  label?: string;
}>();

const { lang: siteLang, site } = useData();
const lang = computed(() => normalizeLang(siteLang.value));

const t = computed(() =>
  lang.value === 'zh'
    ? {
        download: '下载 PPTX',
        loading: '正在读取演示文稿…',
        failed: '无法预览，请下载原件查看。',
        prev: '上一页',
        next: '下一页',
        full: '全屏',
      }
    : {
        download: 'Download PPTX',
        loading: 'Loading presentation…',
        failed: 'Preview unavailable. Please download the original file.',
        prev: 'Previous',
        next: 'Next',
        full: 'Fullscreen',
      }
);

const container = ref<HTMLElement | null>(null);
const stage = ref<HTMLElement | null>(null);
const index = ref(0);
const slideCount = ref(0);
const status = ref('');
const loaded = ref(false);
const failed = ref(false);
let viewer: any = null;

const srcUrl = computed(() => {
  const base = (site.value.base || '/').replace(/\/+$/, '');
  if (base && props.src.startsWith(`${base}/`)) return props.src;
  return withBase(props.src);
});
const title = computed(() => props.label || props.src.split('/').pop() || 'Presentation');

async function show(next: number) {
  if (!viewer || next < 0 || next >= slideCount.value) return;
  try {
    status.value = t.value.loading;
    await viewer.renderSlide(next);
    index.value = next;
    status.value = `${index.value + 1} / ${slideCount.value}`;
  } catch {
    fail();
  }
}

function fail() {
  if (viewer) {
    try {
      viewer.destroy?.();
    } catch {}
    viewer = null;
  }
  failed.value = true;
  loaded.value = false;
  status.value = t.value.failed;
}

async function loadSlides() {
  status.value = t.value.loading;
  try {
    const mod = await import('@aiden0z/pptx-renderer/browser');
    const response = await fetch(srcUrl.value);
    if (!response.ok) throw new Error(String(response.status));
    if (!stage.value) throw new Error('Missing stage');
    viewer = await mod.PptxViewer.open(await response.arrayBuffer(), stage.value, {
      renderMode: 'slide',
      externalMedia: 'block',
      zipLimits: mod.RECOMMENDED_ZIP_LIMITS,
    });
    if (!viewer.slideCount) throw new Error('Empty presentation');
    slideCount.value = viewer.slideCount;
    index.value = 0;
    loaded.value = true;
    status.value = `1 / ${slideCount.value}`;
  } catch {
    fail();
  }
}

function onKeydown(event: KeyboardEvent) {
  if (!viewer) return;
  if (event.key === 'ArrowLeft') show(index.value - 1);
  if (event.key === 'ArrowRight') show(index.value + 1);
}

function toggleFullscreen() {
  if (!container.value) return;
  if (document.fullscreenElement) document.exitFullscreen();
  else container.value.requestFullscreen?.();
}

onMounted(() => {
  loadSlides();
});

onBeforeUnmount(() => {
  try {
    viewer?.destroy?.();
  } catch {}
  viewer = null;
});
</script>

<template>
  <div
    ref="container"
    class="prh-slides"
    tabindex="0"
    @keydown="onKeydown"
  >
    <div class="prh-viewer-tools">
      <strong>{{ title }}</strong>
      <a :href="srcUrl" download>{{ t.download }}</a>
    </div>
    <div ref="stage" class="prh-slide-stage" :aria-busy="!loaded && !failed"></div>
    <div class="prh-slide-controls">
      <template v-if="loaded">
        <button type="button" :disabled="index === 0" @click="show(index - 1)">
          {{ t.prev }}
        </button>
        <span role="status" class="prh-slide-status">{{ status }}</span>
        <button
          type="button"
          :disabled="index >= slideCount - 1"
          @click="show(index + 1)"
        >
          {{ t.next }}
        </button>
        <button type="button" class="prh-fullscreen-btn" @click="toggleFullscreen">
          {{ t.full }}
        </button>
      </template>
      <span v-else role="status" class="prh-slide-status">{{ status }}</span>
    </div>
  </div>
</template>
