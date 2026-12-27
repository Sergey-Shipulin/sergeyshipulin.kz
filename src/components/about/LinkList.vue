<script setup>
import { ref } from 'vue'

const VISIBLE = 6
defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true },
  more: { type: String, required: true }
})
const open = ref(false)
</script>

<template>
  <div v-reveal class="card about-links">
    <h3>{{ title }}</h3>
    <ul>
      <li v-for="(item, i) in items" v-show="open || i < VISIBLE" :key="item.url">
        <a :href="item.url" target="_blank" rel="noopener">
          <span>{{ item.title }}<small>{{ item.source }}</small></span><i aria-hidden="true">→</i>
        </a>
      </li>
    </ul>
    <button type="button" class="text-link" :aria-expanded="open" @click="open = !open">{{ open ? 'Свернуть ↑' : `${more} ↓` }}</button>
  </div>
</template>
