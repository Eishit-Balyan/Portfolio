<script setup lang="ts">
defineProps<{
  category: string
  date?: string
  status?: string
  tags?: string[]
}>()
</script>

<template>
  <div class="fn-article-meta">
    <div class="fn-article-meta-row">
      <span class="fn-meta-category">{{ category }}</span>
      <span v-if="date" class="fn-meta-sep">·</span>
      <span v-if="date" class="fn-meta-mono">{{ date }}</span>
      <span v-if="status" class="fn-meta-sep">·</span>
      <span v-if="status" class="fn-meta-status">{{ status }}</span>
    </div>
    <div v-if="tags && tags.length" class="fn-meta-tags">
      <span v-for="tag in tags" :key="tag" class="fn-meta-tag">{{ tag }}</span>
    </div>
  </div>
</template>
