<script setup>
import { t } from '../../i18n/index.js'
import { onBeforeUnmount, ref } from 'vue'
import ExperienceTimeline from '../timeline/ExperienceTimeline.vue'
import ExperienceCards from '../experience/ExperienceCards.vue'

// Phone (≤ 700px): foldable cards instead of the timeline — docs/PHONE_PART2_EXPERIENCE.md
const phoneQuery = window.matchMedia('(max-width: 700px)')
const phone = ref(phoneQuery.matches)
const onChange = (event) => (phone.value = event.matches)
phoneQuery.addEventListener('change', onChange)
onBeforeUnmount(() => phoneQuery.removeEventListener('change', onChange))
</script>

<template>
  <!-- position: relative anchors the timeline's edge-scroll zones (full section height) -->
  <section id="experience" class="experience" aria-labelledby="experience-title">
    <div class="container experience__header">
      <p class="section-label experience__label">{{ t('experience.label') }}</p>
      <h2 id="experience-title" class="experience__title">{{ t('experience.title') }}</h2>
    </div>
    <ExperienceCards v-if="phone" />
    <ExperienceTimeline v-else />
  </section>
</template>

<style scoped>
.experience {
  position: relative;
  padding: var(--section-pad) 0 0;
}

.experience__header {
  margin-bottom: 20px;
}

.experience__label {
  margin-bottom: 12px;
}

.experience__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-h2);
  line-height: 1.05;
  letter-spacing: -0.02em;
}

/* ---- Phone (≤ 700px) — docs/PHONE_PART2_EXPERIENCE.md §1 ---- */
@media (max-width: 700px) {
  .experience {
    padding: 48px 20px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .experience__header {
    margin: 0;
    padding: 0;
  }

  .experience__label {
    margin-bottom: 18px;
    font-size: var(--fs-label-sm);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .experience__title {
    font-size: 38px;
    line-height: 1;
  }
}
</style>
