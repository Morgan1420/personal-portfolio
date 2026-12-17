<script setup>
// Carousel item — PROJECTS_SECTION.md §4. Click, tabindex and aria-hidden fall through to the button.
import { t } from '../../i18n/index.js'
import { computed } from 'vue'
import { projectCover } from '../../composables/useProjects.js'
import ProjectSkillChips from './ProjectSkillChips.vue'

const props = defineProps({
  project: { type: Object, required: true },
  placeholder: { type: Number, default: 0 },
})

const cover = computed(() => projectCover(props.project))
</script>

<template>
  <button type="button" class="item" :aria-label="t('projects.open', { title: project.title })">
    <span class="item__image" :class="`item__image--${placeholder % 3}`">
      <img
        v-if="cover"
        class="item__img"
        :src="cover.src"
        :style="{ objectPosition: cover.focus || 'center' }"
        alt=""
        loading="lazy"
      />
      <span v-else class="item__placeholder">
        <span>{{ t('projects.imagePlaceholderShort') }}</span>
        <span class="item__placeholder-title">{{ project.title }}</span>
      </span>
    </span>
    <span class="item__info">
      <span class="item__info-inner">
        <span class="item__title">{{ project.title }}</span>
        <ProjectSkillChips :skills="project.skills" />
        <span class="item__view">{{ t('projects.view') }} <span aria-hidden="true">→</span></span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.item {
  flex: 0 0 auto;
  height: 168px;
  padding: 0;
  display: flex;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-tile);
  background: var(--color-surface);
  color: var(--color-ink);
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.item:hover,
.item:focus-visible {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-item-hover);
}

.item__image {
  position: relative;
  flex: 0 0 auto;
  width: 224px;
  height: 100%;
  background: var(--color-tint);
  color: var(--color-muted);
}

.item__image--1 {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.item__image--2 {
  background: var(--color-tint-2);
  color: var(--color-ink-2);
}

.item__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item__placeholder {
  position: absolute;
  inset: 0;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  text-align: center;
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
}

.item__placeholder-title {
  opacity: 0.85;
}

/* Grows to the right, pushing the following items */
.item__info {
  flex: 0 0 auto;
  width: 0;
  height: 100%;
  overflow: hidden;
  opacity: 0;
  transition:
    width 0.38s var(--ease-out),
    opacity 0.18s ease;
}

.item:hover .item__info,
.item:focus-visible .item__info {
  width: 300px;
  opacity: 1;
  transition:
    width 0.38s var(--ease-out),
    opacity 0.25s ease 0.14s;
}

/* Fixed width, so the text doesn't reflow while the panel animates */
.item__info-inner {
  width: 300px;
  height: 100%;
  padding: 0 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
}

.item__title {
  display: block;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  line-height: 1.15;
}

.item__view {
  display: inline-flex;
  gap: 6px;
  font-weight: 600;
  font-size: var(--fs-caption);
  color: var(--color-accent);
}

@media (hover: none) {
  .item__info {
    width: 300px;
    opacity: 1;
  }
}
</style>
