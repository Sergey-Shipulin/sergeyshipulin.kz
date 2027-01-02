<script setup>
import CycleStepper from '../CycleStepper.vue'
import InterviewVideo from '../InterviewVideo.vue'

const checklist = [
  'определяете одну измеримую цель',
  'находите узкое место, которое тормозит результат',
  'формируете гипотезы',
  'запускаете короткие спринты',
  'фиксируете результат в цифрах'
]
</script>

<template>
  <section id="tracking" class="section">
    <div class="wrap">
      <div class="tracking">
        <div v-reveal class="video-frame">
          <InterviewVideo />
        </div>
        <div v-reveal class="tracking-copy" style="--d:.1s">
          <div class="eyebrow">Метод</div>
          <h2 class="section-title">Что такое бизнес-трекинг?</h2>
          <p>Трекинг — это система управляемого роста через работу с ключевым ограничением бизнеса.</p>
          <div class="checklist-title">Вместо распыления на десятки задач вы:</div>
          <ul class="checklist">
            <li v-for="item in checklist" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
      <CycleStepper />
    </div>
  </section>
</template>
