<script setup>
import { onMounted, ref } from 'vue'
import { lead } from '../../composables/useLead'
import { useWindowEvent } from '../../composables/useWindowEvent'

const plans = [
  {
    title: 'Диагностическая сессия', sub: 'Определяем точку роста бизнеса', price: 'Бесплатно', kind: 'free',
    features: ['Формулируем одну измеримую цель', 'Выявляем ключевое ограничение', 'Формируем первые гипотезы', 'Продолжительность — 2 часа']
  },
  {
    title: 'Системный трекинг', sub: 'Регулярная работа над ключевым ограничением до измеримого роста', price: '550 000 ₸', period: '/ месяц', kind: 'featured', tag: 'Популярный',
    features: ['4 сессии в месяц по 2 часа', 'Фокус на одной приоритетной метрике', '2–3 гипотезы на каждый спринт', 'План внедрения и контроль реализации', 'Еженедельная корректировка действий', 'Минимальный срок — 3 месяца']
  },
  {
    title: 'Стратегический трекинг', sub: 'Глубокое сопровождение собственника и управленческой команды', price: '1 000 000 ₸', period: '/ месяц',
    features: ['4 сессии в месяц по 2 часа', 'Отдельная стратегическая сессия на старте', 'Работа со структурой управления', 'Аудит финансовой логики роста', 'Подключение ключевых сотрудников', 'Контроль внедрения изменений', 'Минимальный срок — 3 месяца']
  }
]

// На планшете и телефоне тарифы листаются как карусель.
const track = ref(null)
const cards = ref([])
const active = ref(0)

function centerOn(i, behavior) {
  const card = cards.value[i]
  track.value.scrollTo({ left: card.offsetLeft - (track.value.clientWidth - card.clientWidth) / 2, behavior })
}

function updateDots() {
  if (!track.value) return
  const middle = track.value.scrollLeft + track.value.clientWidth / 2
  const distance = cards.value.map(c => Math.abs(c.offsetLeft + c.clientWidth / 2 - middle))
  active.value = distance.indexOf(Math.min(...distance))
}

function init() {
  if (window.innerWidth <= 960) centerOn(1, 'auto')
  updateDots()
}

const onScroll = () => requestAnimationFrame(updateDots)

onMounted(init)
useWindowEvent('load', init)
</script>

<template>
  <section id="pricing" class="section">
    <div class="wrap">
      <div v-reveal class="section-head">
        <div>
          <div class="eyebrow">Тарифы</div>
          <h2 class="section-title">Форматы работы</h2>
        </div>
      </div>
      <div v-reveal class="pricing-wrap">
        <div ref="track" class="pricing" @scroll.passive="onScroll">
          <article v-for="plan in plans" :key="plan.title" ref="cards" v-spot v-tiltable class="card plan spot tiltable" :class="plan.kind">
            <span v-if="plan.tag" class="plan-tag">{{ plan.tag }}</span>
            <h3>{{ plan.title }}</h3>
            <p class="plan-sub">{{ plan.sub }}</p>
            <div class="price"><b>{{ plan.price }}</b><span v-if="plan.period">{{ plan.period }}</span></div>
            <ul>
              <li v-for="feature in plan.features" :key="feature"><img src="../../assets/icons/check.svg" alt="">{{ feature }}</li>
            </ul>
            <a class="btn btn-block" :class="plan.kind === 'featured' ? 'btn-primary' : 'btn-ghost'" href="#contact" @click="lead.plan = plan.title">Оставить заявку</a>
          </article>
        </div>
        <div class="dots" aria-label="Переключить тариф">
          <button v-for="(plan, i) in plans" :key="plan.title" type="button" :class="{ active: i === active }" :aria-label="plan.title" @click="centerOn(i, 'smooth')"></button>
        </div>
      </div>
    </div>
  </section>
</template>
