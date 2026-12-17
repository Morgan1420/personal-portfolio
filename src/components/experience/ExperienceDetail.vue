<script setup>
// Header + body for one experience — docs/EXPERIENCE_POPUP.md §2–§3.
import { t } from '../../i18n/index.js'
import { computed } from 'vue'
import {
  alongside,
  experience,
  isCurrent,
  logoUrl,
  projectsOfRole,
  skillGroupsOfRole,
} from '../../composables/useExperience.js'
import { currentMonthIndex, formatDuration, formatRange, toMonthIndex } from '../../utils/dates.js'
import { isMediaPlaceholder, isValidMedia } from '../../utils/media.js'
import ProjectMedia from '../project/ProjectMedia.vue'
import DetailFacts from '../ui/DetailFacts.vue'
import DetailHeader from '../ui/DetailHeader.vue'
import DetailPager from '../ui/DetailPager.vue'
import DetailProjectGrid from '../ui/DetailProjectGrid.vue'
import DetailSkillsCard from '../ui/DetailSkillsCard.vue'
import IconCheck from '../ui/icons/IconCheck.vue'

const props = defineProps({
  job: { type: Object, required: true }, // an experience.json entry
})
const emit = defineEmits(['close', 'switch-experience', 'open-project', 'open-education'])

const filled = (value) => typeof value === 'string' && value.trim() !== ''

const org = computed(() => props.job.organization ?? {})
const logo = computed(() => logoUrl(org.value.logo))
const current = computed(() => isCurrent(props.job))

const facts = computed(() => {
  const { start, end, location } = props.job
  const from = toMonthIndex(start)
  const to = end ? toMonthIndex(end) : currentMonthIndex()
  const result = [
    { label: t('detail.dates'), value: formatRange(from, end ? to : null) },
    { label: t('detail.duration'), value: formatDuration(Math.max(1, to - from)) },
    { label: t('experienceDetail.organisation'), value: org.value.short },
  ]
  if (filled(location)) result.push({ label: t('experienceDetail.location'), value: location })
  return result
})

// ---- Body ----
const media = computed(() => (props.job.media ?? []).filter((m) => isValidMedia(m) || isMediaPlaceholder(m)))
const overview = computed(() => [props.job.description, ...(props.job.overview ?? [])].filter(filled))
const tasks = computed(() => (props.job.tasks ?? []).filter(filled))
const projects = computed(() => projectsOfRole(props.job))

// Timeline order (oldest first)
const position = computed(() => experience.findIndex((e) => e.id === props.job.id))
const previous = computed(() => experience[position.value - 1] ?? null)
const next = computed(() => experience[position.value + 1] ?? null)

// ---- Sidebar ----
const skillGroups = computed(() => skillGroupsOfRole(props.job))
const along = computed(() => alongside(props.job))

function openAlong(item, event) {
  if (item.educationId) emit('open-education', item.educationId, event)
  else if (item.experienceId) emit('switch-experience', item.experienceId, event)
  else emit('open-project', item.projectId, event)
}
</script>

