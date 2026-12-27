<script setup>
import PageCrumbs from '../PageCrumbs.vue'

// parents — страницы между главной и текущей: [{ name, path }]
defineProps({
  crumb: { type: String, required: true },
  parents: { type: Array, default: () => [] },
  title: { type: String, required: true },
  accent: { type: String, required: true },
  lead: { type: String, required: true }
})
</script>

<template>
  <section class="hero tool-hero">
    <div class="wrap">
      <PageCrumbs :parents="parents" :current="crumb" />
      <div v-spot class="tool-hero-card spot">
        <div class="tool-intro">
          <h1>{{ title }} <span class="accent-word">{{ accent }}</span></h1>
          <div>
            <p class="tool-lead">{{ lead }}</p>
            <div class="hero-cta"><slot name="actions" /></div>
          </div>
        </div>
        <slot />
      </div>
    </div>
  </section>
</template>
