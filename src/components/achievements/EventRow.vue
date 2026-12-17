<script setup>
import { t } from '../../i18n/index.js'
import EventChip from './EventChip.vue'

defineProps({
  label: { type: String, required: true },
  items: { type: Array, required: true },
})
</script>

<template>
  <div class="row">
    <p class="row__label">{{ label }}</p>
    <!-- The fade masks everything inside the strip, focus ring included: the frame draws the ring -->
    <div class="row__frame">
      <div class="row__strip" role="region" :aria-label="t('achievements.scrollable', { label })" tabindex="0" data-event-strip>
        <ul class="row__list">
          <li v-for="item in items" :key="item.id"><EventChip :item="item" /></li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  align-items: center;
  gap: 12px 32px;
}

.row__label {
  flex: 0 0 168px;
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.85;
}

.row__frame {
  flex: 1 1 0;
  min-width: 0;
  outline-offset: 4px;
}

.row__frame:has(> .row__strip:focus-visible) {
  outline: 2px solid var(--color-on-accent);
}

.row__strip {
  overflow-x: auto;
  overflow-y: hidden;
  outline: none;
  scrollbar-width: none;
  scroll-padding-right: 48px; /* a focused chip stops clear of the fade */
  -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 48px), transparent);
  mask-image: linear-gradient(to right, #000 calc(100% - 48px), transparent);
}

.row__strip::-webkit-scrollbar {
  display: none;
}

.row__list {
  margin: 0;
  padding: 2px 48px 2px 0;
  list-style: none;
  display: flex;
  gap: 10px;
  width: max-content;
}

@media (max-width: 640px) {
  .row {
    flex-direction: column;
    align-items: stretch;
  }

  .row__label {
    flex: none;
  }

  .row__frame {
    flex: none;
  }
}
</style>
