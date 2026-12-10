<script setup>
// First three skills of a project, as green chips. Spans only: these live inside card buttons.
import { computed } from 'vue'

const props = defineProps({
  skills: { type: Array, default: () => [] },
})

const shown = computed(() => props.skills.filter(Boolean).slice(0, 3))
</script>

<template>
  <span v-if="shown.length" class="chips">
    <span v-for="(skill, i) in shown" :key="i" class="chip">{{ skill }}</span>
  </span>
</template>

<style scoped>
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip {
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background: var(--color-tint);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
}
</style>
