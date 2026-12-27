<script setup>
import { ui } from '../composables/useUi'
import { useHashScroll } from '../composables/useHashScroll'
import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'
import MobileMenu from './MobileMenu.vue'
import ChatWidget from './ChatWidget.vue'
import CursorGlow from './CursorGlow.vue'
import StickyCta from './StickyCta.vue'
import ContactSection from './sections/ContactSection.vue'

// Общий каркас внутренних страниц: шапка, форма заявки, подвал, чат.
defineProps({ section: { type: String, required: true } })

useHashScroll()
</script>

<template>
  <CursorGlow />
  <AppHeader :section="section" />
  <MobileMenu />

  <main id="top">
    <slot />
    <ContactSection />
  </main>

  <AppFooter />
  <ChatWidget />
  <div class="toast" :class="{ show: ui.toastVisible }" role="status">{{ ui.toastText }}</div>
  <StickyCta />
</template>
