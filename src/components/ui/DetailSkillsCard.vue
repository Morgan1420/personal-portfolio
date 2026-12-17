<script setup>
// "Skills gained" card shared by the education and experience sidebars: grouped, each skill once —
// docs/EDUCATION_POPUP.md §3.8, docs/EXPERIENCE_POPUP.md §3.
// Chips are the Skills-section entries, so they open the same pop-over (uses, notes).
import { t } from '../../i18n/index.js'
import { useEventPopover } from '../../composables/useEventPopover.js'

defineProps({
  groups: { type: Array, required: true }, // [{ label, skills }] — skills are Skills-section entries
  emptyText: { type: String, default: '' }, // placeholder when there are no groups; '' = render nothing
})

const { open, chipHandlers } = useEventPopover()
</script>

<template>
  <div v-if="groups.length || emptyText" class="side__card">
      <h3 class="side__title">{{ t('detail.skillsGained') }}</h3>
      <div v-for="group in groups" :key="group.label" class="group">
        <span class="group__label">{{ group.label }}</span>
        <div class="group__chips">
          <button
            v-for="skill in group.skills"
            :key="skill.id"
            type="button"
            class="skill"
            :class="{ 'is-open': open?.item === skill }"
            :aria-describedby="open?.item === skill ? 'event-popover' : undefined"
            data-event-chip
            v-on="chipHandlers(skill)"
          >
            {{ skill.name }}
          </button>
        </div>
      </div>
    <p v-if="!groups.length" class="side__empty">{{ emptyText }}</p>
  </div>
</template>

<style scoped>
.side__card {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-card);
}

.side__title {
  font-family: var(--font-display);
  font-size: 20px;
}

.group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.group__label {
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.group__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.skill {
  min-height: 44px;
  margin: 0;
  padding: 5px 13px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-tint);
  background: var(--color-tint);
  color: var(--color-ink);
  font: inherit;
  font-size: var(--fs-label);
  font-weight: 500;
  white-space: nowrap;
  cursor: default;
  transition:
    border-color var(--dur) ease,
    background-color var(--dur) ease;
}

.skill:hover,
.skill:focus-visible,
.skill.is-open {
  border-color: var(--color-accent);
}

.side__empty {
  font-size: var(--fs-label);
  color: var(--color-muted);
}


@media (prefers-reduced-motion: reduce) {
  .skill {
    transition: none;
  }
}
</style>
