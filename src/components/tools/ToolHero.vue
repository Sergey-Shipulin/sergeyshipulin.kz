<script setup>
defineProps({
  crumb: { type: String, default: '' },
  title: { type: String, required: true },
  accent: { type: String, required: true },
  lead: { type: String, required: true }
})
</script>

<template>
  <section class="hero tool-hero">
    <div class="wrap">
      <nav class="crumbs" aria-label="Хлебные крошки">
        <a href="/">Главная</a><span aria-hidden="true">/</span>
        <template v-if="crumb"><a href="/tools/">Инструменты</a><span aria-hidden="true">/</span></template>
        <span aria-current="page">{{ crumb || 'Инструменты' }}</span>
      </nav>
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
