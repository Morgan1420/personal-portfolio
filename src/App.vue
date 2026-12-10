<script setup>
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
</template>
