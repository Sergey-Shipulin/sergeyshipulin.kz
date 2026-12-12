<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { reduceMotion } from '../utils/env'

const steps = [
  { title: 'Определение цели', text: 'Формулируем одну измеримую цель: конкретная цифра и срок. Всё остальное на время спринта уходит на второй план.' },
  { title: 'Определяем ключевое ограничение', text: 'Находим узкое место, которое сильнее всего тормозит движение к цели. Работаем только с ним — так ресурсы концентрируются в точке максимального влияния.' },
  { title: 'Формируем 2–3 гипотезы на спринт', text: 'Формируем 2–3 проверяемые гипотезы: что именно сделать, чтобы снять ограничение, и по какой цифре поймём, что сработало.' },
  { title: 'Тестируем в недельном спринте', text: 'Тестируем гипотезы в недельном спринте и фиксируем результат в цифрах. Ограничение устранено — переходим к следующему. Нет — корректируем гипотезы и запускаем новый спринт.' }
]
const pad = i => String(i + 1).padStart(2, '0')

const root = ref(null)
const current = ref(0)
const detail = ref(0) // текст меняется чуть позже, когда старый погаснет
const fading = ref(false)
const run = ref(0) // новый key перезапускает анимацию полосок
const visible = ref(false)
const hovered = ref(false)
const paused = computed(() => reduceMotion || !visible.value || hovered.value)

let timer
function setStep(i) {
  current.value = i
  run.value++
  fading.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    detail.value = i
    fading.value = false
  }, 220)
}

function onBarEnd(i) {
  if (i === current.value) setStep((i + 1) % steps.length)
}

const hover = (e, on) => { if (e.pointerType === 'mouse') hovered.value = on }

let observer
onMounted(() => {
  observer = new IntersectionObserver(([e]) => { visible.value = e.isIntersecting }, { threshold: 0.3 })
  observer.observe(root.value)
})
onBeforeUnmount(() => {
  observer.disconnect()
  clearTimeout(timer)
})
</script>

<template>
  <div ref="root" v-reveal class="stepper" :class="{ paused }" @pointerenter="hover($event, true)" @pointerleave="hover($event, false)">
    <div class="section-head" style="margin-bottom:28px">
      <h2 class="section-title" style="font-size:clamp(24px,3vw,34px)">Как работает цикл</h2>
    </div>
    <div class="steps" role="tablist" aria-label="Этапы цикла">
      <button
        v-for="(step, i) in steps"
        :key="step.title"
        class="step"
        :class="{ active: i === current, done: i < current }"
        type="button"
        role="tab"
        :aria-selected="i === current"
        @click="setStep(i)"
      >
        <span class="step-top"><span class="num">{{ pad(i) }}</span><span class="dot"></span></span>
        <h3>{{ step.title }}</h3>
        <span class="bar"><i :key="run" @animationend="onBarEnd(i)"></i></span>
      </button>
    </div>
    <div class="step-detail" aria-live="polite">
      <div class="big swap" :class="{ out: fading }">{{ pad(detail) }}</div>
      <p class="swap" :class="{ out: fading }">{{ steps[detail].text }}</p>
    </div>
  </div>
</template>
