<script setup>
// "Sidequests": awards, contests and programmes during the degree — docs/EDUCATION_POPUP.md §3.7.
// Same items and pop-over as the Achievements section.
import { t } from '../../i18n/index.js'
import { useEventPopover } from '../../composables/useEventPopover.js'
import IconTrophy from '../ui/icons/IconTrophy.vue'

defineProps({
  items: { type: Array, required: true }, // sidequestsOf()
})

const { open, chipHandlers } = useEventPopover()
</script>

<template>
  <section class="block">
    <h3 class="heading">{{ t('education.sidequests') }}</h3>
    <ul class="list">
      <li v-for="item in items" :key="item.id">
        <button
          type="button"
          class="chip"
          :class="{ 'chip--won': item.won, 'is-open': open?.item === item }"
          :aria-describedby="open?.item === item ? 'event-popover' : undefined"
          data-event-chip
          v-on="chipHandlers(item)"
        >
          <span v-if="item.won" class="chip__trophy" role="img" :aria-label="t('achievements.winner')">
            <IconTrophy :size="13" :stroke-width="2.2" />
          </span>
          {{ item.name }}
          <span v-if="item.years" class="chip__years">{{ item.years }}</span>
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.block {
  display: flex;
  flex-direction: column;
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

.list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  min-height: 44px;
  margin: 0;
  padding: 6px 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  font-size: var(--fs-caption);
  white-space: nowrap;
  cursor: default;
  transition:
    border-color var(--dur) ease,
    background-color var(--dur) ease;
}

.chip--won {
  border-color: var(--color-gold);
  background: var(--color-gold-wash);
}

.chip--won .chip__years {
  color: var(--color-gold-dark);
}

.chip:hover,
.chip:focus-visible,
.chip.is-open {
  border-color: var(--color-accent);
}

.chip__trophy {
  display: inline-flex;
  color: var(--color-gold-dark);
}

.chip__years {
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  color: var(--color-muted);
}

@media (prefers-reduced-motion: reduce) {
  .chip {
    transition: none;
  }
}
</style>
