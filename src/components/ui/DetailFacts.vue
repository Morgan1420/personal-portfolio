<script setup>
// Facts strip of the pop-up header (project and education): equal columns, 1px lines.
defineProps({
  facts: { type: Array, required: true }, // [{ label, value }]
})
</script>

<template>
  <dl v-if="facts.length" class="facts" :style="{ '--fact-columns': facts.length }" data-stagger>
    <div v-for="fact in facts" :key="fact.label" class="fact">
      <dt class="fact__label">{{ fact.label }}</dt>
      <dd class="fact__value">{{ fact.value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
/* The 1px lines come from the gap over a line-coloured background */
.facts {
  margin: 4px 0 0;
  display: grid;
  grid-template-columns: repeat(var(--fact-columns), minmax(0, 1fr));
  gap: 1px;
  background: var(--color-line);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.fact {
  min-width: 0;
  padding: 12px 18px;
  background: var(--color-surface);
}

.fact__label {
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.fact__value {
  margin: 4px 0 0;
  font-weight: 600;
  font-size: var(--fs-small);
}

@media (max-width: 700px) {
  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* An odd last fact takes the whole row, so no grey hole is left in the grid */
  .fact:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .fact {
    padding: 10px 14px;
  }
}
</style>
