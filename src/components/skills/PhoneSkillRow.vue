<script setup>
// Phone (≤ 700px): one marquee row of skill chips — docs/PHONE_PART3.md §3. The shared loop of
// useMarquee moves it (scrollLeft, so it can be swiped by hand too); the copies are aria-hidden and
// out of the Tab order. With reduced motion it's one copy, a plain swipe row.
import { computed, ref, watch } from 'vue'
import { useEventPopover } from '../../composables/useEventPopover.js'
import { useMarquee } from '../../composables/useMarquee.js'
import SkillChip from './SkillChip.vue'

const props = defineProps({
  skills: { type: Array, required: true },
  duration: { type: Number, required: true }, // seconds per loop
  reverse: { type: Boolean, default: false },
})

const { open } = useEventPopover()

const scroller = ref(null)
const list = ref(null)
const copyCount = ref(3) // three, so even a short row overflows a 700px screen by a whole set

const { reducedMotion } = useMarquee({
  scroller,
  list,
  copies: copyCount,
  duration: props.duration,
  reverse: props.reverse,
  // Its chip must stay put while the bottom sheet is open
  pausedBy: () => !!open.value && !!scroller.value?.contains(open.value.chip),
})
watch(reducedMotion, (reduced) => (copyCount.value = reduced ? 1 : 3), { immediate: true })

const copies = computed(() => Array.from({ length: copyCount.value }, (_, i) => i))
</script>

<template>
  <div ref="scroller" class="row" tabindex="-1">
    <ul ref="list" class="row__list">
      <template v-for="copy in copies" :key="copy">
        <li v-for="skill in skills" :key="skill.id" :aria-hidden="copy ? 'true' : undefined">
          <SkillChip class="chip--small" :skill="skill" :tabindex="copy ? -1 : undefined" />
        </li>
      </template>
    </ul>
  </div>
</template>

<style scoped>
/* Room above and below for the chip's lift and focus ring */
.row {
  padding: 4px 0 6px;
  overflow-x: auto;
  overflow-y: hidden;
  outline: none;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-x: contain;
}

.row::-webkit-scrollbar {
  display: none;
}

.row__list {
  margin: 0;
  padding: 0 0 0 20px;
  list-style: none;
  display: flex;
  width: max-content;
}

.row__list li {
  flex: 0 0 auto;
  margin-right: 8px;
}
</style>
