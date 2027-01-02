<script setup>
import ReviewVideo from '../ReviewVideo.vue'
import video1 from '../../assets/videos/video1.mp4'
import video2 from '../../assets/videos/video2.mp4'
import poster1 from '../../assets/images/review1-cover.webp'
import poster2 from '../../assets/images/review2-cover.webp'

const reviews = [
  {
    name: 'Мадина Тайлакбаева', company: 'Alga Group', video: video1, poster: poster1, metric: '500+', caption: 'лидов за 1 день',
    label: 'Смотреть видеоотзыв Мадины Тайлакбаевой',
    before: 'Готовый бизнес-план и стратегия работать в убыток первый год. Интервью с клиентами не проводились, гипотезы не проверялись.',
    after: 'Освоила проблемные интервью, быстро запускает MVP через No Code. В одном из запусков — 500+ лидов за 0 тенге за 1 день. Решения принимаются на основе рынка, а не предположений.'
  },
  {
    name: 'Андрей Сергиенко', company: 'OquMarket', video: video2, poster: poster2, metric: '10', caption: 'первых предоплат',
    label: 'Смотреть видеоотзыв Андрея Сергиенко',
    before: 'Только идея без подтверждённого спроса и понимания аудитории.',
    after: 'Провёл 20 интервью за неделю, собрал MVP, получил первые 10 предоплат. Проект перешёл от идеи к реальным деньгам.'
  }
]
</script>

<template>
  <section id="reviews" class="section">
    <div class="wrap">
      <!-- градиент кольца прогресса вокруг видео -->
      <svg width="0" height="0" style="position:absolute" aria-hidden="true">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#e46bff" />
            <stop offset="1" stop-color="#7a00e0" />
          </linearGradient>
        </defs>
      </svg>
      <div v-reveal class="section-head">
        <div>
          <div class="eyebrow">Отзывы</div>
          <h2 class="section-title">Результаты клиентов</h2>
        </div>
      </div>
      <div class="reviews">
        <article v-for="review in reviews" :key="review.name" v-spot v-reveal class="card review spot">
          <ReviewVideo :src="review.video" :poster="review.poster" :label="review.label" :metric="review.metric" :caption="review.caption" />
          <div>
            <div class="review-head"><h3>{{ review.name }}</h3><span class="company">{{ review.company }}</span></div>
            <div class="review-body">
              <div class="ba before"><div class="ps-label">С чем пришли</div><p>{{ review.before }}</p></div>
              <div class="ba after"><div class="ps-label">Результат</div><p>{{ review.after }}</p></div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
