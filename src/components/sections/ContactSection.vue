<script setup>
import { PHONE } from '../../config'
import { useTaplink } from '../../utils/taplink'
import LeadForm from '../LeadForm.vue'
import instagram from '../../assets/icons/instagram.svg'
import telegram from '../../assets/icons/telegram.svg'
import linkedin from '../../assets/icons/linkedin.svg'

const taplink = useTaplink()
const socials = [
  { label: 'Instagram', href: taplink('instagram', 'contact'), icon: instagram },
  { label: 'Telegram', href: taplink('telegram', 'contact'), icon: telegram },
  { label: 'LinkedIn', href: taplink('linkedin', 'contact'), icon: linkedin }
]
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
            <div class="socials">
              <a v-for="s in socials" :key="s.label" :href="s.href" :aria-label="s.label" target="_blank" rel="noopener"><img :src="s.icon" alt=""></a>
            </div>
          </div>
        </div>
        <LeadForm />
      </div>
    </div>
  </section>
</template>
