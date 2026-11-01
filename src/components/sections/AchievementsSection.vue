<script setup>
import { awards, contests, programs } from '../../composables/useAchievements.js'
import AwardCard from '../achievements/AwardCard.vue'
import EventPopover from '../achievements/EventPopover.vue'
import EventRow from '../achievements/EventRow.vue'
</script>

<template>
  <section id="achievements" class="achievements" aria-labelledby="achievements-title">
    <div class="container achievements__inner">
      <p class="section-label achievements__label">04 — Achievements</p>
      <div class="achievements__header">
        <h2 id="achievements-title" class="achievements__title">Awards &amp; hackathons</h2>
        <p class="achievements__note">Not every lesson is on the map.</p>
      </div>

      <div v-if="awards.length" class="achievements__awards">
        <AwardCard v-for="award in awards" :key="award.id" :award="award" />
      </div>

      <div v-if="contests.length || programs.length" class="achievements__rows">
        <EventRow v-if="contests.length" class="achievements__row" label="Also competed in" :items="contests" />
        <EventRow v-if="programs.length" class="achievements__row" label="Took part in" :items="programs" />
      </div>
    </div>
    <EventPopover />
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
</style>
