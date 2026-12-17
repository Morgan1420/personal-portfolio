<script setup>
// Pop-up shell: overlay, card, scroll lock, focus trap, Esc/Back, FLIP open/close, mobile sheet.
// See docs/PROJECT_POPUP.md §3, §5–§7.
import { t } from '../../i18n/index.js'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useDetailModal } from '../../composables/useDetailModal.js'
import { useEventPopover } from '../../composables/useEventPopover.js'
import { educationById } from '../../composables/useEducation.js'
import { experienceById, projectById, projectsOfExperience } from '../../composables/useProjects.js'
import EducationDetail from '../education/EducationDetail.vue'
import ExperienceDetail from '../experience/ExperienceDetail.vue'
import ProjectDetail from '../project/ProjectDetail.vue'

const EASE_OPEN = 'cubic-bezier(.2,.7,.2,1)'
const EASE_CLOSE = 'cubic-bezier(.4,0,.2,1)'

const {
  detail,
  closing,
  getOrigin,
  close,
  finishClose,
  switchTo,
  switchToEducation,
  switchToExperience,
  startHistorySync,
  stopHistorySync,
} = useDetailModal()

const popover = useEventPopover() // the chip pop-over, teleported to <body> above this one

const card = ref(null)
const backdrop = ref(null)

const project = computed(() => (detail.value?.kind === 'Project' ? projectById(detail.value.id) : null))
const education = computed(() => (detail.value?.kind === 'Education' ? educationById(detail.value.id) : null))
const experience = computed(() => (project.value?.experienceId ? experienceById(project.value.experienceId) : null))
const role = computed(() => (detail.value?.kind === 'Experience' ? experienceById(detail.value.id) : null))
const siblings = computed(() => (experience.value ? projectsOfExperience(experience.value.id) : []))

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const isMobile = () => window.matchMedia('(max-width: 700px)').matches

// ---- Animations ----

// The part of the trigger on screen: a timeline lane can be far wider than the viewport
function visibleOrigin() {
  const rect = getOrigin()
  if (!rect) return null
  const left = Math.max(rect.left, 0)
  const top = Math.max(rect.top, 0)
  const width = Math.min(rect.right, window.innerWidth) - left
  const height = Math.min(rect.bottom, window.innerHeight) - top
  return width > 0 && height > 0 ? { left, top, width, height } : null
}

