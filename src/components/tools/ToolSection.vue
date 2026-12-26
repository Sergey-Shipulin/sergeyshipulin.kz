<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  lead: { type: String, default: '' }
})
</script>

<template>
  <section class="section">
    <div class="wrap">
      <div v-reveal class="section-head">
        <div>
          <div class="eyebrow">{{ eyebrow }}</div>
          <h2 class="section-title">{{ title }}</h2>
          <p v-if="lead" class="section-lead">{{ lead }}</p>
        </div>
      </div>
      <div class="tool-blocks"><slot /></div>
    </div>
  </section>
</template>
