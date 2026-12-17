<script setup>
// Header + body for one degree — docs/EDUCATION_POPUP.md §2–§3.
import { t } from '../../i18n/index.js'
import { computed } from 'vue'
import {
  academicYears,
  degreeProjects,
  internshipsOf,
  pairOf,
  sidequestsOf,
  skillGroupsOf,
} from '../../composables/useEducation.js'
import { projectById } from '../../composables/useProjects.js'
import { currentMonthIndex, formatDuration, formatRange, toMonthIndex } from '../../utils/dates.js'
import { isMediaPlaceholder, isValidMedia } from '../../utils/media.js'
import ProjectMedia from '../project/ProjectMedia.vue'
import EducationInternships from './EducationInternships.vue'
import EducationSidequests from './EducationSidequests.vue'
import EducationYears from './EducationYears.vue'
import DetailFacts from '../ui/DetailFacts.vue'
import DetailProjectGrid from '../ui/DetailProjectGrid.vue'
import DetailSkillsCard from '../ui/DetailSkillsCard.vue'
import DetailHeader from '../ui/DetailHeader.vue'
import IconDualDegree from '../ui/icons/IconDualDegree.vue'
import IconGraduation from '../ui/icons/IconGraduation.vue'
import IconLink from '../ui/icons/IconLink.vue'

const props = defineProps({
  education: { type: Object, required: true },
})
const emit = defineEmits(['close', 'switch-education', 'open-project'])

const filled = (value) => typeof value === 'string' && value.trim() !== ''

const pair = computed(() => pairOf(props.education))

function dateRange(start, end) {
  if (!start) return ''
  return formatRange(toMonthIndex(start), end ? toMonthIndex(end) : null)
}

const facts = computed(() => {
  const { start, end, institution, grade, credits } = props.education
  const result = []
  if (start) {
    result.push({ label: t('detail.dates'), value: dateRange(start, end) })
    const to = end ? toMonthIndex(end) : currentMonthIndex()
    result.push({ label: t('detail.duration'), value: formatDuration(Math.max(1, to - toMonthIndex(start))) })
  }
  if (filled(institution)) result.push({ label: t('education.institution'), value: institution })
  if (grade !== null && grade !== undefined && grade !== '') result.push({ label: t('education.grade'), value: String(grade) })
  if (credits !== null && credits !== undefined && credits !== '') result.push({ label: t('education.credits'), value: String(credits) })
  return result
})

const thesis = computed(() => {
  const project = projectById(props.education.thesisProjectId)
  return project ? { id: project.id, title: project.title, dates: dateRange(project.start, project.end) } : null
})

const media = computed(() => (props.education.media ?? []).filter((m) => isValidMedia(m) || isMediaPlaceholder(m)))
const overview = computed(() => (props.education.overview ?? []).filter(filled))
const years = computed(() => academicYears(props.education))
const internships = computed(() => internshipsOf(props.education))
const projects = computed(() => degreeProjects(props.education))
const sidequests = computed(() => sidequestsOf(props.education))
const skillGroups = computed(() => skillGroupsOf(props.education))

const openProject = (id, event) => emit('open-project', id, event)
</script>

<template>
  <DetailHeader :kind="t('education.kind')" :title="education.degree" :tagline="education.tagline || ''" @close="emit('close')">
    <template #pills>
      <span class="pill pill--kind">{{ t('education.kind') }}</span>
      <span v-if="filled(education.type)" class="pill pill--chip">{{ education.type }}</span>
      <span v-if="pair" class="pill pill--chip"><IconDualDegree />{{ t('education.dualDegree') }}</span>
    </template>

    <button v-if="pair" type="button" class="pair" data-stagger @click="emit('switch-education', pair.id)">
      <IconLink />
      <span class="pair__text">{{ t('education.pair', { degree: pair.degree }) }}</span>
    </button>

    <DetailFacts :facts="facts" />
  </DetailHeader>

  <div class="scroll" data-modal-scroll>
    <div class="body body--with-sidebar" data-stagger>
      <div class="main">
        <button v-if="thesis" type="button" class="bar" @click="emit('open-project', thesis.id, $event)">
          <span class="bar__tile" aria-hidden="true"><IconGraduation /></span>
          <span class="bar__text">
            <span class="bar__label">{{ t('education.thesis') }}</span>
            <span class="bar__title">{{ thesis.title }}</span>
          </span>
          <span v-if="thesis.dates" class="bar__dates">{{ thesis.dates }}</span>
          <span class="bar__go">{{ t('education.view') }} <span aria-hidden="true">→</span></span>
        </button>

        <ProjectMedia v-if="media.length" :key="education.id" :items="media" />

        <section v-if="overview.length" class="block block--overview">
          <h3 class="heading">{{ t('detail.overview') }}</h3>
          <p v-for="(paragraph, i) in overview" :key="i" class="overview__text">{{ paragraph }}</p>
        </section>

        <EducationYears v-if="years.length" :years="years" @open-project="openProject" />
        <EducationInternships v-if="internships.length" :internships="internships" @open-project="openProject" />
        <DetailProjectGrid v-if="projects.length" :projects="projects" @open-project="openProject" />
        <EducationSidequests v-if="sidequests.length" :items="sidequests" />
      </div>

      <aside class="side">
        <DetailSkillsCard :groups="skillGroups" :empty-text="t('education.skillsPlaceholder')" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
/* ---- Header ---- */
.pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
}

.pill--kind {
  padding: 6px 12px;
  border: 1px solid var(--color-accent);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.pill--chip {
  min-height: 30px;
  padding: 0 12px;
  background: var(--color-tint);
  color: var(--color-ink);
}

.pair {
  align-self: flex-start;
  min-height: 44px;
  margin: -8px 0 -4px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font: inherit;
  font-size: var(--fs-small);
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}

.pair :deep(svg) {
  flex: 0 0 auto;
}

.pair:hover .pair__text,
.pair:focus-visible .pair__text {
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* ---- Body (same grid as the project pop-up) ---- */
.scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.body {
  padding: 32px 48px 48px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 48px;
  align-items: start;
}

.body--with-sidebar {
  grid-template-columns: minmax(0, 1fr) 300px;
}

.main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.block {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.block--overview {
  gap: 12px;
}

.heading {
  font-family: var(--font-mono);
  font-weight: 400;
  font-size: var(--fs-label-sm);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.overview__text {
  font-size: var(--fs-body);
  line-height: 1.7;
  color: var(--color-ink-2);
}

/* ---- Bachelor's thesis bar ---- */
.bar {
  width: 100%;
  min-height: 68px;
  margin: 0;
  padding: 12px 18px;
  display: flex;
  align-items: center;
  gap: 16px;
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

.bar:hover,
.bar:focus-visible {
  border-color: var(--color-accent);
  translate: 0 -2px;
  box-shadow: var(--shadow-lift);
}

.bar__tile {
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lane);
  background: var(--color-accent);
  color: var(--color-on-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.bar__text {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.bar__label {
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.bar__title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
  font-size: 16px;
}

.bar__dates {
  flex: 0 0 auto;
  white-space: nowrap;
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  color: var(--color-muted);
}

.bar__go {
  flex: 0 0 auto;
  white-space: nowrap;
  font-weight: 600;
  font-size: var(--fs-caption);
  color: var(--color-accent);
}

/* ---- Sidebar ---- */
.side {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

@media (max-width: 700px) {
  .side {
    position: static;
  }

  .body,
  .body--with-sidebar {
    grid-template-columns: minmax(0, 1fr);
    padding: 24px 16px 40px;
    gap: 32px;
  }

  .bar__dates {
    display: none;
  }
}
</style>
