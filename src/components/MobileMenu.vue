<script setup>
import { PHONE } from '../config'
import { sectionLinks } from '../data/navigation'
import { ui } from '../composables/useUi'
import { useBlogLinks } from '../utils/taplink'

const props = defineProps({ home: Boolean })
const links = useBlogLinks()(sectionLinks(props.home), 'menu')
const close = () => { ui.menuOpen = false }
</script>

<template>
  <div id="mobileMenu" class="mobile-menu" :aria-hidden="!ui.menuOpen">
    <nav aria-label="Мобильная навигация">
      <a v-for="(link, i) in links" :key="link.href" :href="link.href" @click="close"><small>{{ String(i + 1).padStart(2, '0') }}</small>{{ link.label }}</a>
    </nav>
    <div class="mobile-menu-foot">
      <a class="phone" :href="PHONE.href" @click="close">{{ PHONE.label }}</a>
      <a class="btn btn-primary btn-block" href="#contact" @click="close">Пройти диагностику бесплатно</a>
    </div>
  </div>
</template>
