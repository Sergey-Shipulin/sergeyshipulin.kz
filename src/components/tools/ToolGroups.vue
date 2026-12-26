<script setup>
import { ref } from 'vue'

// Чек-лист или нумерованные шаги. На компьютере группы стоят рядом,
// на телефоне сворачиваются, открыта одна.
const props = defineProps({
  id: { type: String, required: true },
  groups: { type: Array, required: true },
  numbered: Boolean
})

const open = ref(0)
const toggle = i => { open.value = open.value === i ? -1 : i }

const plural = n => n % 10 === 1 && n % 100 !== 11 ? 'пункт'
  : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'пункта' : 'пунктов'
const meta = g => g.meta || `${g.items.length} ${plural(g.items.length)}`
const offset = i => props.groups.slice(0, i).reduce((sum, g) => sum + g.items.length, 0)
</script>

<template>
  <div class="tool-grid" :style="{ '--cols': groups.length }">
    <div v-for="(g, i) in groups" :key="g.title" v-reveal class="card tool-group" :class="{ open: open === i }">
      <h3>{{ g.title }}</h3>
      <button class="tool-row-toggle" type="button" :aria-expanded="open === i" @click="toggle(i)">
        <span>{{ g.title }}<small>{{ meta(g) }}</small></span>
        <i aria-hidden="true"></i>
      </button>
      <component :is="numbered ? 'ol' : 'ul'" class="tool-items">
        <li v-for="([title, text], k) in g.items" :key="title">
          <template v-if="numbered">
            <span class="num">{{ offset(i) + k + 1 }}</span>
            <div><b>{{ title }}</b><p>{{ text }}</p></div>
          </template>
          <label v-else :for="`${id}-${i}-${k}`">
            <input :id="`${id}-${i}-${k}`" type="checkbox">
            <span><b>{{ title }}</b><span class="hint">{{ text }}</span></span>
          </label>
        </li>
      </component>
    </div>
  </div>
</template>
