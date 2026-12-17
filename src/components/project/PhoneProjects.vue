<script setup>
// Phone (≤ 700px) Projects — docs/PHONE_PART3.md §1: pinned cards in a snapping swipe row with pager dots,
// then "More projects" as an automatic carousel (the shared marquee loop), then "More on GitHub".
import { computed, ref, watch } from 'vue'
import { t } from '../../i18n/index.js'
import { carouselProjects, pinnedProjects, projectCover } from '../../composables/useProjects.js'
import { useDetailModal } from '../../composables/useDetailModal.js'
import { useMarquee } from '../../composables/useMarquee.js'
import ProjectSkillChips from './ProjectSkillChips.vue'
import IconArrowUpRight from '../ui/icons/IconArrowUpRight.vue'

const LOOP_SECONDS = 38

const { openProject } = useDetailModal()
const open = (project, event) => openProject(project.id, { trigger: event.currentTarget })

const pinned = pinnedProjects.map((project) => ({
  project,
  cover: projectCover(project),
  summary: project.summary || project.tagline || '',
}))

// ---- Pager dots: the card nearest the row's left edge ----
const pinnedRow = ref(null)
const active = ref(0)
function onPinnedScroll() {
  const row = pinnedRow.value
  if (!row) return
  if (row.scrollLeft >= row.scrollWidth - row.clientWidth - 2) {
    active.value = pinned.length - 1 // the last card can't snap to the start
    return
  }
  const first = row.children[0]?.offsetLeft ?? 0
  let best = 0
  ;[...row.children].forEach((card, i) => {
    if (Math.abs(card.offsetLeft - first - row.scrollLeft) < Math.abs(row.children[best].offsetLeft - first - row.scrollLeft)) best = i
  })
  active.value = best
}

// ---- More projects: marquee; one copy only (a plain swipe row) with reduced motion ----
const scroller = ref(null)
const list = ref(null)
const copyCount = ref(2)
const { reducedMotion } = useMarquee({ scroller, list, copies: copyCount, duration: LOOP_SECONDS })
watch(reducedMotion, (reduced) => (copyCount.value = reduced ? 1 : 2), { immediate: true })

const more = computed(() =>
  Array.from({ length: copyCount.value }, (_, copy) =>
    carouselProjects.map((project) => ({ project, cover: projectCover(project), key: `${project.id}-${copy}`, copy: copy > 0 })),
  ).flat(),
)
</script>

<template>
  <div class="pp">
    <!-- tabindex -1 on the rows: their buttons are the Tab stops (Firefox would add the row too) -->
    <div v-if="pinned.length" ref="pinnedRow" class="pp__pinned swipe" tabindex="-1" @scroll.passive="onPinnedScroll">
      <button
        v-for="(entry, i) in pinned"
        :key="entry.project.id"
        type="button"
        class="pin"
        :aria-label="t('projects.open', { title: entry.project.title })"
        @click="open(entry.project, $event)"
      >
        <span class="pin__image" :class="`pin__image--${i % 3}`">
          <img v-if="entry.cover" :src="entry.cover.src" :style="{ objectPosition: entry.cover.focus || 'center' }" alt="" loading="lazy" />
          <span v-else class="pin__placeholder">{{ t('projects.imagePlaceholder') }}</span>
        </span>
        <span class="pin__body">
          <span class="pin__title">{{ entry.project.title }}</span>
          <span v-if="entry.summary" class="pin__summary">{{ entry.summary }}</span>
          <ProjectSkillChips class="pin__skills" :skills="entry.project.skills" />
        </span>
      </button>
    </div>

    <div v-if="pinned.length > 1" class="pp__dots" aria-hidden="true">
      <span v-for="(entry, i) in pinned" :key="entry.project.id" class="dot" :class="{ 'is-active': i === active }"></span>
    </div>

    <template v-if="carouselProjects.length">
      <p class="pp__more-label">{{ t('projects.more') }}</p>
      <div ref="scroller" class="pp__more swipe" role="region" :aria-label="t('projects.carousel')" tabindex="-1">
        <div ref="list" class="pp__more-list">
          <button
            v-for="entry in more"
            :key="entry.key"
            type="button"
            class="mini"
            :aria-label="t('projects.open', { title: entry.project.title })"
            :tabindex="entry.copy ? -1 : undefined"
            :aria-hidden="entry.copy ? 'true' : undefined"
            @click="open(entry.project, $event)"
          >
            <span class="mini__image">
              <img v-if="entry.cover" :src="entry.cover.src" :style="{ objectPosition: entry.cover.focus || 'center' }" alt="" loading="lazy" />
              <span v-else class="mini__placeholder">{{ t('projects.imagePlaceholderShort') }}</span>
            </span>
            <span class="mini__title">{{ entry.project.title }}</span>
          </button>
        </div>
      </div>
    </template>

    <a class="pp__github" href="https://github.com/Morgan1420" target="_blank" rel="noopener noreferrer">
      {{ t('projects.github') }}
      <IconArrowUpRight />
    </a>
  </div>
</template>

<style scoped>
.pp {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

button {
  margin: 0;
  padding: 0;
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

/* Shared swipe row: the first card lines up with the text, the next one peeks in */
.swipe {
  display: flex;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-x: contain;
}

.swipe::-webkit-scrollbar {
  display: none;
}

.swipe:focus {
  outline: none;
}

/* ---- Pinned ---- */
.pp__pinned {
  align-items: stretch;
  gap: 12px;
  padding: 2px 20px 4px;
  scroll-padding: 0 20px;
  scroll-snap-type: x mandatory;
}

.pin {
  flex: 0 0 300px;
  scroll-snap-align: start;
  border-radius: 20px;
  border: 1px solid var(--color-line);
  background: var(--color-bg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.pin:focus-visible,
.mini:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.pin__image {
  aspect-ratio: 16 / 9;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.pin__image--2 {
  background: var(--color-tint-2);
  color: var(--color-ink-2);
}

.pin__image img,
.mini__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.pin__placeholder,
.mini__placeholder {
  font-family: var(--font-mono);
  font-size: 12px;
}

.pin__body {
  flex: 1;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pin__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  line-height: 1.1;
}

.pin__summary {
  font-size: 14px;
  line-height: 1.55;
  color: var(--color-ink-2);
}

.pin__skills {
  margin-top: auto;
  padding-top: 4px;
}

/* ---- Dots ---- */
.pp__dots {
  display: flex;
  justify-content: center;
  gap: 6px;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 3px;
  background: var(--color-line-strong);
  transition:
    width 0.2s ease,
    background-color 0.2s ease;
}

.dot.is-active {
  width: 18px;
  background: var(--color-accent);
}

/* ---- More projects ---- */
.pp__more-label {
  margin: 8px 20px 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.pp__more-list {
  width: max-content;
  padding: 2px 8px 2px 20px;
  display: flex;
}

.mini {
  flex: 0 0 200px;
  margin-right: 12px;
  border-radius: 18px;
  border: 1px solid var(--color-line);
  background: var(--color-bg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.mini__image {
  aspect-ratio: 4 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--color-tint);
  color: var(--color-accent);
}

.mini__title {
  padding: 12px 14px 14px;
  font-weight: 600;
  font-size: 15px;
}

.pp__github {
  align-self: center;
  min-height: 48px;
  padding: 0 22px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: var(--radius-pill);
  border: 1.5px solid var(--color-ink);
  color: var(--color-ink);
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
}

.pp__github:focus-visible {
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .dot {
    transition: none;
  }
}
</style>
