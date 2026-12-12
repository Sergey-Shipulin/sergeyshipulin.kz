<script setup>
import BaseIcon from '../ui/BaseIcon.vue'

const benefits = [
  {
    icon: 'goal', title: 'Управляемый рост, а не хаотичные попытки',
    text: 'Вы работаете не со списком задач, а с одной приоритетной целью и ключевым ограничением.',
    note: 'Ресурсы концентрируются в точке максимального влияния. Рост становится прогнозируемым и измеримым.'
  },
  {
    icon: 'chart', title: 'Результат в цифрах каждую неделю',
    text: 'Работа строится через короткие спринты и проверяемые гипотезы. Каждую неделю фиксируется конкретный прирост или принимается решение о корректировке.',
    note: 'Нет «работаем и надеемся» — есть цикл действий и измерений.'
  },
  {
    icon: 'cycle', title: 'Система, которая остаётся у вас',
    text: 'Вы не становитесь зависимы от консультанта. Команда учится работать с целями, ограничениями и гипотезами самостоятельно.',
    note: 'В результате вы получаете не разовое улучшение, а управляемую модель роста.'
  }
]

const stats = [
  { to: 500, suffix: '+', text: 'лидов за 0 ₸ за один день в одном из запусков' },
  { to: 20, text: 'интервью с клиентами за неделю' },
  { to: 10, text: 'первых предоплат — от идеи к реальным деньгам' }
]
</script>

<template>
  <section id="benefits" class="section">
    <div class="wrap">
      <div v-reveal class="section-head">
        <div>
          <div class="eyebrow">Преимущества</div>
          <h2 class="section-title">Что вы получаете</h2>
        </div>
      </div>
      <div class="grid-3">
        <article v-for="(item, i) in benefits" :key="item.icon" v-spot v-reveal class="card benefit spot" :style="{ '--d': i * 0.1 + 's' }">
          <div class="icon-box"><BaseIcon :name="item.icon" stroke="1.8" /></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
          <p class="em">{{ item.note }}</p>
        </article>
      </div>

      <div v-reveal class="stats">
        <div v-for="stat in stats" :key="stat.to" class="stat"><b v-count-up="stat">{{ stat.to }}{{ stat.suffix }}</b><span>{{ stat.text }}</span></div>
        <div class="stats-note">Цифры из кейсов клиентов — подробности в разделе «Отзывы»</div>
      </div>

      <div v-reveal class="cta-band">
        <div>
          <h3>Начните с бесплатной диагностики</h3>
          <p>За 2 часа найдём ключевое ограничение и спланируем первый спринт.</p>
        </div>
        <a v-magnetic class="btn btn-primary magnetic" href="#contact">Пройти диагностическую сессию <BaseIcon name="arrow" class="arrow" /></a>
      </div>
    </div>
  </section>
</template>
