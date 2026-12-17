<script setup>
// Phone (≤ 700px) Achievements — docs/PHONE_PART3.md §2: award cards in a snapping swipe row, then
// "Also competed in" / "Took part in" each on one swipeable line. Every tap opens the shared
// pop-over, which is a bottom sheet on phone (EventPopover.vue).
import { t } from '../../i18n/index.js'
import { awards, contests, programs } from '../../composables/useAchievements.js'
import { useEventPopover } from '../../composables/useEventPopover.js'

const { open, chipHandlers } = useEventPopover()

// An award in the pop-over's shape (the same fields as a contest)
const awardItems = awards.map((award) => ({
  item: {
    id: award.id,
    name: award.event,
    won: true,
    result: award.result,
    type: t('achievements.award'),
    years: award.date ? String(award.date).slice(0, 4) : '',
    meta: award.location ?? '',
    description: award.description,
    editions: [],
    image: award.image,
    imageAlt: award.imageAlt,
    focus: award.focus,
    url: award.url,
  },
  award,
}))

const rows = [
  { label: t('achievements.competed'), items: contests },
  { label: t('achievements.tookPart'), items: programs },
].filter((row) => row.items.length)

// Handlers are made once per item, not on every render
const handlers = new Map([...awardItems.map((a) => a.item), ...contests, ...programs].map((item) => [item, chipHandlers(item)]))
const isOpen = (item) => open.value?.item === item
</script>

<template>
  <div class="pa">
    <!-- tabindex -1 on the rows: their buttons are the Tab stops -->
    <div v-if="awardItems.length" class="pa__awards swipe" tabindex="-1" data-event-strip>
      <button
        v-for="{ item, award } in awardItems"
        :key="item.id"
        type="button"
        class="award"
        :class="{ 'is-open': isOpen(item) }"
        :aria-label="award.ariaLabel"
        :aria-describedby="isOpen(item) ? 'event-popover' : undefined"
        data-event-chip
        v-on="handlers.get(item)"
      >
        <span v-if="award.kicker" class="award__kicker" aria-hidden="true">★ {{ award.kicker }}</span>
        <span class="award__event" aria-hidden="true">{{ award.event }}</span>
        <span v-if="award.description" class="award__description" aria-hidden="true">{{ award.description }}</span>
      </button>
    </div>

    <div v-for="row in rows" :key="row.label" class="pa__group">
      <p class="pa__label">{{ row.label }}</p>
      <ul class="pa__chips swipe" :aria-label="t('achievements.scrollable', { label: row.label })" tabindex="-1" data-event-strip>
        <li v-for="item in row.items" :key="item.id">
          <button
            type="button"
            class="chip"
            :class="{ 'chip--won': item.won, 'is-open': isOpen(item) }"
            :aria-describedby="isOpen(item) ? 'event-popover' : undefined"
            data-event-chip
            v-on="handlers.get(item)"
          >
            <span v-if="item.won" class="chip__star" role="img" :aria-label="t('achievements.winner')">★</span>
            {{ item.name }}
            <span v-if="item.years" class="chip__years">{{ item.years }}</span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.pa {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

button {
  margin: 0;
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

button:focus-visible {
  outline: 2px solid var(--color-on-accent);
  outline-offset: -2px;
}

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

/* ---- Award cards ---- */
.pa__awards {
  gap: 12px;
  padding: 0 20px;
  scroll-padding: 0 20px;
  scroll-snap-type: x mandatory;
}

.award {
  flex: 0 0 290px;
  scroll-snap-align: start;
  padding: 20px;
  border-radius: 20px;
  border: 1px solid var(--color-gold);
  background: var(--color-gold-glow);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.award.is-open {
  background: var(--color-gold-tint);
}

.award__kicker {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-gold-on-dark);
}

.award__event {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 26px;
  line-height: 1.1;
}

.award__description {
  font-size: 14px;
  line-height: 1.5;
  opacity: 0.8;
}

/* ---- Chip lines: one line each, swiped by hand, no wrapping ---- */
.pa__group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pa__group:first-of-type {
  padding-top: 4px;
}

.pa__label {
  padding: 0 20px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.6;
}

.pa__chips {
  margin: 0;
  padding: 0 20px;
  list-style: none;
  gap: 8px;
}

.pa__chips li {
  flex: 0 0 auto;
}

.chip {
  min-height: 44px;
  padding: 0 14px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-on-accent-rule);
  background: transparent;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  white-space: nowrap;
}

.chip--won {
  border-color: var(--color-gold);
  background: var(--color-gold-glow);
}

.chip.is-open {
  background: var(--color-on-accent);
  border-color: var(--color-on-accent);
  color: var(--color-ink);
}

.chip__star,
.chip--won .chip__years {
  color: var(--color-gold-on-dark);
}

.chip.is-open .chip__star,
.chip.is-open .chip__years {
  color: var(--color-gold-dark);
}

.chip__years {
  font-family: var(--font-mono);
  font-size: 11px;
  opacity: 0.85;
}
</style>
