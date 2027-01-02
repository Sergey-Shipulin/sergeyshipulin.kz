<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useWindowEvent } from '../../composables/useWindowEvent'
import { topicLinks } from '../../data/topics/links'
import BaseIcon from '../ui/BaseIcon.vue'

const tabs = [
  {
    id: 'owner', icon: 'building', label: 'Предприниматели',
    problem: 'Рост замедлился, фокус размывается, решения принимаются интуитивно и не дают стабильного результата.',
    solution: 'Фокусируемся на одной измеримой цели, выявляем ключевое ограничение и запускаем гипотезы до результата.'
  },
  {
    id: 'lead', icon: 'people', label: 'Руководители',
    problem: 'Подразделение не выходит на плановые показатели, несмотря на усилия команды.',
    solution: 'Определяем ключевую метрику, выявляем ограничение в системе и выстраиваем спринты по его устранению.'
  },
  {
    id: 'small', icon: 'trend', label: 'Малый бизнес',
    problem: 'Нет стабильного роста, всё держится на собственнике, идеи пробуются хаотично, деньги и время уходят впустую.',
    solution: 'Выбираем приоритетную цель, находим узкое место и проверяем гипотезы по порядку, с результатом в цифрах.'
  }
]

const current = ref(0)
const buttons = ref([])
const pill = reactive({ width: '0px', transform: 'translateX(0px)' })

function placePill() {
  const tab = buttons.value[current.value]
  if (!tab) return
  pill.width = tab.offsetWidth + 'px'
  pill.transform = `translateX(${tab.offsetLeft}px)`
}

function select(i, focus = false) {
  current.value = (i + tabs.length) % tabs.length
  placePill()
  if (focus) buttons.value[current.value].focus()
}

// свайп между вкладками на телефоне
let startX = null
function onTouchEnd(e) {
  if (startX === null) return
  const dx = e.changedTouches[0].clientX - startX
  startX = null
  if (Math.abs(dx) >= 50) select(current.value + (dx < 0 ? 1 : -1))
}

useWindowEvent('resize', placePill)
onMounted(() => {
  placePill()
  document.fonts?.ready.then(placePill)
})
</script>

<template>
  <section id="audience" class="section">
    <div class="wrap">
      <div class="section-head">
        <div v-reveal>
          <div class="eyebrow">Для кого</div>
          <h2 class="section-title">Кому подойдёт трекинг</h2>
          <p class="section-lead">Выберите, кто вы, и посмотрите, с чем обычно приходят и как мы это решаем.</p>
        </div>
      </div>
      <div v-reveal style="--d:.1s">
        <div class="tabs" role="tablist" aria-label="Для кого">
          <span class="tabs-pill" :style="pill"></span>
          <button
            v-for="(tab, i) in tabs"
            :id="`t-${tab.id}`"
            :key="tab.id"
            ref="buttons"
            class="tab"
            type="button"
            role="tab"
            :aria-selected="i === current"
            :aria-controls="`p-${tab.id}`"
            :tabindex="i === current ? 0 : -1"
            @click="select(i)"
            @keydown.right="select(i + 1, true)"
            @keydown.left="select(i - 1, true)"
          >
            <BaseIcon :name="tab.icon" />{{ tab.label }}
          </button>
        </div>
        <div class="tab-panels" @touchstart.passive="startX = $event.touches[0].clientX" @touchend="onTouchEnd">
          <div
            v-for="(tab, i) in tabs"
            :id="`p-${tab.id}`"
            :key="tab.id"
            class="tab-panel"
            :class="{ active: i === current }"
            role="tabpanel"
            :aria-labelledby="`t-${tab.id}`"
          >
            <div v-spot class="ps-card problem spot"><div class="ps-label">Проблема</div><p>{{ tab.problem }}</p></div>
            <div class="ps-arrow" aria-hidden="true"><BaseIcon name="arrow" /></div>
            <div v-spot class="ps-card solution spot"><div class="ps-label">Решение</div><p>{{ tab.solution }}</p></div>
          </div>
        </div>
      </div>
      <div class="topic-links">
        <a v-for="topic in topicLinks" :key="topic.path" v-reveal v-spot class="card spot" :href="topic.path">
          <h3>{{ topic.name }}</h3><p>{{ topic.teaser }}</p><span class="more">Что делать →</span>
        </a>
      </div>
    </div>
  </section>
</template>
