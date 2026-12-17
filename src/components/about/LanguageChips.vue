<script setup>
// About → "Languages": CA ES EN · DE LT, each with a CSS hover/focus pop-over — docs/LANGUAGES.md §3.
// A chip is also a button that switches the site to that language (touch: first tap shows the pop-over).
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { t } from '../../i18n/index.js'
import { aboutLanguages, cefrFill, cefrLevels, cefrNote, isStrong, levelLabel, useLanguage } from '../../composables/useLanguage.js'

const { current, setLanguage } = useLanguage()

const POP_WIDTH = 224
const EDGE = 12 // the pop-over stays this far inside the viewport

const groups = computed(() => [
  aboutLanguages.filter((lang) => isStrong(lang.level)),
  aboutLanguages.filter((lang) => !isStrong(lang.level)),
])

const levelText = (lang) => (lang.level === 'Native' ? t('language.native') : lang.level)
const ariaLabel = (lang) => t('language.chip', { name: lang.en, level: levelText(lang) })

// Touch: the first tap only shows the pop-over (focus); tapping the shown chip switches
let touchPress = false
let wasFocused = false
function onPointerdown(event) {
  touchPress = event.pointerType === 'touch'
  wasFocused = document.activeElement === event.currentTarget
}

function choose(lang, event) {
  const chip = event.currentTarget
  const firstTap = touchPress && !wasFocused
  touchPress = false
  if (firstTap) {
    chip.focus()
    return
  }
  if (lang.id !== current.value) setLanguage(lang.id, { returnFocus: chip })
}

// Centred on the chip unless that would cross a screen edge: then shift it (and the arrow back).
// Done for every chip on load and resize too, so a hidden pop-over never sticks out of the page.
function placeChip(chip) {
  const rect = chip.getBoundingClientRect()
  const centre = rect.left + rect.width / 2
  const viewport = document.documentElement.clientWidth
  const min = EDGE + POP_WIDTH / 2
  const max = viewport - EDGE - POP_WIDTH / 2
  const shift = Math.round(Math.min(Math.max(centre, min), max) - centre)
  chip.style.setProperty('--pop-shift', `${shift}px`)
}

const place = (event) => placeChip(event.currentTarget)

const root = ref(null)
const placeAll = () => root.value?.querySelectorAll('.chip').forEach(placeChip)
let resizeObserver
onMounted(() => {
  resizeObserver = new ResizeObserver(placeAll)
  resizeObserver.observe(document.documentElement)
  placeAll()
})
onBeforeUnmount(() => resizeObserver?.disconnect())
</script>

<template>
  <div ref="root" class="langs">
    <template v-for="(group, g) in groups" :key="g">
      <span v-if="g > 0 && group.length" class="langs__sep" aria-hidden="true">·</span>
      <button
        v-for="lang in group"
        :key="lang.id"
        type="button"
        class="chip"
        :class="{ 'is-strong': g === 0, 'is-current': lang.id === current }"
        :aria-label="ariaLabel(lang)"
        :aria-pressed="lang.id === current"
        :lang="lang.id"
        @pointerenter="place"
        @focus="place"
        @pointerdown="onPointerdown"
        @click="choose(lang, $event)"
      >
        <span class="chip__code">{{ lang.id.toUpperCase() }}</span>
        <span class="chip__level" aria-hidden="true">{{ levelLabel(lang.level) }}</span>
        <span class="pop" aria-hidden="true">
          <span class="pop__head">
            <span class="pop__names">
              <strong class="pop__name">{{ lang.en }}</strong>
              <span class="pop__native">{{ lang.name }}</span>
            </span>
            <span class="pop__level" :class="{ 'pop__level--native': lang.level === 'Native' }">{{ levelLabel(lang.level) }}</span>
          </span>
          <span class="pop__bar">
            <span v-for="(step, i) in cefrLevels" :key="step" class="pop__step" :class="{ 'is-filled': i < cefrFill(lang.level) }">
              <span class="pop__segment"></span>
              <span class="pop__label">{{ step }}</span>
            </span>
          </span>
          <span v-if="cefrNote(lang.level)" class="pop__note">{{ cefrNote(lang.level) }}</span>
        </span>
      </button>
    </template>
  </div>
</template>

<style scoped>
.langs {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 6px;
  font-family: var(--font-mono);
  font-size: var(--fs-small);
}

