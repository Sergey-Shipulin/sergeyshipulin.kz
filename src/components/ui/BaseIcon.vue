<script setup>
import { icons } from '../../data/icons'

defineProps({
  name: { type: String, required: true },
  stroke: { type: [Number, String], default: 2 }
})
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -- разметка иконок лежит в data/icons.js -->
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" :stroke-width="stroke" stroke-linecap="round" stroke-linejoin="round" v-html="icons[name]"></svg>
</template>
