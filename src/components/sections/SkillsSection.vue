<script setup>
import { t } from '../../i18n/index.js'
import { phoneSkillRows, skillRows } from '../../composables/useSkills.js'
import { isPhone } from '../../composables/usePhone.js'
import SkillMarqueeRow from '../skills/SkillMarqueeRow.vue'
import PhoneSkillRow from '../skills/PhoneSkillRow.vue'

const SPEEDS = [0.42, 0.5, 0.36, 0.46, 0.4] // px per frame
const PHONE_DURATIONS = [34, 40, 46] // seconds per loop, cycling: neighbouring rows never move in lockstep
</script>

<template>
  <section id="skills" class="skills" aria-labelledby="skills-title">
    <div class="container">
      <p class="section-label skills__label">{{ t('skills.label') }}</p>
      <h2 id="skills-title" class="skills__title">{{ t('skills.title') }}</h2>
    </div>

    <!-- Phone (≤ 700px): 10 rows, alternating, tap → bottom sheet — docs/PHONE_PART3.md §3 -->
    <template v-if="isPhone">
      <div class="skills__phone-rows" role="region" :aria-label="t('skills.region')">
        <PhoneSkillRow
          v-for="(skills, i) in phoneSkillRows"
          :key="i"
          :skills="skills"
          :duration="PHONE_DURATIONS[i % PHONE_DURATIONS.length]"
          :reverse="i % 2 === 1"
        />
      </div>
      <p class="skills__hint">{{ t('skills.tapHint') }}</p>
    </template>

    <div v-else class="skills__rows" role="region" :aria-label="t('skills.region')">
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

/* ---- Phone (≤ 700px) — docs/PHONE_PART3.md §3 ---- */
@media (max-width: 700px) {
  .skills {
    padding: 48px 0;
  }

  .skills .container {
    padding: 0 20px;
  }

  .skills__label {
    margin-bottom: 14px;
    font-size: var(--fs-label-sm);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .skills__title {
    margin-bottom: 18px;
    font-size: 38px;
    line-height: 1;
  }

  /* 10px between rows; each row has 10px of room for the chip lift and focus ring */
  .skills__phone-rows {
    display: flex;
    flex-direction: column;
  }

  .skills__hint {
    margin-top: 12px;
    padding: 0 20px;
    font-size: 13px;
    color: var(--color-muted);
  }
}
</style>
