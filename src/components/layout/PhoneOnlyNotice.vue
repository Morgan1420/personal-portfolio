<script setup>
// Phone (≤ 700px): the project / education / experience pop-ups aren't designed for phones yet,
// so opening one shows this notice instead (useDetailModal). One button closes it; so do Esc and the backdrop.
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { t } from '../../i18n/index.js'
import { useDetailModal } from '../../composables/useDetailModal.js'

const { phoneNotice, closePhoneNotice } = useDetailModal()

const ok = ref(null)
let previousOverflow = ''

function onKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closePhoneNotice()
  } else if (event.key === 'Tab') {
    // One button: Tab stays on it
    event.preventDefault()
    ok.value?.focus()
  }
}

watch(phoneNotice, async (open, wasOpen) => {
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
  if (phoneNotice.value) document.documentElement.style.overflow = previousOverflow
})
</script>

<template>
  <Teleport to="body">
    <div v-if="phoneNotice" class="phone-notice">
      <button type="button" class="pn__backdrop" tabindex="-1" :aria-label="t('phoneNotice.ok')" @click="closePhoneNotice()"></button>
      <div class="pn__card" role="alertdialog" aria-modal="true" aria-describedby="pn-body" :aria-label="t('phoneNotice.ok')" @keydown="onKeydown">
        <span class="pn__icon" aria-hidden="true">
          <!-- laptop -->
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2 19h20" /></svg>
        </span>
        <p id="pn-body" class="pn__body">{{ t('phoneNotice.body') }}</p>
        <button ref="ok" type="button" class="pn__button" @click="closePhoneNotice()">{{ t('phoneNotice.ok') }}</button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.phone-notice {
  position: fixed;
  inset: 0;
  z-index: 130; /* above the phone menu (120), under the language notice (140) */
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pn__backdrop {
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

.pn__card {
  position: relative;
  width: min(400px, 100%);
  padding: 24px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 24px;
  background: var(--color-bg);
  color: var(--color-ink);
  box-shadow: var(--shadow-modal);
  animation: rise 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.pn__icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lane);
  background: var(--color-tint);
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.pn__body {
  font-size: var(--fs-body);
  line-height: 1.6;
}

.pn__button {
  min-height: 48px;
  margin: 0;
  padding: 0 22px;
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  color: var(--color-on-accent);
  font: inherit;
  font-size: var(--fs-small);
  font-weight: 600;
  cursor: pointer;
}

.pn__button:focus-visible {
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

@media (prefers-reduced-motion: reduce) {
  .pn__backdrop,
  .pn__card {
    animation: none;
  }
}
</style>
