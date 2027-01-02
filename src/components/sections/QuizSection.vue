<script setup>
import { computed, ref } from 'vue'
import { QUESTIONS, RESULTS } from '../../data/quiz'
import { attachQuiz } from '../../composables/useLead'
import { confetti } from '../../utils/confetti'
import { goal } from '../../utils/goal'

const stage = ref(null)
const answers = ref([])
const index = ref(0)
const zone = ref(null) // итог теста; пока null — показываем вопросы
const round = ref(0)

const question = computed(() => QUESTIONS[index.value])
const result = computed(() => RESULTS[zone.value])
const barWidth = computed(() => (result.value ? 100 : index.value / QUESTIONS.length * 100) + '%')

// Зона с наибольшим числом голосов; при равенстве — та, что выбрана раньше.
function winner() {
  const score = {}
  answers.value.forEach((k, i) => {
    const z = QUESTIONS[i].a[k][1]
    score[z] = (score[z] || 0) + 1
  })
  return Object.keys(score).sort((a, b) => score[b] - score[a])[0]
}

let locked = false
function pick(k) {
  if (locked || zone.value) return // повторное нажатие, пока вопрос сменяется итогом
  locked = true
  answers.value[index.value] = k
  setTimeout(() => {
    locked = false
    if (index.value < QUESTIONS.length - 1) index.value++
    else finish()
  }, 260)
}

function finish() {
  zone.value = winner()
  goal('quiz_done', { zone: zone.value })
  setTimeout(() => confetti(stage.value), 300)
}

function back() {
  if (locked) return
  if (zone.value) zone.value = null
  else index.value--
}

function restart() {
  answers.value = []
  index.value = 0
  zone.value = null
  round.value++
}
</script>

<template>
  <section id="quiz" class="section">
    <div class="wrap">
      <div v-reveal class="quiz">
        <div class="quiz-intro">
          <div class="eyebrow">Экспресс-тест</div>
          <h2 class="section-title">Где ограничение в вашем бизнесе?</h2>
          <p>Ответьте на 3 вопроса — покажем, в какой зоне вероятнее всего находится узкое место и с каких гипотез можно начать.</p>
          <div class="quiz-meta"><span class="chip">3 вопроса</span><span class="chip">≈ 1 минута</span><span class="chip">Без регистрации</span></div>
        </div>
        <div class="quiz-body">
          <div class="quiz-progress"><span>{{ result ? 'Готово' : `${index + 1} / ${QUESTIONS.length}` }}</span><span class="track"><i :style="{ width: barWidth }"></i></span></div>
          <div ref="stage" class="quiz-stage">
            <Transition enter-from-class="enter" leave-active-class="leaving" leave-to-class="leave" :duration="350">
              <div v-if="result" key="result" class="quiz-q result">
                <span class="result-tag">{{ result.tag }}</span>
                <h3>{{ result.title }}</h3>
                <p>{{ result.text }}</p>
                <div class="checklist-title" style="margin:0 0 12px">С каких гипотез можно начать:</div>
                <ul class="checklist"><li v-for="item in result.h" :key="item">{{ item }}</li></ul>
                <div class="result-actions">
                  <a class="btn btn-primary" href="#contact" @click="attachQuiz(result.title)">Разобрать на диагностике</a>
                  <button class="btn btn-ghost" type="button" @click="restart">Пройти заново</button>
                </div>
                <p class="note">Это экспресс-оценка. Точное ограничение определяем на диагностической сессии по цифрам вашего бизнеса.</p>
              </div>
              <div v-else :key="`${round}-${index}`" class="quiz-q">
                <h3>{{ question.q }}</h3>
                <div class="options">
                  <button v-for="(option, k) in question.a" :key="k" class="option" :class="{ picked: answers[index] === k }" type="button" @click="pick(k)"><span class="key">{{ 'ABCD'[k] }}</span>{{ option[0] }}</button>
                </div>
              </div>
            </Transition>
          </div>
          <button class="quiz-back" type="button" :hidden="!result && index === 0" @click="back">← Назад</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* уходящий вопрос не толкает новый */
.leaving { position: absolute; inset: 0; pointer-events: none; }
</style>
