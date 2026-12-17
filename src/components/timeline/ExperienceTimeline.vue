<script setup>
// Horizontal, scrollable experience timeline — spec in docs/TIMELINE.md.
import { t } from '../../i18n/index.js'
import { computed, nextTick, onBeforeUnmount, onMounted, onUpdated, ref, shallowRef, watch } from 'vue'
import { experience } from '../../composables/useExperience.js'
import { education } from '../../composables/useEducation.js'
import { projects, projectById } from '../../composables/useProjects.js'
import { buildTimeline, createTextMeasurer } from '../../composables/useTimelineScale.js'
import { currentMonthIndex } from '../../utils/dates.js'
import { useSlidingLabels } from '../../composables/useSlidingLabels.js'
import { useEdgeScroll } from '../../composables/useEdgeScroll.js'
import { useDetailModal } from '../../composables/useDetailModal.js'
import TimelineLane from './TimelineLane.vue'
import WorkBox from './WorkBox.vue'
import ProjectBox from './ProjectBox.vue'
import { logoUrl } from '../../composables/useExperience.js'
import TimelineAxis from './TimelineAxis.vue'
import EdgeScrollZone from './EdgeScrollZone.vue'

const CLOSE_DELAY = 160
const LANE_STEP = 48

// ---- Data (JSON → timeline input) ----
const jobs = experience.map((job) => ({
  id: job.id,
  role: job.role,
  org: `${job.organization.short} · ${job.organization.name}`,
  orgName: job.organization.name,
  orgShort: job.organization.short,
  logo: logoUrl(job.organization.logo),
  url: job.organization.url || null,
  description: job.description,
  start: job.start,
  end: job.end,
  projects: job.projectIds
    .map(projectById)
    .filter((p) => p?.lane === 'projects')
    .map(({ id, title, start, end }) => ({ id, title, start, end })),
}))

const lanes = [
  ...education.map((entry) => ({
    id: entry.id,
    kind: 'education',
    left: entry.laneLabel.left,
    right: entry.laneLabel.right,
    start: entry.start,
    end: entry.end,
    educationId: entry.id,
    ariaLabel: t('timeline.openStudies', { name: entry.laneLabel.right }),
  })),
  ...projects
    .filter((p) => p.lane === 'venture')
    .map((p) => ({
      id: p.id,
      kind: 'venture',
      left: p.laneLabel.left,
      right: p.laneLabel.right,
      start: p.start,
      end: p.end,
      ariaLabel: t('projects.open', { title: p.title }),
    })),
]

// ---- Layout ----
const scroller = ref(null)
const track = ref(null)
const vpW = ref(1440)
const measure = shallowRef(createTextMeasurer())
const nowIdx = currentMonthIndex()

const layout = computed(() =>
  buildTimeline({ jobs, lanes, vpW: vpW.value, nowIdx, measure: measure.value }),
)

// ---- Open (hovered / focused) work box ----
const openJob = ref(null)
let closeTimer = 0

const openLayout = computed(() => (openJob.value === null ? null : layout.value.projectLayout(openJob.value)))
const ticks = computed(() => [...layout.value.ticks, ...(openLayout.value?.ticks ?? [])])

function openBox(index) {
  clearTimeout(closeTimer)
  if (openJob.value !== index) openJob.value = index
}

function closeSoon() {
  clearTimeout(closeTimer)
  closeTimer = setTimeout(() => (openJob.value = null), CLOSE_DELAY)
}

// Keep the box open while focus moves between it and its own projects
function onFocusOut(index, event) {
  const next = event.relatedTarget?.closest?.('[data-job]')
  if (next?.dataset.job !== String(index)) closeSoon()
}

// Touch has no hover: the first tap opens the box, a tap on an open box opens its pop-up
const TAP_CLICK_WINDOW = 350 // ms: the click that follows the tap that opened the box (arrives within ~10ms)
let tapOpenedAt = -Infinity
function onBoxPointerDown(index, event) {
  if (event.pointerType === 'mouse') return
  clearTimeout(closeTimer)
  if (openJob.value === index) return
  openJob.value = index
  tapOpenedAt = performance.now()
}

// ---- Detail pop-up ----
const { openProject: openProjectDetail, openEducation, openExperience } = useDetailModal()

function openJobDetail(job, event) {
  if (performance.now() - tapOpenedAt < TAP_CLICK_WINDOW) return
  clearTimeout(closeTimer)
  openJob.value = null
  openExperience(job.id, { trigger: event.currentTarget })
}

function openLane(lane, event) {
  clearTimeout(closeTimer)
  openJob.value = null
  const focus = { trigger: event.currentTarget }
  if (lane.kind === 'venture') openProjectDetail(lane.id, focus)
  else openEducation(lane.educationId, focus)
}

