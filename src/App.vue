<script setup>
import { nextTick, onMounted } from 'vue'
import { ui } from './composables/useUi'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import MobileMenu from './components/MobileMenu.vue'
import ChatWidget from './components/ChatWidget.vue'
import CursorGlow from './components/CursorGlow.vue'
import StickyCta from './components/StickyCta.vue'
import HeroSection from './components/sections/HeroSection.vue'
import AudienceSection from './components/sections/AudienceSection.vue'
import TrackingSection from './components/sections/TrackingSection.vue'
import SimulatorSection from './components/sections/SimulatorSection.vue'
import QuizSection from './components/sections/QuizSection.vue'
import BenefitsSection from './components/sections/BenefitsSection.vue'
import CalculatorSection from './components/sections/CalculatorSection.vue'
import PricingSection from './components/sections/PricingSection.vue'
import ReviewsSection from './components/sections/ReviewsSection.vue'
import FaqSection from './components/sections/FaqSection.vue'
import ContactSection from './components/sections/ContactSection.vue'

// При разработке страница рисуется после загрузки скрипта, поэтому переход
// по ссылке вида /#pricing браузер сам не выполнит.
onMounted(async () => {
  const id = window.location.hash.slice(1)
  if (!id) return
  await nextTick()
  document.getElementById(id)?.scrollIntoView()
})
</script>

<template>
  <CursorGlow />
  <AppHeader />
  <MobileMenu />

  <main id="top">
    <HeroSection />
    <AudienceSection />
    <TrackingSection />
    <SimulatorSection />
    <QuizSection />
    <BenefitsSection />
    <CalculatorSection />
    <PricingSection />
    <ReviewsSection />
    <FaqSection />
    <ContactSection />
  </main>

  <AppFooter />
  <ChatWidget />
  <div class="toast" :class="{ show: ui.toastVisible }" role="status">{{ ui.toastText }}</div>
  <StickyCta />
</template>
