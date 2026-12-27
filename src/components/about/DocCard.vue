<script setup>
const props = defineProps({
  doc: { type: Object, required: true },
  letter: Boolean,
  tall: Boolean
})
defineEmits(['open'])

const small = require(`../../assets/images/documents/${props.doc.file}-small.webp`)
const full = require(`../../assets/images/documents/${props.doc.file}.webp`)
</script>

<template>
  <!-- без JavaScript ссылка просто открывает скан -->
  <a v-reveal class="card doc" :class="{ letter, tall }" :href="full" target="_blank" @click.exact.prevent="$emit('open', { ...doc, full })">
    <span class="doc-scan"><img :src="small" :alt="`Скан: ${doc.title}`" loading="lazy"></span>
    <span class="doc-body">
      <h3>{{ doc.title }}</h3>
      <span v-if="doc.quote" class="quote">{{ doc.quote }}</span>
      <span class="text">{{ doc.text }}</span>
      <span v-if="letter" class="more">Открыть письмо →</span>
    </span>
  </a>
</template>
