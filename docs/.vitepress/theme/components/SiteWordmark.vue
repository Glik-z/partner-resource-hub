<script setup lang="ts">
defineProps<{ english: boolean }>();
</script>

<template>
  <span class="wordmark">
    <span class="visually-hidden">{{ english ? 'Partner Resource Hub' : '海外伙伴资源中心' }}</span>
    <span aria-hidden="true">
      <svg v-if="english" class="primary english" width="168" height="20" viewBox="0 0 168 20">
        <text x="0" y="16" textLength="168" lengthAdjust="spacingAndGlyphs" fill="currentColor">Partner Resource Hub</text>
      </svg>
      <svg :class="english ? 'subtitle chinese' : 'primary'" width="168" :height="english ? 11 : 20"
        :viewBox="english ? '0 0 159 11' : '0 0 168 20'" preserveAspectRatio="none"
        fill="none" stroke="currentColor" stroke-width="2.08">
        <g transform="translate(0 0)"><path stroke-width="1.86" d="M1.7 1.6l3.3 2.3 M1 7l3.5 2.3 M1.8 18.7l3-6.1 M9.3 1L6 6.7 M8 2.8h11 M5.6 11H19.6 M18.9 16H7L8.1 6.5h8.8L16 17q-.1 1.5-1.7 1.5h-2.1"/><path stroke-width="1.46" d="M10.6 8.1l2.6 1.3 M10.1 12.9l2.6 1.3"/></g>
        <g transform="translate(21 0)"><path d="M6 1Q4.5 6 1.2 10 M4.9 4H10Q9.1 14.2 1.9 18.2 M3.1 8.6l5 3.5 M13.2 1V19.2 M13.2 7l6 4.3"/></g>
        <g transform="translate(42 0)"><path d="M6.3 1Q4.5 6.2 1 10 M4.4 5.8v13.4 M7.3 5.2l2.1 4.7 M18.7 4.5l-2.8 5.1 M13 1v4.8q0 8-6.2 12.5 M13 5.8q.2 8.2 6.2 12.5"/></g>
        <g transform="translate(63 0)"><path d="M6.3 1Q4.5 6.2 1 10 M4.4 5.8v13.4 M8 2.6l2.3 4 M18.4 2.6l-2.6 4 M7.2 9H19 M6.7 14H19.6 M13 1V19.2"/></g>
        <g transform="translate(85 0)"><path stroke-width="1.86" d="M1.5 1.7l4.1 1.9 M1 7.8l5-2.3 M10.3 1L7.2 5.1 M9.2 2.5h8.9L16.6 5.6 M12.4 4Q11.8 7.9 6.4 8.4 M12.4 5q1.8 2.6 6.7 3.3 M3.5 15.9V11H16.5v4.9 M10 13.1v.4q0 4.1-8.7 4.9 M11 15.8l7.8 2.7"/></g>
        <g transform="translate(106 0)"><path stroke-width="1.86" d="M1.5 1.8l3.4 2.5 M1 7l3.6 2.4 M1.4 18.1l2.5-5.8 M19.2 2H6.6v8.5q0 4.8-2.2 8 M13.3 2l-1 3 M9.8 5.3h8v6.3h-8z M13.7 12v5q0 1.3-1.3 1.3h-1.5 M10.7 13.4l-2.6 3.8 M16.5 13.4l2.5 4"/><path stroke-width="1.46" d="M10 8.45h7.4"/></g>
        <g transform="translate(127 0)"><path d="M2.4 14.6V5h15.2v9.6 M2.4 13h15.2 M10 1v18.3"/></g>
        <g transform="translate(148 0)"><path d="M3.5 7.1Q3 12.5 1.4 15.7 M6.7 5.6v9.7q0 2.4 2.4 2.4h3.4q1.9 0 2.2-2.1l.3-2.4 M8.7 1.5l4.6 4.1 M16.1 6.7q1.8 4 2.8 8.2"/></g>
      </svg>
      <svg v-if="!english" class="subtitle" width="168" height="11" viewBox="0 0 168 11">
        <text x="0" y="9" textLength="168" fill="currentColor">PARTNER RESOURCE HUB</text>
      </svg>
    </span>
  </span>
</template>

<style scoped>
.wordmark {
  display: block;
  color: #242936;
}

:global(.dark .VPNavBarTitle .wordmark) {
  color: #f2f3f7;
}

svg {
  display: block;
}

.subtitle {
  margin-top: 2px;
  color: var(--vp-c-text-2);
  font: 600 9px var(--vp-font-family-base);
}

.english {
  font: 750 18.5px var(--vp-font-family-base);
  letter-spacing: -0.035em;
}

/* Keep each glyph's position so the smaller Chinese line spans the full wordmark. */
.chinese path {
  transform: scale(.55);
}

@media (max-width: 767px) {
  .primary {
    width: 151px;
    height: 18px;
  }

  .subtitle {
    display: none;
  }
}
</style>
