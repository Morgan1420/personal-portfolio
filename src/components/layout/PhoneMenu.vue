<script setup>
// Phone menu (≤ 700px): full-screen sheet with the sections, languages, Contact and CV — docs/PHONE_PART1.md §2.
// Opened by the menu button in NavBar, which owns `open` and gets focus back on close.
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { t } from '../../i18n/index.js'
import { cvFile, cvName } from '../../i18n/cv.js'
import { languages, levelLabel, useLanguage } from '../../composables/useLanguage.js'
import logo from '../../assets/jm-logo.svg'

const props = defineProps({
  open: { type: Boolean, required: true },
  sections: { type: Array, required: true }, // [{ id, n, label }] in page order
  returnFocus: { type: Object, default: null }, // the menu button
})
const emit = defineEmits(['close'])

const { current, setLanguage } = useLanguage()

const sheet = ref(null)
const closeButton = ref(null)
const activeId = ref(null)
let previousOverflow = ''
let locked = false

function lockScroll() {
  if (locked) return
  previousOverflow = document.documentElement.style.overflow
  document.documentElement.style.overflow = 'hidden'
  locked = true
}

// Synchronous, so a tapped #link can scroll the page right after
function unlockScroll() {
  if (!locked) return
  document.documentElement.style.overflow = previousOverflow
  locked = false
}

/** The section under the navbar: the last one whose top has scrolled past a third of the screen. */
function sectionInView() {
  const line = window.innerHeight / 3
  let found = null
  for (const { id } of props.sections) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= line) found = id
  }
  return found
}

function close({ restoreFocus = true } = {}) {
  unlockScroll()
  emit('close')
  if (restoreFocus) props.returnFocus?.focus()
}

// A section link or Contact: close first (unlocking the scroll), then the browser follows the #link
function onLink() {
  close({ restoreFocus: false })
}

function pickLanguage(id) {
  close()
  // DE / LT: the language notice opens next and hands focus back to the menu button
  if (id !== current.value) setLanguage(id, { returnFocus: props.returnFocus })
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
  }
  if (event.key !== 'Tab') return
  const focusables = [...sheet.value.querySelectorAll('a[href], button')]
  const first = focusables[0]
  const last = focusables.at(-1)
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

// Desktop width again (rotated tablet, resized window): the menu doesn't exist there
const phone = window.matchMedia('(max-width: 700px)')
const onWidthChange = () => {
  if (!phone.matches && props.open) close({ restoreFocus: false })
}
phone.addEventListener('change', onWidthChange)

watch(
  () => props.open,
  async (isOpen, wasOpen) => {
    if (isOpen && !wasOpen) {
      activeId.value = sectionInView()
      lockScroll()
      await nextTick()
      closeButton.value?.focus()
    } else if (!isOpen && wasOpen) {
      unlockScroll()
    }
  },
)

onBeforeUnmount(() => {
  phone.removeEventListener('change', onWidthChange)
  unlockScroll()
})
</script>

<template>
  <Teleport to="body">
    <Transition name="menu">
      <div
        v-if="open"
        id="phone-menu"
        ref="sheet"
        class="menu"
        role="dialog"
        aria-modal="true"
        :aria-label="t('nav.menu')"
        @keydown="onKeydown"
      >
        <div class="menu__bar">
          <a href="#top" class="menu__brand" :aria-label="t('nav.home')" @click="onLink">
            <img :src="logo" alt="" width="34" height="34" class="menu__logo" />
            Jan Moran
          </a>
          <button ref="closeButton" type="button" class="menu__close" :aria-label="t('nav.closeMenu')" @click="close()">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M6 6l12 12" />
              <path d="M18 6 6 18" />
            </svg>
          </button>
        </div>

        <nav class="menu__nav" :aria-label="t('nav.sections')">
          <ul class="menu__list">
            <li v-for="section in sections" :key="section.id">
              <a
                :href="`#${section.id}`"
                class="menu__link"
                :class="{ 'is-active': section.id === activeId }"
                :aria-current="section.id === activeId ? 'location' : undefined"
                @click="onLink"
              >
                <span class="menu__number" aria-hidden="true">{{ section.n }}</span>
                <span class="menu__name">{{ section.label }}</span>
              </a>
            </li>
          </ul>
        </nav>

        <div class="menu__foot">
          <div class="menu__langs" role="group" :aria-label="t('language.group')">
            <button
              v-for="lang in languages"
              :key="lang.id"
              type="button"
              class="menu__lang"
              :aria-pressed="lang.id === current"
              :aria-label="t('language.chip', { name: lang.name, level: lang.level === 'Native' ? t('language.native') : lang.level })"
              :lang="lang.id"
              @click="pickLanguage(lang.id)"
            >
              <span class="menu__lang-code">{{ lang.id.toUpperCase() }}</span>
              <span class="menu__lang-level">{{ levelLabel(lang.level) }}</span>
            </button>
          </div>
          <div class="menu__actions">
            <a href="#contact" class="menu__action menu__action--filled" @click="onLink">{{ t('hero.contact') }}</a>
            <a :href="cvFile" :download="cvName" class="menu__action menu__action--outline" @click="close()">{{ t('hero.cv') }}</a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.menu {
  position: fixed;
  inset: 0;
  z-index: 120; /* above the page and its pop-ups' triggers; the language notice (140) goes above it */
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
  color: var(--color-ink);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.menu__bar {
  flex: 0 0 60px;
  padding: 0 12px 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-line);
}

.menu__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-weight: 600;
  font-size: 15px;
  color: var(--color-ink);
  text-decoration: none;
}

.menu__logo {
  width: 34px;
  height: 34px;
}

.menu__close {
  width: 44px;
  height: 44px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--color-ink);
  color: var(--color-bg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.menu__nav {
  flex: 1 0 auto;
  padding: 12px 20px 0;
}

.menu__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.menu__list li {
  border-bottom: 1px solid var(--color-line);
}

.menu__link {
  min-height: 56px;
  padding: 10px 0;
  display: flex;
  align-items: baseline;
  gap: 14px;
  color: var(--color-ink);
  text-decoration: none;
}

.menu__link.is-active {
  color: var(--color-accent);
}

.menu__number {
  flex: 0 0 22px;
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  color: var(--color-muted);
}

.menu__name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 30px;
  line-height: 1.1;
  letter-spacing: -0.01em;
}

.menu__foot {
  flex: 0 0 auto;
  padding: 18px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.menu__langs {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
}

.menu__lang {
  min-height: 52px;
  margin: 0;
  padding: 0;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  background: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
}

.menu__lang[aria-pressed='true'] {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.menu__lang-code {
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 700;
}

.menu__lang-level {
  font-family: var(--font-mono);
  font-size: 10px;
  opacity: 0.8;
}

.menu__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.menu__action {
  min-height: 52px;
  padding: 0 8px;
  border-radius: var(--radius-pill);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-weight: 600;
  font-size: 14px;
  white-space: nowrap;
  text-decoration: none;
}

.menu__action--filled {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.menu__action--outline {
  border: 1.5px solid var(--color-ink);
  color: var(--color-ink);
}

/* Quick fade + slide down (200ms); none with reduced motion */
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .menu-enter-active,
  .menu-leave-active {
    transition: none;
  }
}
</style>
