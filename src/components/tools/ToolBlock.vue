<script setup>
import ToolGroups from './ToolGroups.vue'
import ToolStatus from './ToolStatus.vue'
import ToolTable from './ToolTable.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ToolTable v-if="block.type === 'table'" v-bind="{ ...block, type: undefined }" />

  <ToolGroups v-else-if="block.type === 'groups'" id="steps" :groups="block.groups" :numbered="block.numbered" />

  <div v-else-if="block.type === 'cards'" class="tool-grid tool-list" :class="{ small: block.small }" :style="{ '--cols': block.items.length }">
    <div v-for="[title, text] in block.items" :key="title" v-reveal v-spot class="card spot"><h3>{{ title }}</h3><p>{{ text }}</p></div>
  </div>

  <div v-else-if="block.type === 'steps'" class="tool-grid tool-list accent" :class="{ long: block.items.length > 4 }" :style="{ '--cols': block.items.length }">
    <div v-for="([title, text], i) in block.items" :key="title" v-reveal class="card" :class="{ hot: i === block.hot }"><h3>{{ title }}</h3><p>{{ text }}</p></div>
  </div>

  <div v-else-if="block.type === 'days'" class="tool-grid tool-list days" :style="{ '--cols': block.items.length }">
    <div v-for="([title, text], i) in block.items" :key="title" v-reveal class="card" :class="{ hot: i === block.items.length - 1 }"><h3>{{ title }}</h3><p>{{ text }}</p></div>
  </div>

  <div v-else-if="block.type === 'rhythm'" v-reveal class="tool-rhythm">
    <div v-for="[title, text] in block.items" :key="title"><h3>{{ title }}</h3><p>{{ text }}</p></div>
  </div>

  <div v-else-if="block.type === 'quotes'" class="tool-grid" :style="{ '--cols': block.items.length }">
    <div v-for="q in block.items" :key="q.label" v-reveal class="card tool-quote" :class="{ hot: q.good }">
      <span class="label" :class="q.good ? 'ok' : 'bad'">{{ q.label }}</span>
      <h3>«{{ q.quote }}»</h3>
      <p>{{ q.text }}</p>
    </div>
  </div>

  <div v-else-if="block.type === 'statuses'" class="tool-grid" :style="{ '--cols': block.items.length }">
    <div v-for="s in block.items" :key="s.label" v-reveal class="card tool-quote"><ToolStatus :status="s.status">{{ s.label }}</ToolStatus><h3>{{ s.text }}</h3></div>
  </div>

  <div v-else-if="block.type === 'numbers'" v-reveal class="tool-numbers" :class="{ arrows: block.arrows }">
    <div v-for="[value, text] in block.items" :key="value"><b>{{ value }}</b><span>{{ text }}</span></div>
  </div>

  <p v-else-if="block.type === 'formula'" v-reveal class="tool-formula">{{ block.text }}</p>

  <div v-else-if="block.type === 'economics'" class="tool-grid" :style="{ '--cols': block.items.length }">
    <div v-for="e in block.items" :key="e.title" v-reveal class="card tool-economics">
      <h3>{{ e.title }}</h3>
      <dl><div v-for="[k, v] in e.rows" :key="k"><dt>{{ k }}</dt><dd>{{ v }}</dd></div></dl>
      <b :class="e.good ? 'ok' : 'bad'">{{ e.total }}</b>
      <small>{{ e.note }}</small>
    </div>
  </div>

  <ol v-else-if="block.type === 'questions'" v-reveal class="tool-questions">
    <li v-for="q in block.items" :key="q">{{ q }}</li>
  </ol>

  <div v-else-if="block.type === 'bars'" v-reveal class="card tool-bars">
    <div v-for="b in block.items" :key="b.date" class="tool-bar" :style="{ '--v': b.value }">
      <div class="col"><b>{{ b.value }}%</b><i></i></div>
      <time>{{ b.date }}</time>
      <strong>{{ b.fact }}</strong>
      <p>{{ b.text }}</p>
    </div>
  </div>

  <p v-else-if="block.type === 'note'" class="tool-note">{{ block.text }}</p>
</template>