.langs__sep {
  padding: 0 4px;
  font-weight: 700;
  color: var(--color-line-dashed);
}

.chip {
  --pop-shift: 0px;
  position: relative;
  display: inline-flex;
  margin: 0;
  border: 0;
  background: none;
  font: inherit;
  padding: 3px 7px;
  border-radius: var(--radius-xxs);
  font-weight: 400;
  color: var(--color-muted);
  cursor: pointer;
  outline: none;
  transition:
    background-color var(--dur-fast) ease,
    color var(--dur-fast) ease;
}

/* 44px-tall touch target around the small chip */
.chip::before {
  content: '';
  position: absolute;
  left: -3px;
  right: -3px;
  top: 50%;
  height: 44px;
  transform: translateY(-50%);
}

.chip.is-strong {
  font-weight: 700;
  color: var(--color-ink);
}

.chip:hover,
.chip:focus {
  background: var(--color-tint);
}

.chip:focus-visible {
  box-shadow: 0 0 0 2px var(--color-accent);
}

/* ---- Pop-over: pure CSS on hover / focus (focus also covers a tap) ---- */
.pop {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 12px);
  z-index: 30;
  width: 224px;
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-radius: var(--radius-xs);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  box-shadow: var(--shadow-lang-pop);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-weight: 400;
  text-align: left;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transform: translate(calc(-50% + var(--pop-shift)), 6px) scale(0.96);
  transform-origin: calc(50% - var(--pop-shift)) 100%;
  transition:
    opacity 0.18s ease,
    transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1),
    visibility 0s linear 0.22s;
}

/* Arrow: follows the chip when the card is shifted */
.pop::after {
  content: '';
  position: absolute;
  top: 100%;
  left: calc(50% - var(--pop-shift));
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  background: var(--color-surface);
  border-right: 1px solid var(--color-line);
  border-bottom: 1px solid var(--color-line);
  transform: rotate(45deg);
}

.chip:hover .pop,
.chip:focus .pop {
  opacity: 1;
  visibility: visible;
  transform: translate(calc(-50% + var(--pop-shift)), 0) scale(1);
  transition:
    opacity 0.18s ease,
    transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1),
    visibility 0s;
}

.pop__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.pop__names {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.pop__name {
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
  line-height: 1.15;
}

.pop__native {
  font-size: var(--fs-label);
  color: var(--color-muted);
}

.pop__level {
  flex: 0 0 auto;
  padding: 3px 9px;
  border-radius: var(--radius-pill);
  background: var(--color-tint);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  font-weight: 700;
}

.pop__level--native {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.pop__bar {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
}

.pop__step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.pop__segment {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: var(--color-line);
}

.pop__label {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--color-line-dashed);
}

.pop__step.is-filled .pop__segment {
  background: var(--color-accent);
}

.pop__step.is-filled .pop__label {
  color: var(--color-accent);
}

.pop__note {
  font-size: var(--fs-label);
  color: var(--color-ink-2);
}

@media (prefers-reduced-motion: reduce) {
  .chip,
  .pop,
  .chip:hover .pop,
  .chip:focus .pop {
    transition: none;
  }
}

/* Level under the code: phone tiles only */
.chip__level {
  display: none;
}

/* ---- Phone (≤ 700px): one row of equal tiles, code over level — docs/PHONE_PART1.md §4 ---- */
@media (max-width: 700px) {
  .langs {
    flex-wrap: nowrap;
    align-items: stretch;
    gap: 6px;
  }

  .langs__sep {
    align-self: center;
    padding: 0 2px;
  }

  .chip {
    flex: 1 1 0;
    min-width: 0;
    min-height: 56px;
    padding: 6px 0;
    border: 1px solid transparent;
    border-radius: 12px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    font-size: 15px;
  }

  .chip.is-strong {
    border-color: var(--color-line);
    background: var(--color-surface);
  }

  .chip:hover,
  .chip:focus {
    background: var(--color-tint);
  }

  .chip__level {
    display: block;
    font-size: 10px;
    font-weight: 400;
  }

  .chip.is-strong .chip__level {
    color: var(--color-accent);
  }

  /* The tile itself is taller than 44px: no extra hit area needed */
  .chip::before {
    content: none;
  }
}
</style>
