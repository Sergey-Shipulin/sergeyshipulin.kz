<script setup>
import { ref } from 'vue'
import ToolStatus from './ToolStatus.vue'

// На компьютере — таблица. На телефоне строки превращаются в карточки,
// а в длинных таблицах (без flat) ещё и сворачиваются: открыта одна строка.
const props = defineProps({
  head: { type: Array, required: true },
  rows: { type: Array, required: true },
  widths: { type: Array, default: () => [] },
  big: Boolean, // крупный заголовок строки
  flat: Boolean,
  hot: { type: Number, default: -1 },
  titleCol: { type: Number, default: 0 }, // колонка-заголовок карточки на телефоне
  meta: { type: Number, default: -1 }, // колонка-подпись под заголовком карточки
  metaPrefix: { type: String, default: '' }
})

const open = ref(0)
const toggle = i => { open.value = open.value === i ? -1 : i }
const metaText = row => {
  const cell = row[props.meta]
  return cell ? props.metaPrefix + (cell.label || cell) : ''
}
</script>

<template>
  <table v-reveal class="tool-table" :class="{ big, flat }">
    <colgroup><col v-for="(h, i) in head" :key="i" :style="{ width: widths[i] }"></colgroup>
    <thead>
      <tr><th v-for="h in head" :key="h" scope="col">{{ h }}</th></tr>
    </thead>
    <tbody>
      <tr v-for="(row, r) in rows" :key="r" :class="{ hot: r === hot, open: open === r }">
        <template v-for="(cell, c) in row" :key="c">
          <component :is="c === titleCol ? 'th' : 'td'" :scope="c === titleCol ? 'row' : null" :class="{ title: c === titleCol, meta: c === meta && !cell.label }" :data-label="head[c]">
            <button v-if="c === titleCol && !flat" class="tool-row-toggle" type="button" :aria-expanded="open === r" @click="toggle(r)">
              <span>{{ cell }}<small v-if="metaText(row)">{{ metaText(row) }}</small></span>
              <i aria-hidden="true"></i>
            </button>
            <template v-if="cell.label"><ToolStatus :status="cell.status">{{ cell.label }}</ToolStatus><span class="tool-cell-text">{{ cell.text }}</span></template>
            <span v-else class="tool-cell-text">{{ cell }}</span>
          </component>
        </template>
      </tr>
    </tbody>
  </table>
</template>
