<script setup>
import { nextTick, reactive, ref } from 'vue'
import { GOOGLE_FORM, PRIVACY_URL, WHATSAPP_NUMBER } from '../config'
import { lead } from '../composables/useLead'
import { confetti } from '../utils/confetti'
import { goal } from '../utils/goal'
import { formatPhone, isPhone } from '../utils/phone'
import BaseIcon from './ui/BaseIcon.vue'

const root = ref(null)
const form = reactive({ name: '', phone: '', telegram: '', email: '', consent: false })
const invalid = reactive({ name: false, phone: false, telegram: false, email: false, consent: false })
const sending = ref(false)
const sent = ref(false)
const failed = ref(false)

const TIMEOUT = 15000

let started = false
function onStart() {
  if (started) return
  started = true
  goal('form_start')
}

// @имя, имя, ссылка t.me/имя или номер телефона
const isTelegram = value => /^(@|(https?:\/\/)?t\.me\/)?[a-z]\w{3,31}$/i.test(value) || /^\+?[\d\s()-]{10,20}$/.test(value)
const isEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(value)

function onPhone(e) {
  form.phone = formatPhone(e.target.value)
  e.target.value = form.phone // чтобы лишние символы не оставались в поле
  invalid.phone = false
}

async function validate() {
  // сначала снимаем ошибки, чтобы «встряхивание» поля повторилось
  Object.keys(invalid).forEach(k => { invalid[k] = false })
  await nextTick()
  void root.value.offsetWidth
  const email = form.email.trim()
  const telegram = form.telegram.trim()
  invalid.name = (form.name.match(/\p{L}/gu) || []).length < 2
  invalid.phone = !isPhone(form.phone)
  invalid.telegram = Boolean(telegram) && !isTelegram(telegram)
  invalid.email = Boolean(email) && !isEmail(email)
  invalid.consent = !form.consent
  const first = Object.keys(invalid).find(k => invalid[k])
  if (first) {
    root.value.elements[first].focus()
    goal('form_error', { reason: first }) // только название поля, без его содержимого
  }
  return !first
}

async function submit() {
  if (sending.value || !(await validate())) return
  sending.value = true
  failed.value = false
  const data = { ...form, plan: lead.plan, quiz: lead.quiz, calc: lead.calc }
  const body = new URLSearchParams()
  Object.entries(GOOGLE_FORM.fields).forEach(([key, entry]) => body.append(entry, String(data[key] || '').trim()))
  const abort = new AbortController()
  const timer = setTimeout(() => abort.abort(), TIMEOUT)
  try {
    // Google не даёт прочитать ответ (no-cors): сбой сети виден, отказ самой формы — нет.
    // Поэтому данные проверяем до отправки, а после неё показываем запасной путь — WhatsApp.
    await fetch(GOOGLE_FORM.action, { method: 'POST', mode: 'no-cors', body, signal: abort.signal })
    sent.value = true
    goal('lead_form', { plan: data.plan })
    confetti(root.value)
  } catch (e) {
    failed.value = true
    goal('form_error', { reason: 'network' })
  } finally {
    clearTimeout(timer)
    sending.value = false
  }
}
</script>

<template>
  <!-- ym-disable-keys: Метрика не записывает поле и не собирает из него контакты. Класс нужен на каждом поле, на форме он не действует -->
  <form ref="root" class="form" :class="{ sent }" novalidate @input="onStart" @submit.prevent="submit">
    <h3>Оставить заявку</h3>
    <p class="form-sub">Ответ в течение рабочего дня. Поля со&nbsp;звёздочкой <span class="req">*</span> обязательны</p>
    <div class="quiz-attached" :class="{ show: lead.attachedText }">
      <BaseIcon name="check" stroke="2.5" width="18" height="18" />
      <span>{{ lead.attachedText }}</span>
    </div>
    <div class="field" :class="{ invalid: invalid.name }">
      <input id="f-name" class="ym-disable-keys" v-model="form.name" name="name" type="text" placeholder=" " autocomplete="name" required :aria-invalid="invalid.name" @input="invalid.name = false">
      <label for="f-name">Ваше имя <span class="req" aria-hidden="true">*</span></label>
      <div class="err">Как к вам обращаться?</div>
    </div>
    <div class="row-2">
      <div class="field" :class="{ invalid: invalid.phone }">
        <input id="f-phone" class="ym-disable-keys" :value="form.phone" name="phone" type="tel" inputmode="tel" placeholder=" " autocomplete="tel" required :aria-invalid="invalid.phone" @input="onPhone">
        <label for="f-phone">Телефон <span class="req" aria-hidden="true">*</span></label>
        <div class="err">Номер целиком: +7 и ещё 10 цифр</div>
      </div>
      <div class="field" :class="{ invalid: invalid.telegram }">
        <input id="f-tg" class="ym-disable-keys" v-model="form.telegram" name="telegram" type="text" placeholder=" " autocapitalize="off" :aria-invalid="invalid.telegram" @input="invalid.telegram = false">
        <label for="f-tg">Telegram</label>
        <div class="err">Например, @username</div>
      </div>
    </div>
    <div class="field" :class="{ invalid: invalid.email }">
      <input id="f-email" class="ym-disable-keys" v-model="form.email" name="email" type="email" inputmode="email" placeholder=" " autocomplete="email" :aria-invalid="invalid.email" @input="invalid.email = false">
      <label for="f-email">Email</label>
      <div class="err">Похоже, в email опечатка</div>
    </div>
    <label class="consent" :class="{ invalid: invalid.consent }">
      <input id="f-consent" v-model="form.consent" type="checkbox" name="consent" required @change="invalid.consent = false">
      <span>Я даю согласие на обработку моих <a :href="PRIVACY_URL" target="_blank" rel="noopener">персональных данных</a> <span class="req" aria-hidden="true">*</span></span>
    </label>
    <button class="btn btn-primary btn-block" type="submit" :disabled="sending">{{ sending ? 'Отправляем…' : 'Отправить заявку' }} <BaseIcon name="arrow" class="arrow" /></button>
    <p v-if="failed" class="form-failed" role="alert">Заявка не отправилась. Попробуйте ещё раз или <a :href="`https://wa.me/${WHATSAPP_NUMBER}`" target="_blank" rel="noopener">напишите в&nbsp;WhatsApp</a>.</p>

    <div class="form-success" aria-live="polite">
      <div>
        <div class="check"><BaseIcon name="check" stroke="3" style="stroke:#fff" /></div>
        <h3>Заявка отправлена!</h3>
        <p>Спасибо! Заявка отправлена — свяжусь с вами, чтобы согласовать время диагностики.</p>
        <p class="form-backup">Не ответил за рабочий день? <a :href="`https://wa.me/${WHATSAPP_NUMBER}`" target="_blank" rel="noopener">Напишите в&nbsp;WhatsApp</a></p>
      </div>
    </div>
  </form>
</template>
