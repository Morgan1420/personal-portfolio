<script setup>
// One row of chips. The set is rendered 4 times: only the first copy is
// reachable by keyboard and screen readers — SKILLS_SECTION.md §2.
import { ref } from 'vue'
import { useEventPopover } from '../../composables/useEventPopover.js'
import { useMarquee } from '../../composables/useMarquee.js'
import SkillChip from './SkillChip.vue'

const COPIES = [0, 1, 2, 3]

const props = defineProps({
  skills: { type: Array, required: true },
  speed: { type: Number, required: true },
  reverse: { type: Boolean, default: false },
})

const { open } = useEventPopover()

const scroller = ref(null)
const list = ref(null)

useMarquee({
  scroller,
  list,
  copies: COPIES.length,
  speed: props.speed,
  reverse: props.reverse,
  // A chip must not slide out from under its pop-over, even once the pointer has moved onto it
  pausedBy: () => !!open.value && !!scroller.value?.contains(open.value.chip),
})
</script>

<template>
  <div ref="scroller" class="row" tabindex="-1">
    <ul ref="list" class="row__list">
      <template v-for="copy in COPIES" :key="copy">
        <li v-for="skill in skills" :key="skill.id" :aria-hidden="copy ? 'true' : undefined">
          <SkillChip :skill="skill" :tabindex="copy ? -1 : undefined" />
        </li>
      </template>
    </ul>
  </div>
</template>

<style scoped>
/* Room for the chip's lift, focus ring and shadow, which the row would otherwise clip.
   The negative margins in SkillsSection keep the visible spacing at 4 + 12 + 4. */
.row {
  padding: 6px 0 26px;
  overflow-x: auto;
  overflow-y: hidden;
  outline: none;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 64px, #000 calc(100% - 64px), transparent);
  mask-image: linear-gradient(to right, transparent, #000 64px, #000 calc(100% - 64px), transparent);
}

.row::-webkit-scrollbar {
  display: none;
}

/* The focused chip may sit under the fade, and at the very start the row can't scroll it clear */
.row:has(:focus-visible) {
  -webkit-mask-image: none;
  mask-image: none;
}

.row__list {
  margin: 0;
  padding: 0 24px;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 10px;
  width: max-content;
}
</style>
