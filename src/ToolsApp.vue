<script setup>
import { ui } from './composables/useUi'
import { useHashScroll } from './composables/useHashScroll'
import { findPage, hub } from './data/tools'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import MobileMenu from './components/MobileMenu.vue'
import ChatWidget from './components/ChatWidget.vue'
import CursorGlow from './components/CursorGlow.vue'
import StickyCta from './components/StickyCta.vue'
import ContactSection from './components/sections/ContactSection.vue'
import ToolsHub from './components/tools/ToolsHub.vue'
import ToolPage from './components/tools/ToolPage.vue'
import './assets/styles/tools.css'

const props = defineProps({ path: { type: String, required: true } })
const page = findPage(props.path)

useHashScroll()
</script>

<template>
  <CursorGlow />
  <AppHeader />
  <MobileMenu />

  <main id="top">
    <ToolsHub v-if="page === hub" />
    <ToolPage v-else :tool="page" />
    <ContactSection />
  </main>

  <AppFooter />
  <ChatWidget />
  <div class="toast" :class="{ show: ui.toastVisible }" role="status">{{ ui.toastText }}</div>
  <StickyCta />
</template>
