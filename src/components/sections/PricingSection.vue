<script setup>
import { lead } from '../../composables/useLead'
import { goal } from '../../utils/goal'

const plans = [
  {
    title: 'Диагностическая сессия', sub: 'Определяем точку роста бизнеса', price: 'Бесплатно', kind: 'free',
    features: ['Формулируем одну измеримую цель', 'Выявляем ключевое ограничение', 'Формируем первые гипотезы', 'Продолжительность — 2 часа']
  },
  {
    title: 'Системный трекинг', sub: 'Регулярная работа над ключевым ограничением до измеримого роста', price: 'По договорённости', kind: 'featured', tag: 'Популярный',
    features: ['4 сессии в месяц по 2 часа', 'Фокус на одной приоритетной метрике', '2–3 гипотезы на каждый спринт', 'План внедрения и контроль реализации', 'Еженедельная корректировка действий', 'Минимальный срок — 3 месяца']
  }
]

function select(plan) {
  lead.plan = plan.title
  goal('plan_select', { plan: plan.title })
}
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
      <div v-reveal class="pricing">
        <article v-for="plan in plans" :key="plan.title" v-spot v-tiltable class="card plan spot tiltable" :class="plan.kind">
          <span v-if="plan.tag" class="plan-tag">{{ plan.tag }}</span>
          <h3>{{ plan.title }}</h3>
          <p class="plan-sub">{{ plan.sub }}</p>
          <div class="price"><b>{{ plan.price }}</b></div>
          <ul>
            <li v-for="feature in plan.features" :key="feature"><img src="../../assets/icons/check.svg" alt="">{{ feature }}</li>
          </ul>
          <a class="btn btn-block" :class="plan.kind === 'featured' ? 'btn-primary' : 'btn-ghost'" href="#contact" @click="select(plan)">Оставить заявку</a>
        </article>
      </div>
    </div>
  </section>
</template>
