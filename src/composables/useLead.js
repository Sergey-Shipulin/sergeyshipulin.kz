import { reactive } from 'vue'

// Данные, которые другие секции прикрепляют к заявке: тариф, итог теста, расчёт.
export const lead = reactive({
  plan: 'Не выбран', // меняется по кнопке «Оставить заявку» в тарифах
  quiz: '',
  calc: '',
  attachedText: ''
})

export function attachQuiz(title) {
  lead.quiz = title
  lead.attachedText = 'Результат теста прикреплён: ' + title.toLowerCase()
}

export function attachCalc(summary) {
  lead.calc = summary
  lead.attachedText = 'Расчёт прикреплён: ' + summary
}
