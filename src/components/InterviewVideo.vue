<script setup>
import { nextTick, ref } from 'vue'
import { goal } from '../utils/goal'
import poster from '../assets/images/interview-cover.webp'

// До нажатия показываем свою обложку: YouTube всегда ставит кадр, выбранный каналом.
// Плеер загружается только после нажатия и начинает с 0:40, сразу с разговора.
const TITLE = 'Интервью с бизнес-трекером Сергеем Шипулиным'
const SRC = 'https://www.youtube-nocookie.com/embed/t21nfEWAOjM?autoplay=1&start=40&rel=0'

const playing = ref(false)
const player = ref(null)

async function play() {
  playing.value = true
  goal('video_play', { video: TITLE })
  await nextTick()
  player.value.focus()
}
</script>

<template>
  <iframe
    v-if="playing"
    ref="player"
    :src="SRC"
    :title="TITLE"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen
  ></iframe>
  <button v-else class="video-poster" type="button" :aria-label="`Смотреть: ${TITLE}`" @click="play">
    <img :src="poster" alt="" width="1280" height="800" loading="lazy">
    <span class="video-caption">
      <small>Интервью · Qonaev Media</small>
      <b>Сергей<br>Шипулин</b>
      <span class="video-play"><i><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg></i>Смотреть</span>
    </span>
  </button>
</template>
