<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useData, withBase } from 'vitepress';
import { FEEDBACK_REPO, feedbackUrl, normalizeLang } from '../utils';

const { lang: siteLang } = useData();
const lang = computed(() => normalizeLang(siteLang.value));

const texts = computed(() =>
  lang.value === 'zh'
    ? {
      tagline: '海外伙伴资源中心 · 汇聚解决方案、Demo、迁移指导与工具。',
      resources: '资源中心',
      contribute: '参与共建',
      feedback: '反馈与建议',
      note: '由华为云内部团队维护',
    }
    : {
      tagline: 'Overseas Partner Resource Hub · Solutions, demos, migration guides, and tools.',
      resources: 'Resources',
      contribute: 'Contribute',
      feedback: 'Feedback & suggestions',
      note: 'Maintained by Huawei Cloud internal team',
    }
);

const resourcesLink = computed(() =>
  withBase(lang.value === 'zh' ? '/#resources' : '/en/#resources')
);
const contributeLink = computed(() =>
  withBase(lang.value === 'zh' ? '/#contribute' : '/en/#contribute')
);

const feedbackHref = ref(FEEDBACK_REPO + '/issues/new');
function updateFeedback() {
  feedbackHref.value = feedbackUrl(lang.value);
}
onMounted(updateFeedback);
watch(lang, updateFeedback);

const year = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer">
    <div class="footer-container footer-inner">
      <div class="footer-brand">
        <strong>Partner Resource Hub</strong>
        <p>{{ texts.tagline }}</p>
      </div>
      <div class="footer-links">
        <a :href="resourcesLink">{{ texts.resources }}</a>
        <a :href="contributeLink">{{ texts.contribute }}</a>
        <a :href="feedbackHref" target="_blank" rel="noopener">{{ texts.feedback }}</a>
        <a :href="FEEDBACK_REPO" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
    <div class="footer-container footer-bottom">
      <p>© {{ year }} Partner Resource Hub · {{ texts.note }}</p>
    </div>
  </footer>
</template>
