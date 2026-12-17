<script setup>
import { computed, ref } from 'vue'
import { useEventPopover } from '../../composables/useEventPopover.js'

const props = defineProps({
  skill: { type: Object, required: true },
})

const { open, chipHandlers } = useEventPopover()

const handlers = chipHandlers(props.skill)
const button = ref(null)
// By element: the same skill is on screen several times, once per copy of the row
const isOpen = computed(() => !!button.value && open.value?.chip === button.value)
</script>

<template>
  <button
    ref="button"
    type="button"
    class="chip"
    :class="{ 'chip--featured': skill.featured, 'is-open': isOpen }"
    :aria-describedby="isOpen ? 'event-popover' : undefined"
    data-event-chip
    v-on="handlers"
  >
    {{ skill.name }}
  </button>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  margin: 0;
  padding: 10px 18px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  color: var(--color-ink);
  font-size: 16px;
  font-weight: 500;
  white-space: nowrap;
  cursor: default;
  transition:
    translate 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.chip--featured {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-on-accent);
}

.chip:hover,
.chip:focus-visible,
.chip.is-open {
  translate: 0 -2px;
  box-shadow: var(--shadow-chip-hover);
  border-color: var(--color-accent);
}

.chip:focus-visible {
  outline-offset: 2px; /* stays inside the row, which clips */
}

/* Phone rows — docs/PHONE_PART3.md §3 */
.chip--small {
  padding: 9px 14px;
  font-size: 14px;
}
</style>
