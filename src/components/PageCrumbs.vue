<script setup>
defineProps({
  parents: { type: Array, default: () => [] },
  current: { type: String, required: true }
})
</script>

<template>
  <nav class="crumbs" aria-label="Хлебные крошки">
    <a href="/">Главная</a><span aria-hidden="true">/</span>
    <template v-for="p in parents" :key="p.path"><a :href="p.path">{{ p.name }}</a><span aria-hidden="true">/</span></template>
    <span aria-current="page">{{ current }}</span>
  </nav>
</template>
