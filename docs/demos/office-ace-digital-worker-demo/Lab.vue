<script setup>
import { ref, onBeforeUnmount } from 'vue'
import lab from './files/lab.html?raw'

defineProps({ lang: String })
const height = ref(720)
let observer
function fit(event) {
  observer?.disconnect()
  const main = event.target.contentDocument.querySelector('main')
  if (!main) return
  observer = new ResizeObserver(() => { height.value = main.offsetHeight + 4 })
  observer.observe(main)
}
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <iframe
    :title="lang === 'zh' ? '数字员工交互演示' : 'Digital worker playground'"
    :srcdoc="lab.replace('<html ', '<html data-locale=&quot;' + lang + '&quot; ')"
    :style="{ width: '100%', height: height + 'px', border: 0, display: 'block' }"
    @load="fit"
  />
</template>
