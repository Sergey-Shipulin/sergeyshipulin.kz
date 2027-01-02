<script setup>
import { PHONE } from '../../config'
import { useTaplink } from '../../utils/taplink'
import LeadForm from '../LeadForm.vue'
import BaseIcon from '../ui/BaseIcon.vue'

const taplink = useTaplink()
</script>

<template>
  <section id="contact" class="section">
    <div class="wrap">
      <div v-reveal class="contact">
        <div class="contact-side">
          <div>
            <div class="eyebrow">Заявка</div>
            <h2>Запишитесь на диагностическую сессию</h2>
            <p>Оставьте контакты — свяжусь с вами, чтобы согласовать время. Первая сессия бесплатна.</p>
          </div>
          <div class="contact-links">
            <a class="contact-phone" :href="PHONE.href">{{ PHONE.label }}</a>
            <a class="btn btn-ghost" :href="taplink('contact')" target="_blank" rel="noopener">Все соцсети на Taplink <BaseIcon name="arrow" class="arrow" /></a>
          </div>
        </div>
        <LeadForm />
      </div>
    </div>
  </section>
</template>
