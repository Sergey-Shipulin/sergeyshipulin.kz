<script setup>
import { PHONE } from '../config'
import { sectionLinks } from '../data/navigation'
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div>© Сергей Шипулин · Бизнес-консультации и трекинг</div>
      <nav aria-label="Нижняя навигация">
        <a v-for="link in sectionLinks" :key="link.href" :href="link.href">{{ link.label }}</a>
        <a :href="PHONE.href">{{ PHONE.label }}</a>
        <a href="mailto:info@sergeyshipulin.kz">info@sergeyshipulin.kz</a>
        <a href="https://t.me/shipulin_prime_channel" target="_blank" rel="noopener">Telegram-канал</a>
      </nav>
    </div>
  </footer>
</template>
