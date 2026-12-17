<script setup>
import { onMounted } from 'vue'
import { useLanguage } from './composables/useLanguage.js'
import NavBar from './components/layout/NavBar.vue'
import HeroSection from './components/sections/HeroSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import ExperienceSection from './components/sections/ExperienceSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import AchievementsSection from './components/sections/AchievementsSection.vue'
import SkillsSection from './components/sections/SkillsSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import SiteFooter from './components/layout/SiteFooter.vue'
import EventPopover from './components/achievements/EventPopover.vue'
import DetailModal from './components/ui/DetailModal.vue'
import LanguageNotice from './components/layout/LanguageNotice.vue'
import PhoneOnlyNotice from './components/layout/PhoneOnlyNotice.vue'

// A German / Lithuanian page shows its notice on load too;
// after a language switch the page comes back at the same place
const { startLanguage, restoreScroll } = useLanguage()
onMounted(() => {
  startLanguage()
  requestAnimationFrame(restoreScroll)
})
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <ProjectsSection />
    <AchievementsSection />
    <SkillsSection />
    <ContactSection />
  </main>
  <SiteFooter />
  <EventPopover />
  <DetailModal />
  <PhoneOnlyNotice />
  <LanguageNotice />
</template>
