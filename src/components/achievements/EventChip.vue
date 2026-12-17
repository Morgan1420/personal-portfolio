<script setup>
import { t } from '../../i18n/index.js'
import { computed } from 'vue'
import { useEventPopover } from '../../composables/useEventPopover.js'
import IconTrophy from '../ui/icons/IconTrophy.vue'

const props = defineProps({
  item: { type: Object, required: true },
})

const { open, chipHandlers } = useEventPopover()

const handlers = chipHandlers(props.item)
const isOpen = computed(() => open.value?.item === props.item)
</script>

<template>
  <button
    type="button"
    class="chip"
    :class="{ 'chip--won': item.won, 'is-open': isOpen }"
    :aria-describedby="isOpen ? 'event-popover' : undefined"
    data-event-chip
    v-on="handlers"
  >
    <span v-if="item.won" class="chip__trophy" role="img" :aria-label="t('achievements.winner')"><IconTrophy :size="14" :stroke-width="2.2" /></span>
    {{ item.name }}
    <span v-if="item.years" class="chip__years">{{ item.years }}</span>
  </button>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  margin: 0;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-on-accent-border);
  background: transparent;
  color: var(--color-on-accent);
  font-size: var(--fs-small);
  white-space: nowrap;
  cursor: default;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.chip--won {
  border-color: var(--color-gold);
  background: var(--color-gold-tint);
}

.chip:hover,
.chip:focus-visible,
.chip.is-open {
  background: var(--color-on-accent);
  border-color: var(--color-on-accent);
  color: var(--color-ink);
  outline: none; /* the cream fill is the focus style; the strip would clip an outline */
}

.chip__trophy {
  color: var(--color-gold-soft);
}

.chip__years {
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  opacity: 0.85;
}

.chip--won .chip__years {
  color: var(--color-gold-soft);
}

/* The light gold would disappear on the cream fill */
.chip--won:hover .chip__trophy,
.chip--won:focus-visible .chip__trophy,
.chip--won.is-open .chip__trophy,
.chip--won:hover .chip__years,
.chip--won:focus-visible .chip__years,
.chip--won.is-open .chip__years {
  color: var(--color-gold-dark);
  opacity: 1;
}
</style>
