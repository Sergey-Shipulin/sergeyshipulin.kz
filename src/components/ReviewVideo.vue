<script>
// Одновременно играет только одно видео.
let playingVideo = null
</script>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { goal } from '../utils/goal'

const props = defineProps({
  src: { type: String, required: true },
  poster: { type: String, required: true },
  label: { type: String, required: true },
  metric: { type: String, required: true },
  caption: { type: String, required: true }
})

const RING = 2 * Math.PI * 48.5

const video = ref(null)
const playing = ref(false)
const started = ref(false)
const progress = ref(0)
const time = ref('0:00')
const ring = computed(() => ({ strokeDasharray: RING, strokeDashoffset: RING * (1 - progress.value) }))

const format = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

let raf
function draw() {
  const v = video.value
  if (v.duration) {
    progress.value = v.currentTime / v.duration
    time.value = format(v.duration - v.currentTime)
  }
  if (!v.paused) raf = requestAnimationFrame(draw)
}

function toggle() {
  const v = video.value
  if (v.paused) v.play()
  else v.pause()
}

function onPlay() {
  if (playingVideo && playingVideo !== video.value) playingVideo.pause()
  playingVideo = video.value
  if (!started.value) goal('video_play', { video: props.label }) // пауза и продолжение не считаются
  playing.value = started.value = true
  draw()
}

function onPause() {
  playing.value = false
  cancelAnimationFrame(raf)
}

function onEnded() {
  playing.value = started.value = false
  progress.value = 0
  video.value.currentTime = 0
}

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <div class="tg-video" :class="{ playing, started }" @click="toggle">
    <span class="wave"></span>
    <svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="48.5" /><circle class="fg" cx="50" cy="50" r="48.5" :style="ring" /></svg>
    <video ref="video" :src="src" :poster="poster" preload="metadata" playsinline @play="onPlay" @pause="onPause" @ended="onEnded" @loadedmetadata="time = format(video.duration)"></video>
    <span class="cover"><img :src="poster" alt="" loading="lazy"><b>{{ metric }}</b><small>{{ caption }}</small></span>
    <button class="play" type="button" :aria-label="label"><span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg></span></button>
    <span class="time">{{ time }}</span>
  </div>
</template>
