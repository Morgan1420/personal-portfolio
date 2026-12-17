<script setup>
// Phone (≤ 700px) Experience: foldable cards instead of the horizontal timeline — docs/PHONE_PART2_EXPERIENCE.md.
// Top part folds / unfolds (one card open at a time); below the line, project boxes open the project
// pop-up and anything else opens the experience pop-up.
import { nextTick, ref } from 'vue'
import { t } from '../../i18n/index.js'
import { experience, isCurrent, logoUrl, projectsOfRole } from '../../composables/useExperience.js'
import { projectCover } from '../../composables/useProjects.js'
import { useDetailModal } from '../../composables/useDetailModal.js'
import { formatMonth, formatRange, isValidMonth, toMonthIndex } from '../../utils/dates.js'

const { openExperience, openProject } = useDetailModal()

function projectDate({ start, end, ongoing }) {
  if (!isValidMonth(start)) return ''
  const from = formatMonth(toMonthIndex(start))
  return ongoing && !isValidMonth(end) ? `${from} – ${t('dates.present')}` : from
}

// Newest first
const jobs = [...experience]
  .sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''))
  .map((job) => {
    const current = isCurrent(job)
    const range = formatRange(toMonthIndex(job.start), job.end ? toMonthIndex(job.end) : null)
    return {
      id: job.id,
      role: job.role,
      org: job.organization.name,
      orgShort: job.organization.short,
      logo: logoUrl(job.organization.logo),
      description: job.description,
      dates: current ? `${range} · ${t('experience.now')}` : range,
      current,
      projects: projectsOfRole(job)
        .slice()
        .reverse()
        .map((project) => ({
          id: project.id,
          title: project.title,
          date: projectDate(project),
          cover: projectCover(project),
        })),
    }
  })

// ---- Folding: one open card; the tapped card's top stays where it is ----
const openId = ref(null)
const instant = ref(null) // a card that folds without animation (it sat above the tapped one)
const cardEls = {}

async function toggle(id) {
  const el = cardEls[id]
  const before = el.getBoundingClientRect().top
  const previous = openId.value
  // A card folding above this one would pull it up mid-animation: fold that one at once instead
  if (previous && previous !== id && cardEls[previous].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) {
    instant.value = previous
  }
  openId.value = previous === id ? null : id
  await nextTick()
  const shift = el.getBoundingClientRect().top - before
  if (shift) window.scrollBy({ top: shift, behavior: 'instant' })
  requestAnimationFrame(() => (instant.value = null))
}

const openDetail = (job, event) => openExperience(job.id, { trigger: event.currentTarget })
const openProjectDetail = (project, event) => openProject(project.id, { trigger: event.currentTarget })
</script>

<template>
  <ol class="xp">
    <li v-for="job in jobs" :key="job.id" class="xp__entry">
      <span class="xp__dates">{{ job.dates }}</span>
      <div
        :ref="(el) => (cardEls[job.id] = el)"
        class="card"
        :class="{ 'is-open': openId === job.id, 'is-current': job.current, 'is-instant': instant === job.id }"
      >
        <button
          type="button"
          class="card__top"
          :aria-expanded="openId === job.id"
          :aria-controls="`xp-${job.id}`"
          @click="toggle(job.id)"
        >
          <span class="card__head">
            <span class="card__logo" aria-hidden="true">
              <img v-if="job.logo" :src="job.logo" alt="" loading="lazy" />
              <span v-else>{{ job.orgShort }}</span>
            </span>
            <span class="card__names">
              <span class="card__role">{{ job.role }}</span>
              <span class="card__org">{{ job.org }}</span>
            </span>
            <span class="card__chevron" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
            </span>
          </span>
          <span class="card__desc">{{ job.description }}</span>
        </button>

        <!-- Bottom part: the grid row animates 0fr ↔ 1fr; inert while folded -->
        <div :id="`xp-${job.id}`" class="card__fold" :inert="openId !== job.id">
          <div class="card__fold-inner">
            <div class="card__bottom">
              <template v-if="job.projects.length">
                <span class="card__projects-label">{{ t('experience.projectsCount', { n: job.projects.length }) }}</span>
                <!-- tabindex -1: the project buttons are the stops (Firefox would add the row itself) -->
                <div class="card__projects" tabindex="-1">
                  <button
                    v-for="project in job.projects"
                    :key="project.id"
                    type="button"
                    class="pbox"
                    :aria-label="t('projects.open', { title: project.title })"
                    @click="openProjectDetail(project, $event)"
                  >
                    <span class="pbox__image">
                      <img
                        v-if="project.cover"
                        :src="project.cover.src"
                        :style="{ objectPosition: project.cover.focus || 'center' }"
                        alt=""
                        loading="lazy"
                      />
                    </span>
                    <span class="pbox__text">
                      <span class="pbox__title">{{ project.title }}</span>
                      <span v-if="project.date" class="pbox__date">{{ project.date }}</span>
                    </span>
                  </button>
                </div>
              </template>
              <!-- After the projects in Tab order; it sits under them (z-index 0) and fills the bottom part -->
              <button
                type="button"
                class="card__details-hit"
                :aria-label="t('experience.openDetails', { role: job.role })"
                @click="openDetail(job, $event)"
              ></button>
              <span class="card__more" aria-hidden="true">{{ t('timeline.viewDetails') }} →</span>
            </div>
          </div>
        </div>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.xp {
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.xp__entry {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.xp__dates {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-muted);
}

/* ---- Card: white, accent border when open; the current role is all accent ---- */
.card {
  --card-tint: var(--color-tint);
  --card-tint-fg: var(--color-accent);
  --card-line: var(--color-line);
  --pbox-bg: var(--color-bg);
  --pbox-line: var(--color-line);
  border-radius: 20px;
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  color: var(--color-ink);
  overflow: hidden;
}

.card.is-open {
  border-color: var(--color-accent);
}

.card.is-current {
  --card-tint: var(--color-on-accent-soft);
  --card-tint-fg: var(--color-bg);
  --card-line: var(--color-on-accent-rule);
  --pbox-bg: var(--color-on-accent-faint);
  --pbox-line: var(--color-on-accent-rule);
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-bg);
}