<template>
  <DetailHeader :kind="t('experienceDetail.kind')" :title="job.role" :tagline="job.tagline || ''" @close="emit('close')">
    <template #pills>
      <span class="pill pill--kind">{{ t('experienceDetail.kind') }}</span>
      <span v-if="filled(job.type)" class="pill pill--chip">{{ job.type }}</span>
      <span v-if="current" class="pill pill--current">
        <span class="pill__dot" aria-hidden="true"></span>
        {{ t('experienceDetail.current') }}
      </span>
    </template>

    <template #lead>
      <span class="logo" :class="{ 'logo--code': !logo }" aria-hidden="true">
        <img v-if="logo" :src="logo" alt="" class="logo__img" />
        <span v-else class="logo__code">{{ org.short }}</span>
      </span>
    </template>

    <template #subtitle>
      <p class="org">
        <span>{{ org.fullName || org.name }}</span>
        <a v-if="org.url" class="org__site" :href="org.url" target="_blank" rel="noopener">
          {{ t('detail.website') }} <span aria-hidden="true">↗</span>
        </a>
      </p>
    </template>

    <DetailFacts :facts="facts" />
  </DetailHeader>

  <div class="scroll" data-modal-scroll>
    <div class="body" :class="{ 'body--with-sidebar': skillGroups.length || along.length }" data-stagger>
      <div class="main">
        <ProjectMedia v-if="media.length" :key="job.id" :items="media" />

        <section v-if="overview.length" class="block block--overview">
          <h3 class="heading">{{ t('detail.overview') }}</h3>
          <p v-for="(paragraph, i) in overview" :key="i" class="overview__text">{{ paragraph }}</p>
        </section>

        <section v-if="tasks.length" class="block">
          <h3 class="heading">{{ t('experienceDetail.whatIDid') }}</h3>
          <ul class="tasks">
            <li v-for="(task, i) in tasks" :key="i" class="task">
              <span class="task__check" aria-hidden="true"><IconCheck /></span>
              <span>{{ task }}</span>
            </li>
          </ul>
        </section>

        <DetailProjectGrid
          v-if="projects.length"
          :projects="projects"
          show-dates
          @open-project="(id, event) => emit('open-project', id, event)"
        />

        <DetailPager
          :aria-label="t('experienceDetail.more')"
          :previous="previous && { label: t('experienceDetail.previous', { org: previous.organization.short }), title: previous.role }"
          :next="next && { label: t('experienceDetail.next', { org: next.organization.short }), title: next.role }"
          @previous="emit('switch-experience', previous.id)"
          @next="emit('switch-experience', next.id)"
        />
      </div>

      <aside v-if="skillGroups.length || along.length" class="side">
        <DetailSkillsCard :groups="skillGroups" />

        <div v-if="along.length" class="along">
          <h3 class="along__title">{{ t('experienceDetail.alongside') }}</h3>
          <button
            v-for="item in along"
            :key="`${item.kind}-${item.title}`"
            type="button"
            class="along__row"
            @click="openAlong(item, $event)"
          >
            <span class="along__text">
              <span class="along__kind">{{ item.kind }}</span>
              <span class="along__name">{{ item.title }}</span>
              <span v-if="item.sub" class="along__sub">{{ item.sub }}</span>
            </span>
            <span class="along__go" aria-hidden="true">→</span>
          </button>
        </div>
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

.pill--chip,
.pill--current {
  min-height: 30px;
  padding: 0 12px;
  background: var(--color-tint);
  color: var(--color-ink);
}

.pill--current {
  gap: 8px;
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.pill__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-live-dot);
  animation: pulse 1.8s ease-in-out infinite;
}

@keyframes pulse {
  50% {
    opacity: 0.35;
  }
}

.logo {
  flex: 0 0 auto;
  width: 96px;
  height: 80px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* No logo file: the organisation's short code on a tint tile */
.logo--code {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-sm);
  background: var(--color-tint);
}

.logo__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.logo__code {
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  font-weight: 700;
  color: var(--color-accent);
}

.org {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 14px;
  row-gap: 2px;
  font-size: 17px;
  color: var(--color-ink-2);
}

.org__site {
  /* 44px touch target without pushing the header apart */
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 44px;
  margin-block: -12px;
  font-size: var(--fs-small);
  font-weight: 600;
  color: var(--color-accent);
  text-decoration: none;
  text-underline-offset: 4px;
}

.org__site:hover,
.org__site:focus-visible {
  text-decoration: underline;
}

/* ---- Body ---- */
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

.tasks {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.task {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 16px;
  line-height: 1.6;
}

.task__check {
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  margin-top: 3px;
  border-radius: 50%;
  background: var(--color-tint);
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* ---- Sidebar ---- */
.side {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.along {
  padding: 22px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
}

.along__title {
  margin: 0 8px 6px;
  font-family: var(--font-display);
  font-size: 20px;
}

.along__row {
  width: 100%;
  margin: 0;
  padding: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 0;
  border-radius: var(--radius-lane);
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--dur-fast) ease;
}

.along__row:hover,
.along__row:focus-visible {
  background: var(--color-tint);
}

.along__text {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.along__kind {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.along__name {
  font-size: var(--fs-caption);
  font-weight: 600;
}

.along__sub {
  font-size: var(--fs-label);
  color: var(--color-muted);
}

.along__go {
  flex: 0 0 auto;
  color: var(--color-accent);
  font-weight: 600;
}

@media (max-width: 700px) {
  .body,
  .body--with-sidebar {
    grid-template-columns: minmax(0, 1fr);
    padding: 24px 16px 40px;
    gap: 32px;
  }

  .side {
    position: static;
  }

  .logo {
    width: 72px;
    height: 60px;
  }

  .logo--code {
    width: 52px;
    height: 52px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pill__dot {
    animation: none;
  }

  .along__row {
    transition: none;
  }
}
</style>
