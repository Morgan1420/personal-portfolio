<script setup>
// Previous / next buttons at the end of a pop-up body (projects, experiences).
// aria-label falls through to the <nav>.
defineProps({
  previous: { type: Object, default: null }, // { label, title } or null
  next: { type: Object, default: null },
})
const emit = defineEmits(['previous', 'next'])
</script>

<template>
  <nav v-if="previous || next" class="pager">
    <div class="pager__side">
      <button v-if="previous" type="button" class="pager__button" @click="emit('previous')">
        <span class="pager__label">{{ previous.label }}</span>
        <span class="pager__title">{{ previous.title }}</span>
      </button>
    </div>
    <div class="pager__side">
      <button v-if="next" type="button" class="pager__button pager__button--next" @click="emit('next')">
        <span class="pager__label">{{ next.label }}</span>
        <span class="pager__title">{{ next.title }}</span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
.pager {
  padding-top: 24px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  border-top: 1px solid var(--color-line);
}

.pager__side {
  min-width: 0;
}

.pager__button {
  width: 100%;
  height: 100%;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  color: var(--color-ink);
  text-align: left;
  cursor: pointer;
  transition:
    border-color var(--dur) ease,
    translate var(--dur) ease,
    box-shadow var(--dur) ease;
}

.pager__button--next {
  align-items: flex-end;
  text-align: right;
}

.pager__button:hover,
.pager__button:focus-visible {
  border-color: var(--color-accent);
  translate: 0 -2px;
  box-shadow: var(--shadow-nav-hover);
}

.pager__label {
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  color: var(--color-muted);
}

.pager__title {
  font-weight: 600;
  font-size: 16px;
}
</style>
