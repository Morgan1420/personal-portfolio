<script setup>
import { message, t } from '../../i18n/index.js'
import { useDetailModal } from '../../composables/useDetailModal.js'
import { education } from '../../composables/useEducation.js'
import IconAntenna from '../ui/icons/IconAntenna.vue'
import IconMonitor from '../ui/icons/IconMonitor.vue'
import IconPen from '../ui/icons/IconPen.vue'
import LanguageChips from '../about/LanguageChips.vue'

const degreeIcons = {
  telecom: IconAntenna,
  computer: IconMonitor,
}

const year = (date) => (date ? date.slice(0, 4) : t('dates.present'))
const paragraphs = message('about.paragraphs')

const { openEducation } = useDetailModal()

const degrees = education.map((entry) => ({
  id: entry.id,
  title: entry.fullName,
  meta: `${entry.institution} · ${year(entry.start)} – ${year(entry.end)}`,
  icon: degreeIcons[entry.id] ?? IconMonitor,
}))

</script>

<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <div class="container about__inner">
      <p class="section-label about__label">{{ t('about.label') }}</p>

      <div class="about__columns">
        <div class="about__text">
          <h2 id="about-title" class="about__title">
            {{ t('about.title') }} <span class="about__accent">{{ t('about.titleAccent') }}</span>
          </h2>
          <p v-for="(paragraph, i) in paragraphs" :key="i" class="about__paragraph">{{ paragraph }}</p>
        </div>

        <div class="about__cards">
          <div class="card card--education">
            <div class="card__header">
              <h3 class="card__label">{{ t('about.education') }}</h3>
              <span class="card__pill">{{ t('about.dualDegree') }}</span>
            </div>
            <ul class="degrees">
              <li v-for="degree in degrees" :key="degree.id" class="degree">
                <button type="button" class="degree__button" @click="openEducation(degree.id, { trigger: $event.currentTarget })">
                  <span class="degree__icon" aria-hidden="true">
                    <component :is="degree.icon" />
                  </span>
                  <span class="degree__body">
                    <span class="degree__title">{{ degree.title }}</span>
                    <span class="degree__meta">{{ degree.meta }}</span>
                  </span>
                  <span class="degree__arrow" aria-hidden="true">→</span>
                </button>
              </li>
            </ul>
          </div>

          <div class="card card--languages">
            <h3 class="card__label card__label--fixed">{{ t('about.languages') }}</h3>
            <LanguageChips />
            <p class="languages__note">
              <IconPen :size="14" class="languages__note-icon" />
              <span>{{ t('about.languagesNote') }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: var(--color-surface);
  border-top: 1px solid var(--color-line);
  border-bottom: 1px solid var(--color-line);
}

.about__inner {
  padding-top: 72px;
  padding-bottom: 72px;
}

/* Label on its own row so both columns' tops align */
.about__label {
  margin-bottom: 20px;
}

.about__columns {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 48px;
}

.about__text {
  flex: 1.5 1 480px;
  min-width: 0;
}

.about__title {
  margin-bottom: 22px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-h2-about);
  line-height: 1.08;
  letter-spacing: -0.02em;
}

.about__accent {
  color: var(--color-accent);
}

.about__paragraph {
  max-width: 600px;
  font-size: var(--fs-body);
  line-height: 1.6;
  color: var(--color-ink-2);
  margin-bottom: 12px;
}

.about__paragraph b{
    color: var(--color-accent);
};

.about__paragraph + .about__paragraph {
  margin-top: 14px;
}

.about__cards {
  flex: 1 1 360px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card {
  background: var(--color-bg);
}

.card__label {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  font-weight: 400;
  line-height: 1.6;
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.card--education {
  border-radius: var(--radius-md);
  padding: 22px 24px 8px;
}

.card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
}

.card__pill {
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-accent);
  color: var(--color-accent);
}

.degrees {
  margin: 0;
  padding: 0;
  list-style: none;
}

.degree {
  padding: 16px 0;
}
/* The whole row opens the education pop-up; only the arrow moves on hover / focus */
.degree__button {
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  border-radius: var(--radius-xxs);
}
.degree__arrow {
  flex: 0 0 auto;
  align-self: center;
  margin-left: auto;
  color: var(--color-accent);
  font-size: var(--fs-body);
  transition: translate var(--dur-fast) ease;
}
.degree__button:hover .degree__arrow,
.degree__button:focus-visible .degree__arrow {
  translate: 4px 0;
}
@media (prefers-reduced-motion: reduce) {
  .degree__arrow {
    transition: none;
  }
}

.degree + .degree {
  border-top: 1px solid var(--color-line);
}

.degree__icon {
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lane);
  background: var(--color-accent);
  color: var(--color-on-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.degree__body {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.degree__title {
  font-weight: 600;
  font-size: var(--fs-body);
  line-height: 1.35;
}

.degree__meta {
  margin-top: 3px;
  font-size: var(--fs-caption);
  color: var(--color-muted);
}

.card--languages {
  border-radius: var(--radius-sm);
  padding: 18px 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 16px;
}

.card__label--fixed {
  flex: 0 0 96px;
}




.languages__note {
  flex: 1 1 100%;
  padding-top: 12px;
  border-top: 1px solid var(--color-line);
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: var(--fs-label-sm);
  line-height: 1.5;
  color: var(--color-muted);
}

.languages__note-icon {
  flex: 0 0 auto;
  margin-top: 2px;
}
</style>
