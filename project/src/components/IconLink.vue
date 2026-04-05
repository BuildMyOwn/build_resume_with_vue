<template>
  <a
    class="icon-link"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="ariaLabel || title"
    :title="title"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h7v2H7v10h10v-5h2v7H5V5Z"
        fill="currentColor"
      />
    </svg>
    <span class="sr-only">打开网页</span>
  </a>
</template>

<script setup lang="ts">
defineProps<{
  href: string;
  title?: string;
  ariaLabel?: string;
}>();
</script>

