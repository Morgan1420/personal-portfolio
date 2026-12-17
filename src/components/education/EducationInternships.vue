<script setup>
// "Internships": one accordion row per internship — docs/EDUCATION_POPUP.md §3.5.
import { t } from '../../i18n/index.js'
import { ref } from 'vue'
import { projectCover } from '../../composables/useProjects.js'
import { formatRange, isValidMonth, toMonthIndex } from '../../utils/dates.js'

defineProps({
  internships: { type: Array, required: true }, // internshipsOf(): [{ job, projects }]
})
const emit = defineEmits(['open-project'])

const openId = ref(null)
const toggle = (id) => (openId.value = openId.value === id ? null : id)

const dates = ({ start, end }) =>
  start ? formatRange(toMonthIndex(start), end ? toMonthIndex(end) : null) : ''
const year = (project) => (isValidMonth(project.start) ? project.start.slice(0, 4) : '')
</script>

<template>
  <section class="block">
    <h3 class="heading">{{ t('education.internships') }}</h3>
    <div
      v-for="{ job, projects } in internships"
      :key="job.id"
      class="intern"
      :class="{ 'is-open': openId === job.id }"
    >
      <button
        type="button"
        class="intern__row"
        :aria-expanded="openId === job.id ? 'true' : 'false'"
        :aria-controls="`intern-${job.id}`"
        @click="toggle(job.id)"
      >
        <span class="intern__tile" aria-hidden="true">{{ job.organization.short }}</span>
        <span class="intern__text">
          <span class="intern__role">{{ job.role }}</span>
          <span class="intern__org">{{ job.organization.name }}</span>
        </span>
        <span v-if="dates(job)" class="intern__dates">{{ dates(job) }}</span>
        <span class="intern__arrow" aria-hidden="true">↓</span>
      </button>

      <div v-if="openId === job.id" :id="`intern-${job.id}`" class="intern__body">
        <p v-if="job.description" class="intern__desc">{{ job.description }}</p>
        <div v-if="projects.length" class="intern__projects">
          <button
            v-for="project in projects"
            :key="project.id"
            type="button"
            class="mini"
            @click="emit('open-project', project.id, $event)"
          >
            <span class="mini__thumb" aria-hidden="true">
              <img
                v-if="projectCover(project)"
                :src="projectCover(project).src"
                :style="{ objectPosition: projectCover(project).focus || 'center' }"
                alt=""
                loading="lazy"
              />
            </span>
            <span class="mini__text">
              <span class="mini__title">{{ project.title }}</span>
              <span v-if="year(project)" class="mini__year">{{ year(project) }}</span>
            </span>
            <span class="mini__go" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.heading {
  margin-bottom: 4px;
  font-family: var(--font-mono);
  font-weight: 400;
  font-size: var(--fs-label-sm);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.intern {
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  overflow: hidden;
  transition:
    border-color var(--dur) ease,
    box-shadow var(--dur) ease;
}

.intern:hover,
.intern:focus-within,
.intern.is-open {
  border-color: var(--color-accent);
}

.intern:hover {
  box-shadow: var(--shadow-lift);
}

.intern__row {
  width: 100%;
  min-height: 64px;
  margin: 0;
  padding: 12px 18px;
  display: flex;
  align-items: center;
  gap: 16px;
  border: 0;
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.intern__row:focus-visible {
  outline: none; /* the row's border shows focus (focus-within) */
}

.intern__tile {
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lane);
  background: var(--color-tint);
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
}

.intern__text {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.intern__role {
  font-weight: 600;
  font-size: 16px;
}

.intern__org {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--fs-caption);
  color: var(--color-muted);
}

.intern__dates {
  flex: 0 0 auto;
  white-space: nowrap;
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  color: var(--color-muted);
}

.intern__arrow {
  flex: 0 0 auto;
  display: inline-block;
  color: var(--color-accent);
  font-weight: 700;
  transition: transform 0.25s ease;
}

.intern.is-open .intern__arrow {
  transform: rotate(180deg);
}

.intern__body {
  padding: 4px 18px 18px 74px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.intern__desc {
  font-size: var(--fs-small);
  line-height: 1.65;
  color: var(--color-ink-2);
}

.intern__projects {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 10px;
}

/* Compact project card */
.mini {
  margin: 0;
  padding: 8px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--color-line);
  background: var(--color-bg);
  color: var(--color-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    border-color var(--dur) ease,
    translate var(--dur) ease,
    box-shadow var(--dur) ease;
}

.mini:hover,
.mini:focus-visible {
  border-color: var(--color-accent);
  translate: 0 -2px;
  box-shadow: var(--shadow-lift);
}

.mini__thumb {
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-logo);
  overflow: hidden;
  background: var(--color-tint);
}

.mini__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.mini__text {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mini__title {
  font-weight: 600;
  font-size: var(--fs-caption);
  line-height: 1.25;
}

.mini__year {
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  color: var(--color-muted);
}

.mini__go {
  flex: 0 0 auto;
  padding-right: 4px;
  color: var(--color-accent);
  font-weight: 600;
}

@media (max-width: 700px) {
  .intern__dates {
    display: none;
  }

  .intern__body {
    padding-left: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .intern,
  .intern__arrow,
  .mini {
    transition: none;
  }
}
</style>
