<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { PHONE, WHATSAPP_NUMBER } from '../config'
import { ui } from '../composables/useUi'
import { useWindowEvent } from '../composables/useWindowEvent'
import { finePointer, reduceMotion } from '../utils/env'
import { goal } from '../utils/goal'
import BaseIcon from './ui/BaseIcon.vue'

// Сообщения бота — свой html из этого файла; текст посетителя выводится как обычный текст.
const OPTIONS = [
  {
    label: 'Записаться на диагностику',
    answer: 'Отлично! Диагностика бесплатная, проходит онлайн и занимает около 2 часов. Оставьте контакты в форме — я свяжусь, чтобы согласовать время.',
    action: { label: 'Перейти к форме', to: '#contact' }
  },
  {
    label: 'Сколько стоит?',
    answer: 'Диагностическая сессия — <b>бесплатно</b>.<br>Системный трекинг — <b>550 000 ₸/мес</b>.<br>Стратегический трекинг — <b>1 000 000 ₸/мес</b>.<br>Минимальный срок работы — 3 месяца.',
    action: { label: 'Смотреть тарифы', to: '#pricing' }
  },
  {
    label: 'Подойдёт ли трекинг мне?',
    answer: 'Трекинг подходит предпринимателям, руководителям и стартапам, у которых рост упёрся в потолок. Пройдите короткий тест из 3 вопросов — он покажет, где вероятнее всего ваше ограничение.',
    action: { label: 'Пройти тест', to: '#quiz' }
  },
  {
    label: 'Как это работает?',
    answer: 'Выбираем одну измеримую цель → находим ключевое ограничение → формируем 2–3 гипотезы → проверяем их в недельном спринте и фиксируем результат в цифрах. Посмотрите, как это выглядит, в симуляторе.',
    action: { label: 'Открыть симулятор', to: '#sim' }
  },
  {
    label: 'Задать свой вопрос',
    answer: 'Напишите вопрос в поле ниже — откроется WhatsApp с вашим сообщением, и я отвечу лично.',
    focusInput: true
  }
]

const messages = ref([])
const showReplies = ref(false)
const teaser = ref(false)
const question = ref('')
const list = ref(null)
const input = ref(null)
let started = false
let nextId = 0

const wait = ms => new Promise(resolve => setTimeout(resolve, reduceMotion ? 0 : ms))

async function scrollDown() {
  await nextTick()
  list.value?.scrollTo({ top: list.value.scrollHeight, behavior: 'smooth' })
}

function push(message) {
  const id = nextId++
  messages.value.push({ id, ...message })
  scrollDown()
  return id
}

async function say(html, action) {
  const typing = push({ who: 'bot', typing: true })
  await wait(650 + Math.min(900, html.length * 8))
  messages.value = messages.value.filter(m => m.id !== typing)
  push({ who: 'bot', html, action })
}

async function start() {
  started = true
  await say('Привет! Я Сергей 👋 Помогаю бизнесу находить и снимать ключевое ограничение роста.')
  await say('Что вас интересует?')
  showReplies.value = true
  scrollDown()
}

async function choose(option) {
  if (!showReplies.value) return
  showReplies.value = false
  push({ who: 'user', text: option.label })
  await say(option.answer, option.action)
  if (option.focusInput) input.value.focus()
  await wait(300)
  showReplies.value = true
  scrollDown()
}

function go(selector) {
  ui.chatOpen = false
  const section = document.querySelector(selector)
  // на страницах инструментов есть только форма, остальные секции — на главной
  if (!section) return window.location.assign('/' + selector)
  setTimeout(() => section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }), 250)
}

async function ask() {
  const text = question.value.trim()
  if (!text) return
  question.value = ''
  push({ who: 'user', text })
  goal('chat_whatsapp')
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Здравствуйте, Сергей! ' + text)}`, '_blank', 'noopener')
  await say(`Открыл WhatsApp с вашим вопросом — осталось нажать «Отправить». Если удобнее, можно позвонить: <a href="${PHONE.href}" style="text-decoration:underline">${PHONE.label}</a>`)
}

function hideTeaser() {
  teaser.value = false
  ui.chatSeen = true
}

watch(() => ui.chatOpen, open => {
  teaser.value = false
  if (!open) return
  goal('chat_open')
  ui.chatSeen = true
  if (!started) start()
  if (finePointer) setTimeout(() => input.value?.focus({ preventScroll: true }), 350)
})

useWindowEvent('keydown', e => { if (e.key === 'Escape') ui.chatOpen = false })

let teaserTimer
onMounted(() => {
  teaserTimer = setTimeout(() => {
    if (!ui.chatSeen && window.innerWidth > 820) teaser.value = true
  }, 14000)
})
onBeforeUnmount(() => clearTimeout(teaserTimer))
</script>

<template>
  <div class="chat">
    <div class="chat-scrim" @click="ui.chatOpen = false"></div>
    <div class="chat-teaser" :class="{ show: teaser }" role="button" tabindex="0" @click="ui.chatOpen = true" @keydown.enter.self="ui.chatOpen = true">
      <button type="button" aria-label="Скрыть" @click.stop="hideTeaser">×</button>
      Есть вопрос о трекинге? Напишите — подскажу 👋
    </div>
    <button class="chat-fab" type="button" aria-label="Открыть чат с Сергеем" :aria-expanded="ui.chatOpen" aria-controls="chatPanel" @click="ui.chatOpen = !ui.chatOpen">
      <img src="../assets/images/sergey-avatar.jpg" alt="" width="60" height="60">
      <span class="online"></span>
      <span class="chat-badge">1</span>
    </button>
    <div id="chatPanel" class="chat-panel" role="dialog" aria-label="Чат с Сергеем Шипулиным">
      <div class="chat-head">
        <img src="../assets/images/sergey-avatar.jpg" alt="" width="44" height="44">
        <div><b>Сергей Шипулин</b><span><i></i>Бизнес-трекер</span></div>
        <button class="chat-close" type="button" aria-label="Закрыть чат" @click="ui.chatOpen = false">×</button>
      </div>
      <div ref="list" class="chat-msgs">
        <template v-for="m in messages" :key="m.id">
          <div v-if="m.typing" class="msg bot" style="padding:0"><span class="typing"><i></i><i></i><i></i></span></div>
          <div v-else-if="m.text" class="msg" :class="m.who">{{ m.text }}</div>
          <div v-else class="msg" :class="m.who"><span v-html="m.html"></span><template v-if="m.action"><br><button class="msg-action" type="button" @click="go(m.action.to)">{{ m.action.label }}</button></template></div>
        </template>
      </div>
      <div class="chat-replies">
        <template v-if="showReplies">
          <button v-for="(option, i) in OPTIONS" :key="option.label" class="reply" type="button" :style="{ animationDelay: i * 50 + 'ms' }" @click="choose(option)">{{ option.label }}</button>
        </template>
      </div>
      <form class="chat-input" @submit.prevent="ask">
        <input ref="input" v-model="question" type="text" placeholder="Напишите свой вопрос…" autocomplete="off" aria-label="Ваш вопрос">
        <button type="submit" aria-label="Отправить"><BaseIcon name="send" stroke="2.2" style="stroke:#fff" /></button>
      </form>
    </div>
  </div>
</template>
