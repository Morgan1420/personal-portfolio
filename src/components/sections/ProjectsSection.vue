<script setup>
import { t } from '../../i18n/index.js'
import { carouselProjects, pinnedProjects } from '../../composables/useProjects.js'
import { useDetailModal } from '../../composables/useDetailModal.js'
import PinnedProjectCard from '../project/PinnedProjectCard.vue'
import ProjectCarousel from '../project/ProjectCarousel.vue'
import IconArrowUpRight from '../ui/icons/IconArrowUpRight.vue'

const { openProject } = useDetailModal()

function open(project, event) {
  openProject(project.id, { trigger: event.currentTarget })
}
</script>

<template>
  <section id="projects" class="projects" aria-labelledby="projects-title">
    <div class="container projects__inner">
      <p class="section-label projects__label">{{ t('projects.label') }}</p>
      <div class="projects__header">
        <h2 id="projects-title" class="projects__title">{{ t('projects.title') }}</h2>
        <a class="projects__github" href="https://github.com/Morgan1420" target="_blank" rel="noopener noreferrer">
          {{ t('projects.github') }}
          <IconArrowUpRight />
        </a>
      </div>

      <div v-if="pinnedProjects.length" class="projects__pinned">
        <PinnedProjectCard
          v-for="(project, i) in pinnedProjects"
          :key="project.id"
          :project="project"
          :placeholder="i"
          @click="open(project, $event)"
        />
      </div>
    </div>

    <ProjectCarousel v-if="carouselProjects.length" :projects="carouselProjects" />
  </section>
</template>

<style scoped>
.projects {
  background: var(--color-surface);
  border-top: 1px solid var(--color-line);
  border-bottom: 1px solid var(--color-line);
}

.projects__inner {
  padding-top: var(--section-pad);
}

.projects__label {
  margin-bottom: 12px;
}

.projects__header {
  margin-bottom: 40px;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.projects__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-h2);
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.projects__github {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 16px;
}

.projects__pinned {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  align-items: start;
}
</style>
