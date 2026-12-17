<script setup>
// "Year by year": one card per academic year, newest in view — docs/EDUCATION_POPUP.md §3.4.
import { t } from '../../i18n/index.js'
import { nextTick, onMounted, ref } from 'vue'

defineProps({
  years: { type: Array, required: true }, // academicYears() from useEducation
})
const emit = defineEmits(['open-project'])

const scroller = ref(null)
const openIndex = ref(null)

const toggle = (index) => (openIndex.value = openIndex.value === index ? null : index)

// Order stays oldest → newest, but the latest year is the one in view
onMounted(async () => {
  await nextTick()
  requestAnimationFrame(() => {
    if (scroller.value) scroller.value.scrollLeft = scroller.value.scrollWidth
  })
})
</script>

<template>
  <section class="block">
    <h3 class="heading">{{ t('education.yearByYear') }}</h3>
    <ol ref="scroller" class="years" tabindex="0" :aria-label="t('education.yearsRegion')" data-year-scroller>
      <li v-for="year in years" :key="year.index" class="year" :class="{ 'is-open': openIndex === year.index }">
        <button
          type="button"
          class="year__button"
          :aria-expanded="openIndex === year.index ? 'true' : 'false'"
          :aria-controls="`year-${year.index}-list`"
          @click="toggle(year.index)"
        >
          <span class="year__top">
            <span class="year__title">{{ year.title }}</span>
            <span class="year__label">{{ year.label }}</span>
          </span>
          <span v-if="year.line" class="year__line">{{ year.line }}</span>
          <span v-if="year.subjects.length" class="year__subjects">
            <span v-for="subject in year.subjects" :key="subject" class="year__subject">{{ subject }}</span>
          </span>
          <span class="year__peek">
            <span class="year__peek-label">{{ t('education.alsoThatYear') }}</span>
            <span class="year__arrow" aria-hidden="true">↓</span>
          </span>
        </button>

        <div v-if="openIndex === year.index" :id="`year-${year.index}-list`" class="year__list">
          <template v-for="(item, i) in year.items" :key="i">
            <button
              v-if="item.projectId"
              type="button"
              class="also also--link"
              @click="emit('open-project', item.projectId, $event)"
            >
              <span class="also__dot also__dot--project" aria-hidden="true"></span>
              <span class="also__label">{{ item.label }}</span>
              <span class="also__sub">{{ item.sub }} →</span>
            </button>
            <span v-else class="also">
              <span
                class="also__dot"
                :class="item.kind === 'work' ? 'also__dot--work' : item.won ? 'also__dot--won' : 'also__dot--contest'"
                aria-hidden="true"
              ></span>
              <span class="also__label">{{ item.label }}</span>
              <span class="also__sub">{{ item.sub }}</span>
            </span>
          </template>
          <p v-if="!year.items.length" class="also__none">{{ t('education.justTheDegree') }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.block {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.heading {
  font-family: var(--font-mono);
  font-weight: 400;
  font-size: var(--fs-label-sm);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.years {
  margin: 0;
  padding: 6px 40px 6px 2px;
  list-style: none;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-padding-right: 40px; /* snapping keeps the newest card clear of the fade */
  scrollbar-width: thin;
  -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 40px), transparent);
  mask-image: linear-gradient(to right, #000 calc(100% - 40px), transparent);
}

.years:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 4px;
}

/* ---- Card ----
   The outer height never changes on hover: at rest the button keeps 18px of bottom padding
   and the card 37px of margin (+ the peek's 1px top line = 56); on hover the padding goes,
   the peek takes 38px and the margin drops to 18 (= 56). */
.year {
  flex: 0 0 300px;
  margin-bottom: 37px;
  scroll-snap-align: end;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-tile);
  overflow: hidden;
  transition:
    border-color var(--dur) ease,
    translate var(--dur) ease,
    box-shadow var(--dur) ease,
    margin-bottom 0.25s ease;
}

.year:hover,
.year:focus-within {
  border-color: var(--color-accent);
  translate: 0 -2px;
  box-shadow: var(--shadow-lift);
  margin-bottom: 18px;
}

.year.is-open {
  border-color: var(--color-accent);
  margin-bottom: 0;
}

.year__button {
  width: 100%;
  margin: 0;
  padding: 18px 18px 18px;
  border: 0;
  background: transparent;
  color: var(--color-ink);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: padding-bottom 0.25s ease;
}

.year__button:focus-visible {
  outline: none; /* the card shows focus (focus-within) */
}

.year:hover .year__button,
.year:focus-within .year__button,
.year.is-open .year__button {
  padding-bottom: 0;
}

.year__top {
  width: 100%;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.year__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 20px;
}

.year__label {
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  color: var(--color-muted);
}

.year__line {
  font-size: var(--fs-caption);
  line-height: 1.55;
  color: var(--color-ink-2);
}

.year__subjects {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.year__subject {
  padding: 3px 9px;
  border-radius: var(--radius-pill);
  background: var(--color-tint);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
}

/* Peek row: hidden at rest, grows to 38px on hover / focus / open */
.year__peek {
  width: 100%;
  height: 0;
  border-top: 1px solid transparent;
  opacity: 0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  transition:
    height 0.25s ease,
    opacity 0.2s ease,
    border-color 0.2s ease;
}

.year:hover .year__peek,
.year:focus-within .year__peek,
.year.is-open .year__peek {
  height: 38px;
  opacity: 1;
  border-top-color: var(--color-line);
}

.year__peek-label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.year__arrow {
  display: inline-block;
  color: var(--color-accent);
  font-weight: 700;
  transition: transform 0.25s ease;
}

.year.is-open .year__arrow {
  transform: rotate(180deg);
}

/* ---- "Also that year" list ---- */
.year__list {
  padding: 0 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.also {
  width: 100%;
  min-height: 34px;
  margin: 0;
  padding: 0 6px;
  display: flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: var(--radius-xxs);
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  font-size: var(--fs-label);
  text-align: left;
}

.also--link {
  min-height: 44px;
  cursor: pointer;
  transition: background-color var(--dur-fast) ease;
}

.also--link:hover,
.also--link:focus-visible {
  background: var(--color-tint);
}

.also__dot {
  flex: 0 0 auto;
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.also__dot--work {
  background: var(--color-accent);
}

.also__dot--project {
  background: var(--color-status);
}

.also__dot--won {
  background: var(--color-gold);
}

.also__dot--contest {
  background: var(--color-line-dashed);
}

.also__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}

.also__sub {
  flex: 0 0 auto;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--color-muted);
}

.also__none {
  padding: 6px;
  font-size: var(--fs-label);
  color: var(--color-muted);
}

@media (prefers-reduced-motion: reduce) {
  .year,
  .year__button,
  .year__peek,
  .year__arrow,
  .also--link {
    transition: none;
  }
}
</style>