function flipTransform(from) {
  const to = card.value.getBoundingClientRect()
  const scaleX = Math.max(0.05, from.width / to.width)
  const scaleY = Math.max(0.05, from.height / to.height)
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scaleX}, ${scaleY})`
}

function stagger(delay) {
  if (reducedMotion()) return
  card.value?.querySelectorAll('[data-stagger]').forEach((el, i) => {
    el.animate(
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 260, delay: delay + i * 60, easing: EASE_OPEN, fill: 'backwards' },
    )
  })
}

function animateOpen() {
  if (reducedMotion()) return
  backdrop.value.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease' })
  const from = visibleOrigin()
  if (isMobile()) {
    card.value.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], {
      duration: 340,
      easing: EASE_OPEN,
    })
  } else if (from) {
    card.value.animate(
      [
        { transformOrigin: '0 0', transform: flipTransform(from), opacity: 0.5, borderRadius: '14px' },
        { transformOrigin: '0 0', transform: 'none', opacity: 1, borderRadius: '28px' },
      ],
      { duration: 380, easing: EASE_OPEN },
    )
  } else {
    card.value.animate(
      [
        { opacity: 0, transform: 'translateY(16px) scale(.97)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 280, easing: EASE_OPEN },
    )
  }
  stagger(220)
}

async function animateClose() {
  const el = card.value
  if (!el || reducedMotion()) return
  el.getAnimations({ subtree: true }).forEach((animation) => animation.cancel())
  const mobile = isMobile()
  const from = visibleOrigin()
  let frames
  if (mobile) {
    frames = [{ transform: 'none' }, { transform: 'translateY(100%)' }]
  } else if (from) {
    frames = [
      { transformOrigin: '0 0', transform: 'none', opacity: 1 },
      { transformOrigin: '0 0', transform: flipTransform(from), opacity: 0 },
    ]
  } else {
    frames = [
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: 'translateY(12px)' },
    ]
  }
  const duration = mobile ? 260 : 300
  backdrop.value.animate([{ opacity: 1 }, { opacity: 0 }], { duration, easing: 'ease', fill: 'forwards' })
  await el
    .animate(frames, { duration, easing: EASE_CLOSE, fill: 'forwards' })
    .finished.catch(() => {})
}

// ---- Keyboard & focus ----

function onKeydown(event) {
  // An open chip pop-over takes the first Esc (it listens too)
  // The language notice (above this pop-up) handles its own Esc
  if (event.key === 'Escape' && !popover.open.value && !event.defaultPrevented) close()
}

// Keep Tab inside the dialog
function onCardKeydown(event) {
  // A chip with its pop-over open has already moved focus into the pop-over
  if (event.key !== 'Tab' || event.defaultPrevented) return
  const focusable = [...card.value.querySelectorAll('button, a[href], video[controls], iframe, [tabindex]:not([tabindex="-1"])')]
  if (!focusable.length) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && (document.activeElement === first || document.activeElement === card.value)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

// Safety net for what the Tab handler can't see, e.g. tabbing out of a cross-origin iframe
function onFocusIn(event) {
  if (popover.element.value?.contains(event.target)) return // the chip pop-over's own links
  if (event.target.closest?.('.lang-notice')) return // the language notice sits above the pop-up
  if (card.value && !card.value.contains(event.target)) card.value.focus()
}

function setOpen(isOpen) {
  const method = isOpen ? 'addEventListener' : 'removeEventListener'
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  document[method]('keydown', onKeydown)
  document[method]('focusin', onFocusIn)
}

watch(
  () => !!detail.value,
  async (isOpen) => {
    setOpen(isOpen)
    if (!isOpen) return
    await nextTick()
    card.value?.focus({ preventScroll: true })
    animateOpen()
  },
)

watch(closing, async (isClosing) => {
  if (!isClosing) return
  popover.close()
  await animateClose()
  setOpen(false)
  finishClose()
})

// Switching content (project ↔ project ↔ degree): same card, new content
watch(
  () => (detail.value ? `${detail.value.kind}:${detail.value.id}` : null),
  async (key, previous) => {
    if (!key || !previous) return
    popover.close()
    await nextTick()
    const body = card.value?.querySelector('[data-modal-scroll]')
    if (body) body.scrollTop = 0
    // The button that switched may be gone (e.g. no "next" left, or now the current sibling)
    if (!card.value?.contains(document.activeElement)) card.value?.focus({ preventScroll: true })
    stagger(0)
  },
)

onMounted(startHistorySync)

onBeforeUnmount(() => {
  stopHistorySync()
  setOpen(false)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="detail" class="modal">
      <button
        ref="backdrop"
        type="button"
        class="modal__backdrop"
        tabindex="-1"
        :aria-label="t('detail.closePopup')"
        @click="close"
      ></button>
      <div
        ref="card"
        class="modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        tabindex="-1"
        @keydown="onCardKeydown"
      >
        <ProjectDetail
          v-if="project"
          :project="project"
          :experience="experience"
          :siblings="siblings"
          @close="close"
          @switch="switchTo"
        />
        <EducationDetail
          v-else-if="education"
          :key="education.id"
          :education="education"
          @close="close"
          @switch-education="switchToEducation"
          @open-project="switchTo"
        />
        <ExperienceDetail
          v-else-if="role"
          :key="role.id"
          :job="role"
          @close="close"
          @switch-experience="switchToExperience"
          @open-project="switchTo"
          @open-education="switchToEducation"
        />
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal__backdrop {
  position: absolute;
  inset: 0;
  margin: 0;
  padding: 0;
  border: none;
  background: var(--color-overlay);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  cursor: pointer;
}

.modal__card {
  position: relative;
  width: min(1100px, calc(100% - 48px));
  height: min(840px, calc(100vh - 48px));
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-xl);
  background: var(--color-bg);
  color: var(--color-ink);
  box-shadow: var(--shadow-modal);
  outline: none;
}

/* Mobile: full-screen sheet */
@media (max-width: 700px) {
  .modal__card {
    width: 100%;
    height: 100%;
    border-radius: 0;
    box-shadow: none;
  }
}
</style>
