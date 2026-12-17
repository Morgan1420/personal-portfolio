<script setup>
import { t } from '../../i18n/index.js'
import { skillRows } from '../../composables/useSkills.js'
import SkillMarqueeRow from '../skills/SkillMarqueeRow.vue'

const SPEEDS = [0.42, 0.5, 0.36, 0.46, 0.4] // px per frame
</script>

<template>
  <section id="skills" class="skills" aria-labelledby="skills-title">
    <div class="container">
      <p class="section-label skills__label">{{ t('skills.label') }}</p>
      <h2 id="skills-title" class="skills__title">{{ t('skills.title') }}</h2>
    </div>

    <div class="skills__rows" role="region" :aria-label="t('skills.region')">
      <!-- Rows 1, 3 and 5 move left → right; rows 2 and 4 right → left -->
      <SkillMarqueeRow
        v-for="(skills, i) in skillRows"
        :key="i"
        class="skills__row"
        :skills="skills"
        :speed="SPEEDS[i]"
        :reverse="i % 2 === 0"
      />
    </div>
  </section>
</template>

<style scoped>
.skills {
  padding: var(--section-pad) 0;
}

.skills__label {
  margin-bottom: 12px;
}

.skills__title {
  margin-bottom: 40px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-h2);
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.skills__rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: -22px; /* the last row's shadow room */
}

/* Each row has extra room for its shadow (see SkillMarqueeRow): visible gap between chips stays 20px */
.skills__row + .skills__row {
  margin-top: -24px;
}
</style>
