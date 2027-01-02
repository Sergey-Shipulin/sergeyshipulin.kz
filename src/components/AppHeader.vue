<script setup>
import { onMounted, reactive, ref } from 'vue'
import { PHONE } from '../config'
import { headerLinks } from '../data/navigation'
import { ui } from '../composables/useUi'
import { useBlogLinks } from '../utils/taplink'
import { useWindowEvent } from '../composables/useWindowEvent'

// section — адрес раздела, к которому относится страница: /tools/ или /about/
const props = defineProps({ home: Boolean, section: { type: String, default: '' } })
const links = useBlogLinks()(headerLinks(props.home), 'header')
// на внутренних страницах всегда подсвечен свой раздел
const ownLink = props.home ? -1 : links.findIndex(l => l.href === props.section)

const nav = ref(null)
const scrolled = ref(false)
const progress = ref(0)
const current = ref(ownLink)
const pill = reactive({ opacity: 0, width: '0px', transform: 'translateX(0px)' })

let ticking = false
function update() {
  ticking = false
  const y = window.scrollY
  const max = document.documentElement.scrollHeight - window.innerHeight
  scrolled.value = y > 20
  progress.value = max > 0 ? y / max : 0

  if (!props.home) return movePill(ownLink)

  // какая секция сейчас на экране
  const line = window.innerHeight * 0.4
  const above = id => document.querySelector(id).getBoundingClientRect().top < line
  let active = -1
  links.forEach((l, i) => { if (l.href.startsWith('#') && above(l.href)) active = i })
  if (above('#contact')) active = -1
  movePill(active)
}

function movePill(i) {
  current.value = i
  const link = nav.value.querySelectorAll('a')[i]
  pill.opacity = link ? 1 : 0
  if (!link) return
  pill.width = link.offsetWidth + 'px'
  pill.transform = `translateX(${link.offsetLeft}px)`
}

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(update)
}

useWindowEvent('scroll', onScroll, { passive: true })
useWindowEvent('resize', update)
useWindowEvent('keydown', e => { if (e.key === 'Escape') ui.menuOpen = false })
// соседние секции монтируются вместе с шапкой, ждём следующего кадра
onMounted(() => requestAnimationFrame(update))
</script>

<template>
  <div class="progress" :style="{ transform: `scaleX(${progress})` }"></div>
  <header class="header" :class="{ scrolled }">
    <div class="wrap">
      <div class="header-bar">
        <a :href="home ? '#top' : '/'" class="logo" aria-label="На главную">
          <span class="logo-name">Шипулин</span>
        </a>
        <nav ref="nav" class="nav" aria-label="Основная навигация">
          <span class="nav-pill" :style="pill"></span>
          <a v-for="(link, i) in links" :key="link.href" :href="link.href" :class="{ active: i === current }" :aria-current="i === ownLink ? 'true' : null">{{ link.label }}</a>
        </nav>
        <div class="header-actions">
          <a class="phone" :href="PHONE.href">{{ PHONE.label }}</a>
          <a class="btn btn-primary" href="#contact">Записаться</a>
          <button
            class="burger"
            type="button"
            :aria-label="ui.menuOpen ? 'Закрыть меню' : 'Открыть меню'"
            :aria-expanded="ui.menuOpen"
            aria-controls="mobileMenu"
            @click="ui.menuOpen = !ui.menuOpen"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
