<template>
  <span class="badge">
    <slot />
  </span>
</template>

<script setup lang="ts">
// 通用 Badge 组件，仅负责展示样式和插槽内容
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 8px;
  border-radius: 999px;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 11px;
  font-weight: 500;
}

.badge a {
  color: inherit;
  text-decoration: none;
}

.badge a:hover {
  text-decoration: underline;
}
</style>

