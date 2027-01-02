<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { toast } from '../../composables/useUi'
import { confetti } from '../../utils/confetti'
import { goal } from '../../utils/goal'
import { createSimulatorCanvas, MAX, MIN } from '../../utils/simulatorCanvas'

const START = [
  { name: 'Маркетинг', unit: 'заявок', cap: 140 },
  { name: 'Продажи', unit: 'сделок', cap: 60 },
  { name: 'Производство', unit: 'заказов', cap: 95 },
  { name: 'Оплата', unit: 'оплат', cap: 120 }
]
const HINT = { id: 0, icon: '💡', hint: true, html: 'Попробуйте сначала усилить любой этап, <b>кроме</b> узкого места, — и посмотрите на выход системы.' }

const stages = reactive(START.map(s => ({ ...s })))
const output = computed(() => Math.min(...stages.map(s => s.cap)))
const neck = computed(() => stages.findIndex(s => s.cap === output.value))

const canvas = ref(null)
const shownOutput = ref(output.value)
const log = ref([HINT])
const delta = reactive({ text: '', color: '', visible: false })
let sprints = 0
let hintedWrong = false
let logId = 0
let deltaTimer

const isIdle = i => i > neck.value && stages[i].cap > output.value
const tagOf = i => (i === neck.value ? 'Узкое место' : isIdle(i) ? 'Простаивает' : '')
const fillOf = s => ({ '--p': (s.cap - MIN) / (MAX - MIN) * 100 + '%' })

// html собираем только из своих строк, пользовательского ввода здесь нет
function addLog(html, icon = '⚡') {
  log.value = [{ id: ++logId, icon, html }, ...log.value.filter(x => !x.hint)].slice(0, 3)
}

function showDelta(d) {
  if (!d) return
  delta.text = (d > 0 ? '+' : '') + d
  delta.color = d > 0 ? 'var(--green)' : 'var(--red)'
  delta.visible = true
  clearTimeout(deltaTimer)
  deltaTimer = setTimeout(() => { delta.visible = false }, 1600)
}

function setCap(i, value) {
  const before = output.value
  stages[i].cap = value
  showDelta(output.value - before)
  if (output.value !== before || i === neck.value) return
  toast(`«${stages[i].name}» изменился, а выход системы — нет. Это не ограничение 😉`)
  if (!hintedWrong) {
    hintedWrong = true
    addLog(`Усилили <b>${stages[i].name}</b> — результат не вырос. Так и выглядит работа «не с тем»: усилия есть, роста нет.`, '🤔')
  }
}

function sprint(e) {
  const before = output.value
  const oldNeck = neck.value
  const stage = stages[oldNeck]
  if (stage.cap >= MAX) {
    toast('Система уже работает на максимуме симулятора 🚀')
    return
  }
  const from = stage.cap
  stage.cap = Math.min(MAX, stage.cap + 30)
  sprints++
  if (sprints === 1) goal('sim_sprint')
  showDelta(output.value - before)
  const moved = neck.value !== oldNeck
  addLog(`Спринт ${sprints}: <b>${stage.name}</b> ${from} → ${stage.cap}. Выход: ${before} → <b>${output.value}</b> клиентов/нед.` +
    (moved ? ` Ограничение сместилось — теперь это <b>${stages[neck.value].name}</b>.` : ' Ограничение пока здесь же.'))
  if (moved) confetti(e.currentTarget)
}

function reset() {
  stages.forEach((s, i) => { s.cap = START[i].cap })
  sprints = 0
  hintedWrong = false
  log.value = [HINT]
}

let destroy
onMounted(() => {
  destroy = createSimulatorCanvas({ canvas: canvas.value, stages, onOutput: v => { shownOutput.value = v } })
})
onBeforeUnmount(() => {
  destroy()
  clearTimeout(deltaTimer)
})
</script>

<template>
  <section id="sim" class="section">
    <div class="wrap">
      <div v-reveal class="section-head">
        <div>
          <div class="eyebrow">Интерактив · Симулятор</div>
          <h2 class="section-title">Почему важно найти именно ограничение</h2>
          <p class="section-lead">Бизнес — это цепочка этапов, и результат всей системы равен её самому узкому месту. Подвигайте ползунки и посмотрите, что на самом деле двигает результат.</p>
        </div>
      </div>
      <div v-reveal class="sim">
        <div class="sim-top">
          <div class="sim-kpi"><span>Выход системы</span><b><span>{{ shownOutput }}</span><span class="delta" :class="{ show: delta.visible }" :style="{ color: delta.color }">{{ delta.text }}</span></b><small>клиентов в неделю</small></div>
          <div class="sim-kpi"><span>Узкое место</span><b class="neck">{{ stages[neck].name }}</b><small>{{ stages[neck].cap }} {{ stages[neck].unit }}/нед — меньше всех</small></div>
          <div class="sim-actions">
            <button class="btn btn-primary" type="button" @click="sprint">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>
              Спринт по ограничению
            </button>
            <button class="btn btn-ghost" type="button" @click="reset">Сбросить</button>
          </div>
        </div>
        <div class="sim-stage">
          <canvas id="simCanvas" ref="canvas" aria-label="Схема потока клиентов через этапы бизнеса" role="img"></canvas>
          <span class="io in">Вход</span><span class="io out">Результат →</span>
        </div>
        <div class="sim-controls">
          <div v-for="(s, i) in stages" :key="s.name" class="sim-ctl" :class="{ neck: i === neck, idle: isIdle(i) }">
            <span class="tag">{{ tagOf(i) }}</span>
            <div class="row"><span class="name">{{ s.name }}</span><span><span class="val">{{ s.cap }}</span>{{ ' ' }}<span class="unit">{{ s.unit }}/нед</span></span></div>
            <input class="range" type="range" :min="MIN" :max="MAX" step="5" :value="s.cap" :style="fillOf(s)" :aria-label="`${s.name}: пропускная способность в неделю`" @input="setCap(i, +$event.target.value)">
          </div>
        </div>
        <div class="sim-log" aria-live="polite">
          <div v-for="item in log" :key="item.id" class="item" :class="{ hint: item.hint }"><span class="ic">{{ item.icon }}</span><span v-html="item.html"></span></div>
        </div>
      </div>
    </div>
  </section>
</template>
