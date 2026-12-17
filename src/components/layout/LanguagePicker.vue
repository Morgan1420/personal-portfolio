<script setup>
import { t } from '../../i18n/index.js'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { languageById, languages, levelLabel, useLanguage } from '../../composables/useLanguage.js'
import IconChevron from '../ui/icons/IconChevron.vue'

// Languages and levels come from languages.json (docs/LANGUAGES.md §2).
// The choice is remembered, but copy stays English until translations exist.
const { current: selected, setLanguage } = useLanguage()

const MENU_WIDTH = 210
const EDGE = 12

const open = ref(false)
const root = ref(null)
const trigger = ref(null)
// Opens below-right of the button; when the button sits near the left edge (wrapped mobile nav), below-left
const alignLeft = ref(false)

function toggle() {
  if (!open.value) alignLeft.value = trigger.value.getBoundingClientRect().right - MENU_WIDTH < EDGE
  open.value = !open.value
}

const current = computed(() => languageById(selected.value))

function close({ restoreFocus = false } = {}) {
  open.value = false
  if (restoreFocus) trigger.value?.focus()
}

function pick(id) {
  close({ restoreFocus: true })
  // A notice (DE, LT) takes focus next and hands it back to the trigger when it closes
  setLanguage(id, { returnFocus: trigger.value })
}

function onKeydown(event) {
  if (event.key === 'Escape') close({ restoreFocus: true })
}

function onPointerDown(event) {
  if (!root.value?.contains(event.target)) close()
}

function onFocusOut(event) {
  if (open.value && !root.value?.contains(event.relatedTarget)) close()
}

watch(open, (isOpen) => {
  const method = isOpen ? 'addEventListener' : 'removeEventListener'
  document[method]('pointerdown', onPointerDown)
  document[method]('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div ref="root" class="picker" @focusout="onFocusOut">
    <button
      ref="trigger"
      type="button"
      class="picker__trigger"
      data-language-trigger
      aria-haspopup="true"
      :aria-expanded="open"
      aria-controls="language-menu"
      :aria-label="t('language.button', { name: current.name })"
      @click="toggle"
    >
      <span class="picker__code hover-underline" :class="{ 'is-active': open }">
        {{ current.id.toUpperCase() }}
      </span>
      <IconChevron :direction="open ? 'up' : 'down'" />
    </button>

    <ul
      v-if="open"
      id="language-menu"
      class="picker__menu"
      :class="{ 'picker__menu--left': alignLeft }"
      :aria-label="t('language.menu')"
    >
      <li v-for="lang in languages" :key="lang.id">
        <button
          type="button"
          class="picker__option"
          :class="{ 'is-selected': lang.id === selected }"
          :aria-pressed="lang.id === selected"
          :aria-label="t('language.option', { name: lang.name, english: lang.en, level: lang.level === 'Native' ? t('language.native') : lang.level })"
          :lang="lang.id"
          @click="pick(lang.id)"
        >
          <span class="picker__option-code" aria-hidden="true">{{ lang.id.toUpperCase() }}</span>
          <span class="picker__option-name">{{ lang.name }}</span>
          <span class="picker__option-level" aria-hidden="true">{{ levelLabel(lang.level) }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.picker {
  position: relative;
}

.picker__trigger {
  min-height: 44px;
  min-width: 44px;
  padding: 0 4px;
  border: none;
  background: transparent;
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: var(--fs-caption);
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.picker__code {
  background-position: 0 100%;
  padding-bottom: 3px;
}

.picker__trigger:hover .picker__code,
.picker__trigger:focus-visible .picker__code {
  background-size: 100% 2px;
}

.picker__menu {
  position: absolute;
  right: 0;
  top: calc(100% + 10px);
  z-index: 20;
  margin: 0;
  padding: 6px;
  list-style: none;
  width: 210px; /* MENU_WIDTH */
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-xs);
  box-shadow: var(--shadow-menu);
}

.picker__menu--left {
  right: auto;
  left: 0;
}

.picker__option {
  width: 100%;
  min-height: 44px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
  border: none;
  border-radius: var(--radius-logo);
  background: transparent;
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--fs-small);
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--dur-fast) ease;
}

.picker__option.is-selected {
  background: var(--color-tint);
}

.picker__option:not(.is-selected):hover,
.picker__option:not(.is-selected):focus-visible {
  background: var(--color-tint-hover);
}

.picker__option:focus-visible {
  outline-offset: -2px;
}

.picker__option-code {
  width: 24px;
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  color: var(--color-accent);
}

.picker__option-name {
  flex: 1;
}

.picker__option-level {
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  color: var(--color-muted);
}
</style>
