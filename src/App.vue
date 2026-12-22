<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ProjectModal from './components/ProjectModal.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
import { projects } from './data/projects'

const selected = ref(null)
const openProject = (id) => {
  selected.value = projects.find((project) => project.id === id) ?? null
}
</script>

<template>
  <a
    href="#main"
    class="sr-only z-50 rounded-lg bg-ink px-4 py-2 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
  >
    Lewati ke konten
  </a>
  <NavBar />
  <main id="main">
    <HeroSection @open-project="openProject" />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection @open-project="openProject" />
    <ExperienceSection />
    <ContactSection />
  </main>
  <AppFooter />
  <ProjectModal :project="selected" @close="selected = null" />
</template>
