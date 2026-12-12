<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { finePointer, isBrowser, reduceMotion } from '../utils/env'

const glow = ref(null)
let raf
let x = isBrowser ? window.innerWidth / 2 : 0
let y = isBrowser ? window.innerHeight / 2 : 0
let targetX = x
let targetY = y

function onMove(e) {
  targetX = e.clientX
  targetY = e.clientY
  glow.value.classList.add('on')
}

function loop() {
  x += (targetX - x) * 0.12
  y += (targetY - y) * 0.12
  glow.value.style.transform = `translate(${x}px, ${y}px)`
  raf = requestAnimationFrame(loop)
}

onMounted(() => {
  if (!finePointer || reduceMotion) return
  window.addEventListener('pointermove', onMove, { passive: true })
  loop()
})
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div ref="glow" class="cursor-glow" aria-hidden="true"></div>
</template>