function openProject(project, index, event) {
  // The project box unmounts when the work box closes, so focus returns to the
  // work box (keyboard) or the scroller (mouse) instead.
  const keyboard = event.detail === 0
  const fallback = keyboard ? track.value?.querySelector(`article[data-job="${index}"]`) : scroller.value
  clearTimeout(closeTimer)
  openJob.value = null
  openProjectDetail(project.id, { trigger: event.currentTarget, fallback })
}

// ---- Scrolling & sliding labels ----
const sliders = useSlidingLabels(scroller)
const edges = useEdgeScroll(scroller)

function onScroll() {
  edges.updateEdges()
  sliders.schedule()
}

watch([edges.atStart, edges.atEnd], () => edges.stopScroll())

let resizeObserver
onMounted(async () => {
  vpW.value = scroller.value.clientWidth || 1440
  await nextTick()
  scroller.value.scrollLeft = scroller.value.scrollWidth // newest first
  edges.updateEdges()
  sliders.layout()

  resizeObserver = new ResizeObserver(() => {
    const w = scroller.value?.clientWidth
    if (w && Math.abs(w - vpW.value) > 1) vpW.value = w
    else sliders.layout()
    edges.updateEdges()
  })
  resizeObserver.observe(scroller.value)

  // Re-measure project titles once the web fonts are in
  document.fonts?.ready.then(() => {
    measure.value = createTextMeasurer()
  })
})

onUpdated(() => {
  sliders.layout()
  edges.updateEdges()
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  sliders.cancel()
  clearTimeout(closeTimer)
})
</script>

<template>
  <div
    ref="scroller"
    class="scroller"
    :class="{ 'is-dragging': edges.dragging.value }"
    tabindex="0"
    role="region"
    :aria-label="t('timeline.region')"
    @scroll="onScroll"
    v-on="edges.dragHandlers"
  >
    <div ref="track" class="track" :style="{ width: `${layout.width}px` }">
      <TimelineLane
        v-for="(lane, i) in layout.lanes"
        :key="lane.id"
        :lane="lane"
        :top="i * LANE_STEP"
        :alt="lane.kind === 'education' && i % 2 === 1"
        :faded="openJob !== null"
        :slide="sliders.bind(`lane-${lane.id}`)"
        :aria-label="lane.ariaLabel"
        @click="openLane(lane, $event)"
      />

      <template v-for="(job, i) in layout.jobs" :key="job.id">
        <WorkBox
          :job="job"
          :open="openJob === i"
          :slide="sliders.bind(`job-${job.id}`)"
          :data-job="i"
          @mouseenter="openBox(i)"
          @mouseleave="closeSoon"
          @focusin="openBox(i)"
          @focusout="onFocusOut(i, $event)"
          @mousedown.prevent
          @pointerdown="onBoxPointerDown(i, $event)"
          @open-detail="openJobDetail(job, $event)"
        />
        <template v-if="openJob === i">
          <ProjectBox
            v-for="project in openLayout.projects"
            :key="project.id"
            :project="project"
            :slide="sliders.bind(`project-${project.id}`)"
            :data-job="i"
            @mouseenter="openBox(i)"
            @mouseleave="closeSoon"
            @focusin="openBox(i)"
            @focusout="onFocusOut(i, $event)"
            @click="openProject(project, i, $event)"
          />
        </template>
      </template>

      <TimelineAxis
        :lines="layout.lines"
        :ticks="ticks"
        :pills="layout.pills"
        :gaps="layout.gaps"
        :future-x="layout.futureX"
      />
    </div>
  </div>

  <EdgeScrollZone
    v-if="!edges.atStart.value"
    side="back"
    @start="edges.startScroll(-1)"
    @stop="edges.stopScroll"
    @step="edges.step(-1)"
  />
  <EdgeScrollZone
    v-if="!edges.atEnd.value"
    side="forward"
    @start="edges.startScroll(1)"
    @stop="edges.stopScroll"
    @step="edges.step(1)"
  />
</template>

<style scoped>
/* A horizontal scroller clips vertical overflow: top room for hover lift/glow,
   bottom room so the area under the axis is draggable */
.scroller {
  overflow-x: auto;
  overflow-y: hidden;
  padding-top: 28px;
  padding-bottom: 72px;
  outline-offset: -4px;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  scrollbar-width: none;
}

.scroller::-webkit-scrollbar {
  display: none;
}

.scroller.is-dragging {
  cursor: grabbing;
}

.track {
  position: relative;
  height: 372px;
}

/* Clickable affordance shared by lanes and project boxes (child roots) */
.tl-clickable {
  cursor: pointer;
}

.tl-clickable:hover,
.tl-clickable:focus-visible {
  filter: var(--glow-clickable);
  translate: 0 -2px;
}

.tl-clickable:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}
</style>
