<script setup>
// "Projects": the degree's projects (educationIds), thesis excluded — docs/EDUCATION_POPUP.md §3.6.
import { projectCover } from '../../composables/useProjects.js'
import { isPlaceholder } from '../../composables/useEducation.js'
import { isValidMonth } from '../../utils/dates.js'

defineProps({
  projects: { type: Array, required: true },
})
const emit = defineEmits(['open-project'])

const year = (project) => (isValidMonth(project.start) ? project.start.slice(0, 4) : '')
const firstSkills = (project) =>
  (project.skills ?? []).filter((s) => String(s ?? '').trim() && !isPlaceholder(s)).slice(0, 2)
</script>

<template>
  <section class="block">
    <h3 class="heading">Projects</h3>
    <div class="grid">
      <button
        v-for="project in projects"
        :key="project.id"
        type="button"
        class="card"
        @click="emit('open-project', project.id, $event)"
      >
        <span class="card__thumb" aria-hidden="true">
          <img
            v-if="projectCover(project)"
            :src="projectCover(project).src"
            :style="{ objectPosition: projectCover(project).focus || 'center' }"
            alt=""
            loading="lazy"
          />
        </span>
        <span class="card__text">
          <span class="card__title">{{ project.title }}</span>
          <span class="card__meta">
            <span v-if="year(project)" class="card__year">{{ year(project) }}</span>
            <span v-for="skill in firstSkills(project)" :key="skill" class="card__skill">{{ skill }}</span>
          </span>
        </span>
        <span class="card__go" aria-hidden="true">→</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.block {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.heading {
  font-family: var(--font-mono);
  font-weight: 400;
  font-size: var(--fs-label-sm);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 12px;
}

.card {
  margin: 0;
  padding: 10px;
  display: flex;
  align-items: center;
  gap: 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    border-color var(--dur) ease,
    translate var(--dur) ease,
    box-shadow var(--dur) ease;
}

.card:hover,
.card:focus-visible {
  border-color: var(--color-accent);
  translate: 0 -2px;
  box-shadow: var(--shadow-lift);
}

.card__thumb {
  flex: 0 0 auto;
  width: 64px;
  height: 64px;
  border-radius: var(--radius-lane);
  overflow: hidden;
  background: var(--color-tint);
}

.card__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card__text {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.card__title {
  font-weight: 600;
  font-size: var(--fs-small);
  line-height: 1.25;
}

.card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.card__year {
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  color: var(--color-muted);
}

.card__skill {
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  background: var(--color-tint);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
}

.card__go {
  flex: 0 0 auto;
  padding-right: 6px;
  color: var(--color-accent);
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .card {
    transition: none;
  }
}
</style>
