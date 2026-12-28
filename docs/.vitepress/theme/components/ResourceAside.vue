<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { feedbackUrl, type Lang } from '../utils';

const props = defineProps<{
  translation: any;
  lang: Lang;
}>();

const t = computed(() =>
  props.lang === 'zh'
    ? {
        title: '资源链接',
        feedback: '反馈此资源',
      }
    : {
        title: 'Resource links',
        feedback: 'Feedback on this resource',
      }
);

const feedbackHref = ref('');
function updateFeedback() {
  feedbackHref.value = feedbackUrl(props.lang, props.translation.title);
}
onMounted(updateFeedback);
watch(() => [props.lang, props.translation.title], updateFeedback);
</script>

<template>
  <section class="prh-aside-card prh-aside-feedback">
    <p class="prh-aside-title">{{ t.title }}</p>
    <div class="prh-aside-links">
      <a
        v-if="translation.link"
        class="prh-btn prh-btn-primary prh-aside-btn"
        :href="translation.link"
        target="_blank"
        rel="noopener"
      >
        <span>{{ translation.linkText }}</span>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M5 5h6v2H7v10h10v-4h2v6H5V5Zm8 0h6v6h-2V8.41l-6.3 6.3-1.4-1.42L15.58 7H13V5Z" />
        </svg>
      </a>
      <a class="prh-btn prh-btn-ghost prh-aside-btn" :href="feedbackHref" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v10h2.5v2.3L9.2 15H20V5H4Zm3 3h10v2H7V8Zm0 4h7v2H7v-2Z" />
        </svg>
        <span>{{ t.feedback }}</span>
      </a>
    </div>
  </section>
</template>
