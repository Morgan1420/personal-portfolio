<script setup>
// Auto-scrolling, seamless carousel — PROJECTS_SECTION.md §4.
// The list is rendered twice: when the first set has scrolled away, one set's width is subtracted.
import { computed, ref } from 'vue'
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

const { focused, reducedMotion } = useMarquee({ scroller, list: row, speed: SPEED })

const copies = computed(() => [
  ...props.projects.map((project, i) => ({ project, placeholder: i + 1, key: `${project.id}-a`, copy: false })),
  ...props.projects.map((project, i) => ({ project, placeholder: i + 1, key: `${project.id}-b`, copy: true })),
])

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
    aria-label="More projects, scrollable"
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
