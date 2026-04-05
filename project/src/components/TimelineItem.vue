<template>
  <div class="timeline-item">
    <slot />
  </div>
</template>

<script setup lang="ts">
// 通用时间线条目组件，内容通过插槽传入
</script>

<style scoped>
.timeline-item {
  position: relative;
  margin-bottom: 10px;
  page-break-inside: avoid;
}

.timeline-item:last-child {
  margin-bottom: 0;
}
</style>

