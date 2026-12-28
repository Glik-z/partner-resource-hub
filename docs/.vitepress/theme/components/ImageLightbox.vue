<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue';

function onClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null;
  if (!target || target.tagName !== 'IMG') return;
  if (!target.closest('.vp-doc')) return;
  if (target.closest('a')) return;
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  const image = target as HTMLImageElement;
  event.preventDefault();
  openDialog(image);
}

function openDialog(image: HTMLImageElement) {
  const dialog = document.createElement('dialog');
  dialog.className = 'prh-image-viewer';
  dialog.setAttribute('aria-label', image.alt || 'Preview image');

  const toolbar = document.createElement('div');
  toolbar.className = 'prh-viewer-tools';

  const download = document.createElement('a');
  download.href = image.currentSrc || image.src;
  download.download = '';
  download.textContent = document.documentElement.lang.startsWith('zh') ? '下载图片' : 'Download';

  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = document.documentElement.lang.startsWith('zh') ? '关闭' : 'Close';
  close.addEventListener('click', () => dialog.close());

  toolbar.append(download, close);

  const frame = document.createElement('div');
  frame.className = 'prh-image-frame';
  const full = image.cloneNode(false) as HTMLImageElement;
  full.loading = 'eager';
  full.addEventListener('click', () => full.classList.toggle('is-original'));
  frame.append(full);

  dialog.append(toolbar, frame);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}

onMounted(() => {
  document.addEventListener('click', onClick);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', onClick);
});
</script>

<template>
  <span hidden></span>
</template>
