<script setup>
// Pinned project card — PROJECTS_SECTION.md §3. The click handler falls through to the button.
import { t } from '../../i18n/index.js'
import { computed } from 'vue'
import { projectCover } from '../../composables/useProjects.js'
import IconPin from '../ui/icons/IconPin.vue'
import ProjectSkillChips from './ProjectSkillChips.vue'

const props = defineProps({
  project: { type: Object, required: true },
  placeholder: { type: Number, default: 0 }, // which placeholder colour, if there's no image
})

const cover = computed(() => projectCover(props.project))
const summary = computed(() => props.project.summary || props.project.tagline || '')
</script>

<template>
  <button type="button" class="card" :aria-label="t('projects.open', { title: project.title })">
    <span class="card__image" :class="`card__image--${placeholder % 3}`">
      <img
        v-if="cover"
        class="card__img"
        :src="cover.src"
        :style="{ objectPosition: cover.focus || 'center' }"
        alt=""
        loading="lazy"
      />
      <span v-else class="card__placeholder">{{ t('projects.imagePlaceholder') }}</span>
      <span class="card__badge" aria-hidden="true">
        <IconPin class="card__pin" />
      </span>
    </span>

    <!-- Invisible copy: reserves the resting height, so the card never changes size -->
    <span class="card__text card__text--ghost" aria-hidden="true">
      <ProjectSkillChips :skills="project.skills" />
      <span class="card__title">{{ project.title }}</span>
    </span>

    <!-- Anchored to the bottom: grows upward over the image -->
    <span class="card__text card__panel">
      <ProjectSkillChips :skills="project.skills" />
      <span class="card__title">{{ project.title }}</span>
      <span class="card__more">
        <span class="card__more-inner">
          <span v-if="summary" class="card__summary">{{ summary }}</span>
          <span class="card__view">{{ t('projects.view') }} <span aria-hidden="true">→</span></span>
        </span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.card {
  position: relative;
  width: 100%;
  min-width: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-card);
  background: var(--color-bg);
  color: var(--color-ink);
  text-align: left;
  cursor: pointer;
  transition:
    translate 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.card:hover,
.card:focus-visible {
  translate: 0 -4px;
  box-shadow: var(--shadow-card-hover);
  border-color: var(--color-accent);
}

.card__image {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--color-tint);
  color: var(--color-muted);
}

.card__image--1 {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.card__image--2 {
  background: var(--color-tint-2);
  color: var(--color-ink-2);
}

.card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-out);
}

.card:hover .card__img,
.card:focus-visible .card__img {
  transform: scale(1.04);
}

.card__placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: var(--fs-label);
}

.card__badge {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 1;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--color-bg);
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-pin-badge);
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    transform 0.35s var(--ease-spring);
}

.card:hover .card__badge,
.card:focus-visible .card__badge {
  background: var(--color-accent);
  color: var(--color-on-accent);
  transform: translateY(2px) scale(1.06);
}

.card__pin {
  transform: rotate(-35deg);
  transform-origin: 50% 60%;
  transition: transform 0.35s var(--ease-spring);
}

.card:hover .card__pin,
.card:focus-visible .card__pin {
  transform: rotate(0deg);
}

.card__text {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px 24px 24px;
}

.card__text--ghost {
  visibility: hidden;
}

.card__panel {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--color-bg);
  transition: box-shadow 0.3s ease;
}

.card:hover .card__panel,
.card:focus-visible .card__panel {
  box-shadow: var(--shadow-panel-up);
}

.card__title {
  display: block;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-card-title);
  line-height: 1.15;
}

/* Collapsed at rest; the negative margin cancels the panel's gap */
.card__more {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  margin-top: -12px;
  transition:
    grid-template-rows 0.35s var(--ease-out),
    opacity 0.25s ease,
    margin-top 0.35s var(--ease-out);
}

.card:hover .card__more,
.card:focus-visible .card__more {
  grid-template-rows: 1fr;
  opacity: 1;
  margin-top: 0;
  transition:
    grid-template-rows 0.35s var(--ease-out),
    opacity 0.3s ease 0.08s,
    margin-top 0.35s var(--ease-out);
}

.card__more-inner {
  display: block;
  min-height: 0;
  overflow: hidden;
}

.card__summary {
  display: block;
  margin-bottom: 14px;
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-ink-2);
}

.card__view {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  font-size: var(--fs-small);
  color: var(--color-accent);
}

@media (hover: none) {
  .card__more {
    grid-template-rows: 1fr;
    opacity: 1;
    margin-top: 0;
  }
}

/* No swing: only the badge's colour changes */
@media (prefers-reduced-motion: reduce) {
  .card:hover .card__badge,
  .card:focus-visible .card__badge {
    transform: none;
  }

  .card:hover .card__pin,
  .card:focus-visible .card__pin {
    transform: rotate(-35deg);
  }
}
</style>
