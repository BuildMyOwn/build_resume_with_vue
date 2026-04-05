<template>
  <section class="card">
    <slot />
  </section>
</template>

<script setup lang="ts">
// 通用卡片组件，负责外层容器样式
</script>

<style scoped>
.card {
  margin-top: 14px;
  padding: 14px 16px;
  border-radius: 8px;
  background: linear-gradient(135deg, #f9fafb, #eff6ff);
  border: 1px solid #e2e8f0;
  /* 避免卡片在打印时被分页截断 */
  page-break-inside: avoid;
}

.card:first-child {
  margin-top: 0;
}
</style>

