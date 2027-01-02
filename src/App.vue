<script setup>
import { ui } from './composables/useUi'
import { useHashScroll } from './composables/useHashScroll'
import { providePage } from './utils/taplink'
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
import ToolsSection from './components/sections/ToolsSection.vue'
import BenefitsSection from './components/sections/BenefitsSection.vue'
import CalculatorSection from './components/sections/CalculatorSection.vue'
import PricingSection from './components/sections/PricingSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import ReviewsSection from './components/sections/ReviewsSection.vue'
import FaqSection from './components/sections/FaqSection.vue'
import ContactSection from './components/sections/ContactSection.vue'

providePage('/')
useHashScroll()
</script>

<template>
  <CursorGlow />
  <AppHeader home />
  <MobileMenu home />

  <main id="top">
    <HeroSection />
    <AudienceSection />
    <TrackingSection />
    <SimulatorSection />
    <QuizSection />
    <ToolsSection />
    <BenefitsSection />
    <CalculatorSection />
    <PricingSection />
    <AboutSection />
    <ReviewsSection />
    <FaqSection />
    <ContactSection />
  </main>

  <AppFooter home />
  <ChatWidget />
  <div class="toast" :class="{ show: ui.toastVisible }" role="status">{{ ui.toastText }}</div>
  <StickyCta />
</template>