button {
  margin: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

/* ---- Top part ---- */
.card__top {
  width: 100%;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card__top:focus-visible,
.card__details-hit:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: -4px;
  border-radius: 18px;
}

.card__head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
}

.card__logo {
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  padding: 6px;
  border-radius: 12px;
  background: var(--card-tint);
  color: var(--card-tint-fg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: 10px;
  text-align: center;
}

.card__logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* Dark logos stay readable on the accent card */
.card.is-current .card__logo {
  background: var(--color-surface);
}

.card__names {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.card__role {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 20px;
  line-height: 1.1;
}

.card__org {
  font-size: 13px;
  opacity: 0.8;
}

.card__chevron {
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--card-tint);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease;
}

.card.is-open .card__chevron {
  transform: rotate(180deg);
}

.card__desc {
  font-size: 14px;
  line-height: 1.55;
  opacity: 0.9;
}

/* ---- Bottom part: folds with a 0fr → 1fr grid row ---- */
.card__fold {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.25s ease;
}

.card.is-open .card__fold {
  grid-template-rows: 1fr;
}

.card__fold-inner {
  min-height: 0;
  overflow: hidden;
}

.card.is-instant .card__fold,
.card.is-instant .card__chevron {
  transition: none;
}

.card__bottom {
  position: relative;
  padding: 14px 0 16px;
  border-top: 1px solid var(--card-line);
}

/* Fills the bottom part under everything else: any tap that isn't a project opens the pop-up */
.card__details-hit {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  padding: 0;
}

.card__details-hit:focus-visible {
  border-radius: 0 0 18px 18px;
}

.card__projects-label,
.card__more {
  position: relative;
  z-index: 1;
  pointer-events: none;
}

.card__projects-label {
  display: block;
  padding: 0 18px 10px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.75;
}

.card__projects {
  position: relative;
  z-index: 1;
  width: fit-content;
  max-width: 100%;
  display: flex;
  gap: 10px;
  padding: 0 18px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 18px;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.card__projects::-webkit-scrollbar {
  display: none;
}

.pbox {
  flex: 0 0 168px;
  scroll-snap-align: start;
  padding: 0;
  border-radius: 14px;
  border: 1px solid var(--pbox-line);
  background: var(--pbox-bg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.pbox:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: -4px;
}

.pbox__image {
  aspect-ratio: 16 / 10;
  background: var(--card-tint);
  overflow: hidden;
}

.pbox__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.pbox__text {
  padding: 10px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pbox__title {
  font-weight: 600;
  font-size: 14px;
  line-height: 1.25;
}

.pbox__date {
  font-family: var(--font-mono);
  font-size: 10px;
  opacity: 0.75;
}

.card__more {
  display: flex;
  justify-content: flex-end;
  padding: 14px 18px 0;
  font-size: 14px;
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .card__fold,
  .card__chevron {
    transition: none;
  }
}
</style>
