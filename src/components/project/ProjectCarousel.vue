<script setup>
// Auto-scrolling, seamless carousel — PROJECTS_SECTION.md §4.
// The list is rendered twice: when the first set has scrolled away, one set's width is subtracted.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useDetailModal } from '../../composables/useDetailModal.js'
import ProjectCarouselItem from './ProjectCarouselItem.vue'

const SPEED = 0.45 // px per frame
const TOUCH_RESUME_DELAY = 1500

const props = defineProps({
  projects: { type: Array, required: true },
})

const { detail, openProject } = useDetailModal()

const scroller = ref(null)
const row = ref(null)

const hovering = ref(false)
const focused = ref(false)
const touching = ref(false)
const onScreen = ref(false)
const reducedMotion = ref(false)

const running = computed(
  () => !reducedMotion.value && onScreen.value && !hovering.value && !focused.value && !touching.value && !detail.value,
)

const copies = computed(() => [
  ...props.projects.map((project, i) => ({ project, placeholder: i + 1, key: `${project.id}-a`, copy: false })),
  ...props.projects.map((project, i) => ({ project, placeholder: i + 1, key: `${project.id}-b`, copy: true })),
])

// ---- Auto-scroll ----
let frame = 0
let position = 0 // scrollLeft may round: keep the exact value here

function tick() {
  const el = scroller.value
  const items = row.value?.children
  const half = items ? items.length / 2 : 0
  if (el && half) {
    const setWidth = items[half].offsetLeft - items[0].offsetLeft
    // Too few items to overflow by a whole set: a loop can't be seamless, so stay still
    if (el.scrollWidth - el.clientWidth >= setWidth) {
      position += SPEED
      if (position >= setWidth) position -= setWidth
      el.scrollLeft = position
    }
  }
  frame = requestAnimationFrame(tick)
}

watch(running, (isRunning) => {
  cancelAnimationFrame(frame)
  if (!isRunning) return
  position = scroller.value?.scrollLeft ?? 0 // the visitor may have scrolled by hand
  frame = requestAnimationFrame(tick)
})

// ---- Pause conditions ----
const onPointerEnter = (event) => {
  if (event.pointerType === 'mouse') hovering.value = true
}
const onPointerLeave = () => {
  hovering.value = false
}

// Keyboard focus only: a mouse click also focuses the button, and the carousel
// must not stay paused after the pointer has left
const onFocusIn = (event) => {
  focused.value = event.target.matches(':focus-visible')
  if (focused.value && reducedMotion.value) revealFocused() // no transition to wait for
}
const onFocusOut = (event) => {
  if (!scroller.value?.contains(event.relatedTarget)) focused.value = false
}

// The browser scrolls to the item before it expands, which can leave its info panel cut off
function revealFocused() {
  const item = scroller.value?.contains(document.activeElement) ? document.activeElement : null
  item?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: reducedMotion.value ? 'auto' : 'smooth' })
}
const onTransitionEnd = (event) => {
  if (focused.value && event.propertyName === 'width') revealFocused()
}

let touchTimer = 0
const onTouchStart = () => {
  clearTimeout(touchTimer)
  touching.value = true
}
const onTouchEnd = () => {
  touchTimer = setTimeout(() => (touching.value = false), TOUCH_RESUME_DELAY)
}

function open(project, event) {
  openProject(project.id, { trigger: event.currentTarget })
}

// ---- Lifecycle ----
let observer
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
const onMotionChange = () => {
  reducedMotion.value = motionQuery.matches
}

onMounted(() => {
  onMotionChange()
  motionQuery.addEventListener('change', onMotionChange)
  observer = new IntersectionObserver(([entry]) => {
    onScreen.value = entry.isIntersecting
  })
  observer.observe(scroller.value)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearTimeout(touchTimer)
  observer?.disconnect()
  motionQuery.removeEventListener('change', onMotionChange)
})
</script>

<template>
  <div
    ref="scroller"
    class="carousel"
    role="region"
    aria-label="More projects, scrollable"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @transitionend="onTransitionEnd"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
    @touchcancel.passive="onTouchEnd"
  >
    <div ref="row" class="carousel__row">
      <ProjectCarouselItem
        v-for="entry in copies"
        :key="entry.key"
        :project="entry.project"
        :placeholder="entry.placeholder"
        :tabindex="entry.copy ? -1 : undefined"
        :aria-hidden="entry.copy ? 'true' : undefined"
        @click="open(entry.project, $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.carousel {
  margin-top: 40px;
  padding: 10px 0 var(--section-pad);
  overflow-x: auto;
  overflow-y: hidden;
  scroll-padding-inline: 48px; /* clear of the edge fade */
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 48px, #000 calc(100% - 48px), transparent);
  mask-image: linear-gradient(to right, transparent, #000 48px, #000 calc(100% - 48px), transparent);
}

.carousel::-webkit-scrollbar {
  display: none;
}

.carousel__row {
  width: max-content;
  padding: 0 48px;
  display: flex;
  align-items: center;
  gap: 14px;
}
</style>
