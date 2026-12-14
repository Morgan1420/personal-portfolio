<script setup>
// "My German / Lithuanian is limited" notice, shown once per visit — docs/LANGUAGES.md §4.
// Its texts come from languages.json exactly as Jan wrote them: don't translate or rewrite them.
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { noticeEnglish, useLanguage } from '../../composables/useLanguage.js'

const { notice: lang, closeNotice } = useLanguage()

const card = ref(null)
const ok = ref(null)
let previousOverflow = ''

function onKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeNotice()
    return
  }
  if (event.key !== 'Tab') return
  // Keep Tab inside the card
  const focusables = [...card.value.querySelectorAll('button')]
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

watch(lang, async (open, wasOpen) => {
  if (open && !wasOpen) {
    previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    await nextTick()
    ok.value?.focus()
  } else if (!open && wasOpen) {
    document.documentElement.style.overflow = previousOverflow
  }
})

onBeforeUnmount(() => {
  if (lang.value) document.documentElement.style.overflow = previousOverflow
})
</script>

<template>
  <Teleport to="body">
    <div v-if="lang" class="lang-notice">
      <button type="button" class="notice__backdrop" tabindex="-1" aria-label="Close notice" @click="closeNotice()"></button>
      <div ref="card" class="notice__card" role="dialog" aria-modal="true" aria-labelledby="ln-title" @keydown="onKeydown">
        <div class="notice__head">
          <span class="notice__tile" aria-hidden="true">{{ lang.id.toUpperCase() }}</span>
          <div class="notice__titles">
            <h2 id="ln-title" class="notice__title" :lang="lang.id">{{ lang.notice.title }}</h2>
            <p class="notice__meta">
              <span :lang="lang.id">{{ lang.name }}</span> · <span class="notice__level">{{ lang.level }}</span>
            </p>
          </div>
        </div>

        <p class="notice__body" :lang="lang.id">{{ lang.notice.body }}</p>
        <p class="notice__english" lang="en">{{ noticeEnglish(lang) }}</p>

        <div class="notice__actions">
          <button type="button" class="notice__button notice__button--alt" :lang="lang.id" @click="closeNotice({ toEnglish: true })">
            {{ lang.notice.toEnglish }}
          </button>
          <button ref="ok" type="button" class="notice__button notice__button--ok" :lang="lang.id" @click="closeNotice()">
            {{ lang.notice.ok }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.lang-notice {
  position: fixed;
  inset: 0;
  z-index: 140; /* above the pop-ups (100) and the chip pop-over (110) */
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.notice__backdrop {
  position: absolute;
  inset: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: var(--color-overlay-light);
  backdrop-filter: blur(3px);
  cursor: pointer;
  animation: fade 0.2s ease both;
}

.notice__card {
  position: relative;
  width: min(460px, 100%);
  padding: 28px 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 24px;
  background: var(--color-bg);
  color: var(--color-ink);
  box-shadow: var(--shadow-modal);
  animation: rise 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.notice__head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.notice__tile {
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lane);
  background: var(--color-accent);
  color: var(--color-on-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: var(--fs-small);
  font-weight: 700;
}

.notice__titles {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.notice__title {
  font-family: var(--font-display);
  font-size: 24px;
  line-height: 1.15;
}

.notice__meta {
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  color: var(--color-muted);
}

.notice__level {
  padding: 1px 7px;
  border-radius: var(--radius-pill);
  background: var(--color-tint);
  color: var(--color-accent);
}

.notice__body {
  font-size: var(--fs-body);
  line-height: 1.6;
}

.notice__english {
  padding-top: 14px;
  border-top: 1px solid var(--color-line);
  font-size: var(--fs-caption);
  line-height: 1.6;
  color: var(--color-muted);
}

.notice__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.notice__button {
  min-height: 46px;
  margin: 0;
  border-radius: var(--radius-pill);
  font: inherit;
  font-size: var(--fs-small);
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    translate 0.15s ease,
    box-shadow 0.15s ease;
}

.notice__button--alt {
  padding: 0 18px;
  border: 1.5px solid var(--color-ink);
  background: transparent;
  color: var(--color-ink);
}

.notice__button--alt:hover,
.notice__button--alt:focus-visible {
  background: var(--color-ink);
  color: var(--color-on-accent);
}

.notice__button--ok {
  padding: 0 22px;
  border: 0;
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.notice__button--ok:hover,
.notice__button--ok:focus-visible {
  translate: 0 -1px;
  box-shadow: var(--shadow-ok-hover);
}

.notice__button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

@keyframes fade {
  from {
    opacity: 0;
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
}

@media (max-width: 480px) {
  .lang-notice {
    padding: 16px;
  }

  .notice__card {
    padding: 24px 20px 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .notice__backdrop,
  .notice__card {
    animation: none;
  }

  .notice__button {
    transition: none;
  }
}
</style>
