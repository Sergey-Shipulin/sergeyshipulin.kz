<script setup>
import { onMounted, ref } from 'vue'
import { PHONE } from '../config'
import { ui } from '../composables/useUi'
import { useWindowEvent } from '../composables/useWindowEvent'
import BaseIcon from './ui/BaseIcon.vue'

// Панель на телефоне: видна после первого экрана и до формы заявки.
const visible = ref(false)

function update() {
  const heroGone = document.querySelector('.hero').getBoundingClientRect().bottom < 0
  const contactIn = document.querySelector('#contact').getBoundingClientRect().top < window.innerHeight
  visible.value = heroGone && !contactIn
}

useWindowEvent('scroll', update, { passive: true })
useWindowEvent('resize', update)
onMounted(update)
</script>

<template>
  <div class="sticky-cta" :class="{ show: visible }">
    <button class="btn btn-ghost call" type="button" aria-label="Открыть чат" @click="ui.chatOpen = true"><BaseIcon name="chat" /></button>
    <a class="btn btn-ghost call" :href="PHONE.href" aria-label="Позвонить"><BaseIcon name="phone" /></a>
    <a class="btn btn-primary btn-block" href="#contact">Бесплатная диагностика</a>
  </div>
</template>
