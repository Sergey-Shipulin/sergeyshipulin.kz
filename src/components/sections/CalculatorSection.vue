<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { attachCalc } from '../../composables/useLead'
import { reduceMotion } from '../../utils/env'

const PRICE = 550000 // «Системный трекинг», ₸/мес

const nf = new Intl.NumberFormat('ru-RU')
const comma = n => String(n).replace('.', ',')
const percent = n => comma(+n.toFixed(1)) + '%'

function money(n) {
  const a = Math.abs(n)
  if (a >= 1e9) return comma((n / 1e9).toFixed(1)) + ' млрд ₸'
  if (a >= 1e6) return comma((n / 1e6).toFixed(a >= 1e8 ? 0 : 1)).replace(',0', '') + ' млн ₸'
  return nf.format(Math.round(n)) + ' ₸'
}

// Средний чек — логарифмическая шкала: 10 000 … 5 000 000 ₸
function checkOf(v) {
  const x = 10000 * Math.pow(500, v / 1000)
  const step = x < 100000 ? 1000 : x < 1e6 ? 5000 : 50000
  return Math.round(x / step) * step
}

const values = reactive({ leads: 300, conv: 15, check: 612, margin: 35, boost: 30 })
const fields = [
  { key: 'leads', label: 'Заявок в месяц', min: 10, max: 2000, step: 10, show: v => nf.format(v) },
  { key: 'conv', label: 'Конверсия в продажу', min: 1, max: 60, step: 1, show: v => v + '%' },
  { key: 'check', label: 'Средний чек', min: 0, max: 1000, step: 1, show: v => money(checkOf(v)) },
  { key: 'margin', label: 'Маржинальность', min: 5, max: 80, step: 1, show: v => v + '%' }
]
const boostField = { min: 5, max: 100, step: 5 }
const fill = (f, v) => ({ '--p': (v - f.min) / (f.max - f.min) * 100 + '%' })

const r = computed(() => {
  const boost = values.boost / 100
  const now = values.leads * values.conv / 100 * checkOf(values.check)
  const after = now * (1 + boost)
  const plus = after - now
  const profit = plus * values.margin / 100
  const x = profit / PRICE
  return { now, after, plus, profit, x, times: x >= 10 ? Math.round(x) : comma(x.toFixed(1)) }
})
const hint = computed(() => `Например, конверсия ${percent(values.conv)} → ${percent(values.conv * (1 + values.boost / 100))}`)
const summary = computed(() => `выручка ${money(r.value.now)}/мес, рост метрики +${values.boost}% → +${money(r.value.plus)}/мес`)

// Главная цифра плавно докручивается до нового значения.
const shownPlus = ref(0)
let raf
watch(() => r.value.plus, target => {
  cancelAnimationFrame(raf)
  const from = shownPlus.value
  const duration = reduceMotion ? 0 : 500
  const t0 = performance.now()
  const tick = t => {
    const p = duration ? Math.max(0, Math.min(1, (t - t0) / duration)) : 1
    shownPlus.value = from + (target - from) * (1 - Math.pow(1 - p, 3))
    if (p < 1) raf = requestAnimationFrame(tick)
  }
  tick(t0)
}, { immediate: true })
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <section id="calc" class="section">
    <div class="wrap">
      <div v-reveal class="section-head">
        <div>
          <div class="eyebrow">Интерактив · Калькулятор</div>
          <h2 class="section-title">Сколько стоит ваше ограничение</h2>
          <p class="section-lead">Введите свои цифры и посмотрите, что даст рост ключевой метрики после снятия ограничения.</p>
        </div>
      </div>
      <div v-reveal class="calc">
        <div class="calc-in">
          <div v-for="f in fields" :key="f.key" class="calc-field">
            <div class="row"><label :for="`c-${f.key}`">{{ f.label }}</label><output>{{ f.show(values[f.key]) }}</output></div>
            <input :id="`c-${f.key}`" v-model.number="values[f.key]" class="range" type="range" :min="f.min" :max="f.max" :step="f.step" :style="fill(f, values[f.key])">
          </div>
          <div class="calc-sep"></div>
          <div class="calc-field boost">
            <div class="row"><label for="c-boost">Рост ключевой метрики после снятия ограничения</label><output>+{{ values.boost }}%</output></div>
            <input id="c-boost" v-model.number="values.boost" class="range" type="range" :min="boostField.min" :max="boostField.max" :step="boostField.step" :style="fill(boostField, values.boost)">
            <div class="hint">{{ hint }}</div>
          </div>
        </div>
        <div class="calc-out" aria-live="polite">
          <div>
            <div class="label">Дополнительная выручка в месяц</div>
            <div class="calc-big">+{{ money(shownPlus) }}</div>
            <div class="calc-sub">≈ <b>{{ money(r.plus * 12) }}</b> в год · прибыль <b>{{ money(r.profit) }}</b> в месяц</div>
          </div>
          <div class="bars">
            <div class="bar-row"><div class="row"><span>Сейчас</span><b>{{ money(r.now) }}</b></div><div class="bar-track"><i :style="{ width: r.now / r.after * 100 + '%' }"></i></div></div>
            <div class="bar-row after"><div class="row"><span>После снятия ограничения</span><b>{{ money(r.after) }}</b></div><div class="bar-track"><i style="width:100%"></i></div></div>
          </div>
          <div class="payback" :class="{ low: r.x < 1 }">
            <span class="x">{{ r.x >= 1 ? '×' + r.times : '—' }}</span>
            <span v-if="r.x >= 1">Дополнительная прибыль в {{ r.times }} раза больше стоимости «Системного трекинга» (550 000 ₸/мес)</span>
            <span v-else>При таких цифрах прирост прибыли меньше стоимости «Системного трекинга». Начните с <b>бесплатной диагностики</b> — она покажет реальный потенциал</span>
          </div>
          <a class="btn btn-primary" href="#contact" @click="attachCalc(summary)">Обсудить расчёт на диагностике</a>
          <p class="calc-note">Расчёт иллюстративный: он показывает, как рост одной ключевой метрики влияет на деньги. Реальный потенциал оцениваем на диагностике по цифрам вашего бизнеса.</p>
        </div>
      </div>
    </div>
  </section>
</template>
