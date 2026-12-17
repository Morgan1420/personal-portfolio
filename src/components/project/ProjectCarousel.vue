<script setup>
// Auto-scrolling, seamless carousel — PROJECTS_SECTION.md §4.
// The list is rendered at least twice: when the first set has scrolled away, one set's width is subtracted.
// Wide windows (or a zoomed-out page) get more sets, so there is always a whole set's width to scroll.
import { t } from '../../i18n/index.js'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useDetailModal } from '../../composables/useDetailModal.js'
import { useMarquee } from '../../composables/useMarquee.js'
import ProjectCarouselItem from './ProjectCarouselItem.vue'

const SPEED = 0.45 // px per frame

const props = defineProps({
  projects: { type: Array, required: true },
})

const { openProject } = useDetailModal()

const scroller = ref(null)
const row = ref(null)

const copyCount = ref(2)

const { focused, reducedMotion } = useMarquee({ scroller, list: row, copies: copyCount, speed: SPEED })

const copies = computed(() =>
  Array.from({ length: copyCount.value }, (_, copy) =>
    props.projects.map((project, i) => ({ project, placeholder: i + 1, key: `${project.id}-${copy}`, copy: copy > 0 })),
  ).flat(),
)

// The loop needs scrollWidth − clientWidth ≥ one set's width
function fitCopies() {
  const el = scroller.value
  const items = row.value?.children
  if (!el || !items?.length || !props.projects.length) return
  const setWidth = items[props.projects.length]?.offsetLeft - items[0].offsetLeft
  if (!setWidth) return
  const padding = row.value.scrollWidth - copyCount.value * setWidth
  copyCount.value = Math.max(2, Math.ceil(1 + (el.clientWidth - padding) / setWidth))
}

let resizeObserver
onMounted(() => {
  resizeObserver = new ResizeObserver(fitCopies)
  resizeObserver.observe(scroller.value)
})
onBeforeUnmount(() => resizeObserver?.disconnect())

// The browser scrolls to the item before it expands, which can leave its info panel cut off
function revealFocused() {
  const item = scroller.value?.contains(document.activeElement) ? document.activeElement : null
  item?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: reducedMotion.value ? 'auto' : 'smooth' })
}
const onFocusIn = (event) => {
  if (reducedMotion.value && event.target.matches(':focus-visible')) revealFocused() // no transition to wait for
}
const onTransitionEnd = (event) => {
  if (focused.value && event.propertyName === 'width') revealFocused()
}

function open(project, event) {
  openProject(project.id, { trigger: event.currentTarget })
}
</script>

<template>
  <div
    ref="scroller"
    class="carousel"
    role="region"
    :aria-label="t('projects.carousel')"
    @focusin="onFocusIn"
    @transitionend="onTransitionEnd"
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
