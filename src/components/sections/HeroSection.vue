<script setup>
import { onMounted, ref } from 'vue'
import { finePointer, reduceMotion } from '../../utils/env'
import BaseIcon from '../ui/BaseIcon.vue'

// Заголовок появляется по словам: у каждого слова своя задержка (--i).
const title = ['Находим', 'и', 'устраняем', 'ключевое']
const accent = ['ограничение', 'бизнеса']

const marquee = ['Одна измеримая цель', 'Ключевое ограничение', '2–3 гипотезы', 'Недельные спринты', 'Результат в цифрах', 'Система остаётся у вас']

const titleIn = ref(false)
onMounted(() => requestAnimationFrame(() => requestAnimationFrame(() => { titleIn.value = true })))

const tilt = ref('')
function onMove(e) {
  if (!finePointer || reduceMotion) return
  const r = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  tilt.value = `rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translate3d(${x * 14}px, ${y * 8}px, 0)`
}
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <div v-spot class="hero-card spot" @pointermove="onMove" @pointerleave="tilt = ''">
        <div class="hero-grid"></div>
        <div class="hero-copy">
          <h1>
            <span class="badge"><span class="badge-dot"></span>Бизнес-консультант для малого бизнеса</span>{{ ' ' }}
            <span data-split class="hero-title" :class="{ in: titleIn }">
              <template v-for="(word, i) in title" :key="word"><span class="w"><span :style="{ '--i': i }">{{ word }}</span></span>{{ ' ' }}</template>
              <em style="font-style:normal">
                <template v-for="(word, i) in accent" :key="word"><span class="w"><span class="accent-word" :style="{ '--i': title.length + i }">{{ word }}</span></span>{{ i < accent.length - 1 ? ' ' : '' }}</template>
              </em>
            </span>
          </h1>
          <p v-reveal class="hero-lead" style="--d:.1s">Сфокусируемся на одной измеримой цели, выявим ключевое ограничение и запустим серию проверяемых гипотез до достижения результата.</p>
          <div v-reveal class="hero-cta" style="--d:.15s">
            <a v-magnetic class="btn btn-primary magnetic" href="#contact">
              Пройти диагностическую сессию
              <BaseIcon name="arrow" class="arrow" />
            </a>
            <a class="btn btn-ghost" href="#quiz">Найти своё ограничение за 1 минуту</a>
          </div>
          <div v-reveal class="hero-note" style="--d:.25s">
            <div class="icon-box"><BaseIcon name="target" /></div>
            <div>
              <strong>Диагностическая сессия — бесплатно</strong>
              Анализируем бизнес-модель, определяем ключевое ограничение, формируем 2–3 гипотезы и планируем первый спринт. Онлайн, ~2 часа.
            </div>
          </div>
        </div>
        <div class="hero-photo">
          <div class="tilt" :style="{ transform: tilt }">
            <div class="orbit"></div>
            <div class="halo"></div>
            <picture>
              <source srcset="../../assets/images/sergey-portrait.webp" type="image/webp">
              <img src="../../assets/images/sergey-portrait.png" alt="Сергей Шипулин, бизнес-консультант и трекер" width="900" height="884" fetchpriority="high">
            </picture>
          </div>
          <div class="hero-stat s1">
            <div class="icon-box"><BaseIcon name="focus" /></div>
            <div><b>1 цель</b>в фокусе спринта</div>
          </div>
          <div class="hero-stat s2">
            <div class="icon-box"><BaseIcon name="trend" /></div>
            <div><b>Каждую неделю</b>результат в цифрах</div>
          </div>
        </div>
      </div>
    </div>
    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <!-- два одинаковых круга, чтобы лента шла без шва -->
        <template v-for="lap in 2" :key="lap">
          <span v-for="item in marquee" :key="item">{{ item }}</span>
        </template>
      </div>
    </div>
  </section>
</template>
