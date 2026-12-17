<script setup>
import { t } from '../../i18n/index.js'
import { awards, contests, programs } from '../../composables/useAchievements.js'
import AwardCard from '../achievements/AwardCard.vue'
import EventRow from '../achievements/EventRow.vue'
import PhoneAchievements from '../achievements/PhoneAchievements.vue'
import { isPhone } from '../../composables/usePhone.js'
</script>

<template>
  <section id="achievements" class="achievements" aria-labelledby="achievements-title">
    <div class="container achievements__inner">
      <p class="section-label achievements__label">{{ t('achievements.label') }}</p>
      <div class="achievements__header">
        <h2 id="achievements-title" class="achievements__title">{{ t('achievements.title') }}</h2>
        <p class="achievements__note">{{ t('achievements.note') }}</p>
      </div>

      <div v-if="awards.length && !isPhone" class="achievements__awards">
        <AwardCard v-for="award in awards" :key="award.id" :award="award" />
      </div>

      <div v-if="(contests.length || programs.length) && !isPhone" class="achievements__rows">
        <EventRow v-if="contests.length" class="achievements__row" :label="t('achievements.competed')" :items="contests" />
        <EventRow v-if="programs.length" class="achievements__row" :label="t('achievements.tookPart')" :items="programs" />
      </div>
    </div>

    <!-- Phone (≤ 700px): swipe rows; taps open the pop-over as a bottom sheet — docs/PHONE_PART3.md §2 -->
    <PhoneAchievements v-if="isPhone" />
  </section>
</template>

<style scoped>
.achievements {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.achievements__inner {
  padding-top: var(--section-pad);
  padding-bottom: var(--section-pad);
}

.achievements__label {
  margin-bottom: 12px;
  color: var(--color-on-accent);
  opacity: 0.85;
}

.achievements__header {
  margin-bottom: 40px;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.achievements__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-h2);
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.achievements__note {
  max-width: 360px;
  font-size: var(--fs-small);
  opacity: 0.85;
}

.achievements__awards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.achievements__rows {
  margin-top: 40px;
  border-top: 1px solid var(--color-on-accent-rule);
}

.achievements__row {
  padding: 20px 0 10px;
}

.achievements__row + .achievements__row {
  padding: 10px 0 20px;
}

/* ---- Phone (≤ 700px): dark section — docs/PHONE_PART3.md §2 ---- */
@media (max-width: 700px) {
  .achievements {
    padding: 48px 0;
    background: var(--color-ink);
  }

  .achievements__inner {
    padding: 0 20px;
    margin-bottom: 18px;
  }

  .achievements__label {
    margin-bottom: 14px;
    font-size: var(--fs-label-sm);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-accent-on-photo);
    opacity: 1;
  }

  .achievements__header {
    margin-bottom: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  .achievements__title {
    font-size: 38px;
    line-height: 1;
  }

  .achievements__note {
    font-size: 15px;
    opacity: 0.75;
  }
}
</style>
