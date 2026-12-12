<script setup>
import { nextTick, reactive, ref } from 'vue'
import { GOOGLE_FORM, PHONE, PRIVACY_URL } from '../config'
import { lead } from '../composables/useLead'
import { confetti } from '../utils/confetti'
import { goal } from '../utils/goal'
import { digits, formatPhone } from '../utils/phone'
import BaseIcon from './ui/BaseIcon.vue'

const CONTACT_OPTIONS = ['WhatsApp', 'Звонок', 'Telegram']
const TIME_OPTIONS = ['Утро', 'День', 'Вечер', 'Выходные']

const root = ref(null)
const form = reactive({ name: '', phone: '', telegram: '', email: '', contact: CONTACT_OPTIONS[0], time: TIME_OPTIONS[0], consent: false })
const invalid = reactive({ name: false, phone: false, email: false, consent: false })
const sending = ref(false)
const sent = ref(false)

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
  invalid.name = !form.name.trim()
  invalid.phone = digits(form.phone).length !== 11
  invalid.email = Boolean(email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  invalid.consent = !form.consent
  return !Object.values(invalid).some(Boolean)
}

async function submit() {
  if (sending.value || !(await validate())) return
  sending.value = true
  const data = { ...form, plan: lead.plan, quiz: lead.quiz, calc: lead.calc }
  const body = new URLSearchParams()
  Object.entries(GOOGLE_FORM.fields).forEach(([key, entry]) => body.append(entry, data[key] || ''))
  try {
    await fetch(GOOGLE_FORM.action, { method: 'POST', mode: 'no-cors', body })
    sent.value = true
    confetti(root.value)
    goal('lead_form', { plan: data.plan })
  } catch (e) {
    alert(`Не получилось отправить заявку. Позвоните, пожалуйста: ${PHONE.label}`)
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <form ref="root" class="form" :class="{ sent }" novalidate @submit.prevent="submit">
    <h3>Оставить заявку</h3>
    <p class="form-sub">Ответ в течение рабочего дня</p>
    <div class="quiz-attached" :class="{ show: lead.attachedText }">
      <BaseIcon name="check" stroke="2.5" width="18" height="18" />
      <span>{{ lead.attachedText }}</span>
    </div>
    <div class="field" :class="{ invalid: invalid.name }">
      <input id="f-name" v-model="form.name" name="name" type="text" placeholder=" " autocomplete="name" required @input="invalid.name = false">
      <label for="f-name">Ваше имя</label>
      <div class="err">Как к вам обращаться?</div>
    </div>
    <div class="row-2">
      <div class="field" :class="{ invalid: invalid.phone }">
        <input id="f-phone" :value="form.phone" name="phone" type="tel" inputmode="tel" placeholder=" " autocomplete="tel" required @input="onPhone">
        <label for="f-phone">Телефон</label>
        <div class="err">Проверьте номер</div>
      </div>
      <div class="field">
        <input id="f-tg" v-model="form.telegram" name="telegram" type="text" placeholder=" " autocapitalize="off">
        <label for="f-tg">Telegram</label>
      </div>
    </div>
    <div class="field" :class="{ invalid: invalid.email }">
      <input id="f-email" v-model="form.email" name="email" type="email" inputmode="email" placeholder=" " autocomplete="email" @input="invalid.email = false">
      <label for="f-email">Email</label>
      <div class="err">Похоже, в email опечатка</div>
    </div>
    <div>
      <div class="pick-label">Как удобнее связаться</div>
      <div class="chips">
        <button v-for="o in CONTACT_OPTIONS" :key="o" type="button" class="chip-btn" :class="{ active: form.contact === o }" @click="form.contact = o">{{ o }}</button>
      </div>
    </div>
    <div>
      <div class="pick-label">Удобное время для диагностики</div>
      <div class="chips">
        <button v-for="o in TIME_OPTIONS" :key="o" type="button" class="chip-btn" :class="{ active: form.time === o }" @click="form.time = o">{{ o }}</button>
      </div>
    </div>
    <label class="consent" :class="{ invalid: invalid.consent }">
      <input id="f-consent" v-model="form.consent" type="checkbox" name="consent" @change="invalid.consent = false">
      <span>Я даю согласие на обработку моих <a :href="PRIVACY_URL" target="_blank" rel="noopener">персональных данных</a></span>
    </label>
    <button class="btn btn-primary btn-block" type="submit" :disabled="sending">Отправить заявку <BaseIcon name="arrow" class="arrow" /></button>

    <div class="form-success" aria-live="polite">
      <div>
        <div class="check"><BaseIcon name="check" stroke="3" style="stroke:#fff" /></div>
        <h3>Заявка отправлена!</h3>
        <p>Спасибо! Заявка отправлена — свяжусь с вами, чтобы согласовать время диагностики.</p>
      </div>
    </div>
  </form>
</template>
