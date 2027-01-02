<script setup>
import { facts } from '../../data/about/facts'
import { ABOUT_PATH } from '../../data/navigation'
import BaseIcon from '../ui/BaseIcon.vue'
import portrait from '../../assets/images/sergey-portrait.webp'
</script>

<template>
  <section id="about" class="section">
    <div class="wrap">
      <div v-reveal class="home-about">
        <img :src="portrait" alt="Сергей Шипулин" width="900" height="884" loading="lazy">
        <div class="home-about-copy">
          <div class="eyebrow">Обо мне</div>
          <h2 class="section-title">Сергей Шипулин: сам прошёл путь от&nbsp;кода до&nbsp;бизнеса</h2>
          <p>Бизнес-трекер: помогаю предпринимателям расти через одну измеримую цель и&nbsp;проверку гипотез. Был разработчиком, техническим директором и&nbsp;сооснователем digital-агентства, поэтому говорю с&nbsp;командой на&nbsp;одном языке.</p>
          <div class="home-facts">
            <div><b>{{ facts.experience }}</b><span>в&nbsp;IT: от&nbsp;разработчика до&nbsp;технического директора</span></div>
            <div><b>{{ facts.projects }}</b><span>проекта для бизнеса и&nbsp;госсектора</span></div>
            <div><b>{{ facts.students }}</b><span>человек обучил ИИ и&nbsp;технологическому предпринимательству</span></div>
          </div>
          <div class="home-about-actions">
            <a class="btn btn-primary" :href="ABOUT_PATH">Подробнее обо мне <BaseIcon name="arrow" class="arrow" /></a>
            <a class="text-link" :href="ABOUT_PATH + 'projects/'">Смотреть проекты</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
