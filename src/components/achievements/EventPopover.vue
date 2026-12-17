<script setup>
// Teleported to <body>: the chip rows clip vertically. Shared by achievement and
// skill chips — ACHIEVEMENTS_SECTION.md §5, SKILLS_SECTION.md §4.
// On phone (≤ 700px) the same content is a small bottom sheet with a close button — docs/PHONE_PART3.md.
import { t } from '../../i18n/index.js'
import { ref, watch } from 'vue'
import { useDetailModal } from '../../composables/useDetailModal.js'
import { useEventPopover } from '../../composables/useEventPopover.js'
import { isPhone } from '../../composables/usePhone.js'

const { open, element, popoverHandlers, close } = useEventPopover()
const { openProject, openEducation, openExperience } = useDetailModal()

// Inside an open pop-up this switches its content in place (useDetailModal).
function openUse(use, event) {
  // The row is about to disappear, so focus comes back to the chip when the pop-up closes
  const focus = { trigger: event.currentTarget, fallback: open.value.chip }
  if (use.educationId) openEducation(use.educationId, focus)
  else if (use.experienceId) openExperience(use.experienceId, focus)
  else openProject(use.projectId, focus)
  close()
}

const imageFailed = ref(false)
watch(
  () => open.value?.item,
  () => (imageFailed.value = false),
)
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      :key="open.item.id"
      :ref="(el) => (element = el)"
      id="event-popover"
      class="popover"
      :class="{ 'popover--below': open.below }"
      role="tooltip"
      :style="isPhone ? undefined : { left: `${open.left}px`, top: `${open.top}px`, '--arrow-x': `${open.arrow}px` }"
      v-on="popoverHandlers"
    >
      <button v-if="isPhone" type="button" class="popover__close" :aria-label="t('detail.close')" @click="close()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
      <span v-if="open.item.image && !imageFailed" class="popover__image">
        <img :src="open.item.image" :alt="open.item.imageAlt || ''" :style="{ objectPosition: open.item.focus }" @error="imageFailed = true" />
      </span>

      <div class="popover__pills">
        <span v-if="open.item.won" class="pill pill--won">★ {{ open.item.result }}</span>
        <span class="pill pill--type">{{ open.item.type }}</span>
      </div>

      <div class="popover__heading">
        <strong class="popover__name">{{ open.item.name }}</strong>
        <span v-if="open.item.years" class="popover__meta">{{ open.item.years }}</span>
      </div>

      <p v-if="open.item.meta" class="popover__meta">{{ open.item.meta }}</p>
      <p v-if="open.item.description" class="popover__description">{{ open.item.description }}</p>

      <ul v-if="open.item.editions.length" class="popover__editions">
        <li v-for="edition in open.item.editions" :key="edition.year" class="edition" :class="{ 'edition--won': edition.won }">
          {{ edition.label }}
        </li>
      </ul>

      <div v-if="open.item.uses?.length" class="popover__uses">
        <button v-for="use in open.item.uses" :key="use.key" type="button" class="use" @click="openUse(use, $event)">
          <span>{{ use.title }}</span>
          <span class="use__org">{{ use.org }} →</span>
        </button>
      </div>

      <a v-if="open.item.url" class="popover__link" :href="open.item.url" target="_blank" rel="noopener">{{ t('achievements.website') }} ↗</a>

      <span class="popover__arrow" aria-hidden="true"></span>
    </div>
  </Teleport>
</template>

<style scoped>
.popover {
  position: fixed;
  z-index: 110; /* above the project / education pop-up (100) */
  width: 300px;
  padding: 18px 20px;
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  color: var(--color-ink);
  box-shadow: var(--shadow-popover);
  display: flex;
  flex-direction: column;
  gap: 8px;
  --rise-to: -100%;
  transform: translate(-50%, var(--rise-to));
  animation: rise 0.18s ease both;
}

.popover--below {
  --rise-to: 0%;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translate(-50%, calc(var(--rise-to) + 6px));
  }
  to {
    opacity: 1;
    transform: translate(-50%, var(--rise-to));
  }
}

.popover__image {
  display: block;
  margin: -18px -20px 6px;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  background: var(--color-tint);
}

.popover__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.popover__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.pill {
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.pill--won {
  background: var(--color-gold-bg);
  border: 1px solid var(--color-gold);
  color: var(--color-gold-text);
  font-weight: 700;
}

.pill--type {
  background: var(--color-tint);
  color: var(--color-accent);
}

.popover__heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.popover__name {
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 1.15;
}

.popover__meta {
  flex: 0 0 auto;
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  color: var(--color-muted);
}

.popover__description {
  font-size: var(--fs-caption);
  line-height: 1.5;
  color: var(--color-ink-2);
}

.popover__editions {
  margin: 2px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.edition {
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-line);
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  color: var(--color-ink-2);
}

.edition--won {
  background: var(--color-gold-bg);
  border-color: var(--color-gold);
  color: var(--color-gold-text);
}

.popover__uses {
  margin: 2px -8px 0;
  padding-top: 6px;
  border-top: 1px solid var(--color-line);
  display: flex;
  flex-direction: column;
}

.use {
  min-height: 44px;
  margin: 0;
  padding: 0 8px;
  border: none;
  border-radius: var(--radius-xxs);
  background: transparent;
  color: var(--color-ink);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: var(--fs-caption);
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--dur-fast) ease;
}

.use:hover,
.use:focus-visible {
  background: var(--color-tint);
}

.use:focus-visible {
  outline-offset: -2px; /* the row is as wide as the pop-over allows */
}

.use__org {
  flex: 0 0 auto;
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  font-weight: 400;
  color: var(--color-muted);
}

.popover__link {
  align-self: flex-start;
  min-height: 44px;
  margin-block: -6px -10px; /* a 44px target that looks like a text line */
  display: inline-flex;
  align-items: center;
  font-weight: 600;
  font-size: var(--fs-caption);
}

.popover__arrow {
  position: absolute;
  left: var(--arrow-x);
  bottom: -7px;
  width: 14px;
  height: 14px;
  margin-left: -7px;
  background: var(--color-bg);
  border-radius: 2px;
  transform: rotate(45deg);
}

.popover--below .popover__arrow {
  bottom: auto;
  top: -7px;
}

.popover__close {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 1;
  width: 44px;
  height: 44px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--color-bg);
  color: var(--color-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* ---- Phone (≤ 700px): small bottom sheet — docs/PHONE_PART3.md ---- */
@media (max-width: 700px) {
  .popover {
    left: 0;
    right: 0;
    top: auto;
    bottom: 0;
    width: auto;
    max-height: 75vh;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 18px 20px calc(24px + env(safe-area-inset-bottom));
    border-radius: 20px 20px 0 0;
    transform: none;
    animation: sheet 0.22s ease both;
  }

  /* Room for the close button next to the first line */
  .popover__pills {
    padding-right: 44px;
  }

  .popover__image + .popover__pills {
    padding-right: 0;
  }

  .popover__arrow {
    display: none;
  }
}

@keyframes sheet {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@media (max-width: 700px) and (prefers-reduced-motion: reduce) {
  .popover {
    animation: none;
  }
}
</style>
