<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { drawGlobe } from '../globe';

const props = defineProps<{ paused: boolean }>();
const canvas = ref<HTMLCanvasElement>();
let dispose: (() => void) | undefined;

onMounted(() => {
  const el = canvas.value!;
  const ctx = el.getContext('2d');
  if (!ctx) return;
  const hero = el.closest('section')!;
  let visible = false;
  let frame = 0;
  let previous = 0;
  let time = 0;
  let y = 0, targetY = 0;

  function paint(now: number) {
    if (previous && !props.paused) {
      const elapsed = (now - previous) / 1000;
      time += elapsed;
      y += (targetY - y) * (1 - Math.exp(-3 * elapsed));
    }
    previous = now;
    drawGlobe(ctx!, el.clientWidth, el.clientHeight, time, y);
    if (!props.paused) frame = requestAnimationFrame(paint);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const scale = Math.min(devicePixelRatio, 2);
    el.width = Math.round(el.clientWidth * scale);
    el.height = Math.round(el.clientHeight * scale);
    ctx!.setTransform(scale, 0, 0, scale, 0, 0);
    previous = 0;
    frame = requestAnimationFrame(paint);
  }

  function move(event: PointerEvent) {
    if (event.pointerType === 'touch' || props.paused) return;
    const box = el.getBoundingClientRect();
    targetY = (event.clientY - box.top) / box.height - 0.5;
  }
  function reset() { targetY = 0; }

  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }, { rootMargin: '-64px 0px 0px' });
  const size = new ResizeObserver(refresh);
  viewport.observe(el);
  size.observe(el);
  hero.addEventListener('pointermove', move);
  hero.addEventListener('pointerleave', reset);
  document.addEventListener('visibilitychange', refresh);
  watch(() => props.paused, refresh);
  dispose = () => {
    cancelAnimationFrame(frame);
    viewport.disconnect();
    size.disconnect();
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerleave', reset);
    document.removeEventListener('visibilitychange', refresh);
  };
});
onBeforeUnmount(() => dispose?.());
</script>

<template>
  <canvas ref="canvas" class="world" aria-hidden="true"></canvas>
</template>

<style scoped>
.world {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  mask-image: radial-gradient(ellipse 45% 40% at 50% 39%, #0000 35%, #0001 61%, #000 92%);
}
.world:lang(en) {
  mask-image: radial-gradient(ellipse 53% 38% at 50% 40%, #0000 42%, #0001 65%, #000 92%);
}
@media (max-width: 800px) {
  .world, .world:lang(en) {
    mask-image: linear-gradient(#000 11%, #0003 26%, #0001 52%, #0008 80%, transparent);
  }
}
</style>
