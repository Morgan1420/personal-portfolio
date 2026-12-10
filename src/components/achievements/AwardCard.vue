<script setup>
// Award card: an invisible ghost sets the slot's height, so the visible card can
// grow over the rows below without moving anything — ACHIEVEMENTS_SECTION.md §3.
import { computed, ref } from 'vue'
import IconTrophy from '../ui/icons/IconTrophy.vue'

const props = defineProps({
  award: { type: Object, required: true },
})

// A path that doesn't resolve behaves as "no image": there is nothing to unroll
const imageFailed = ref(false)
const hasImage = computed(() => !!props.award.image && !imageFailed.value)

function onImageError() {
  imageFailed.value = true
  if (import.meta.env.DEV) console.warn(`[achievements] ${props.award.id}: image not found "${props.award.image}"`)
}
</script>

<template>
  <div class="slot">
    <div class="ghost" aria-hidden="true">
      <div class="text">
        <p v-if="award.kicker" class="kicker">{{ award.kicker }}</p>
        <p class="title">{{ award.event }}</p>
        <p v-if="award.description" class="description">{{ award.description }}</p>
      </div>
    </div>

    <article class="card" :class="{ 'card--unroll': hasImage }" tabindex="0" :aria-label="award.ariaLabel">
      <template v-if="hasImage">
        <img class="blur" :src="award.image" alt="" aria-hidden="true" :style="{ objectPosition: award.focus }" @error="onImageError" />
        <span class="veil" aria-hidden="true"></span>
        <div class="media">
          <img :src="award.image" :alt="award.imageAlt" :style="{ objectPosition: award.focus }" />
        </div>
      </template>

      <div class="text">
        <span class="badge" aria-hidden="true"><IconTrophy /></span>
        <p v-if="award.kicker" class="kicker">{{ award.kicker }}</p>
        <h3 class="title">{{ award.event }}</h3>
        <p v-if="award.description" class="description">{{ award.description }}</p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.slot {
  position: relative;
}

.ghost {
  visibility: hidden;
  border: 1.5px solid transparent; /* same text width as the card */
}

.card {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  z-index: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  isolation: isolate;
  background: var(--color-bg);
  color: var(--color-ink);
  border-radius: var(--radius-card);
  border: 1.5px solid transparent;
  transition:
    height 0.5s var(--ease-out),
    box-shadow 0.35s ease,
    border-color 0.35s ease,
    z-index 0s linear 0.5s; /* stays on top until it has collapsed */
}

.card:hover,
.card:focus-visible {
  z-index: 5;
  border-color: var(--color-gold);
  box-shadow: var(--shadow-award-hover);
  transition:
    height 0.5s var(--ease-out),
    box-shadow 0.35s ease,
    border-color 0.35s ease,
    z-index 0s;
}

.card:focus-visible {
  outline-color: var(--color-on-accent);
}

.card--unroll:hover,
.card--unroll:focus-visible {
  height: 200%;
}

/* Blurred photo behind the text, under a cream veil */
.blur {
  position: absolute;
  z-index: -2;
  top: -24px;
  left: -24px;
  width: calc(100% + 48px);
  height: calc(100% + 48px);
  max-width: none;
  object-fit: cover;
  filter: blur(8px) saturate(1.1);
}

.veil {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--color-veil);
}

.blur,
.veil {
  transition: opacity 0.35s ease;
}

.card--unroll:hover .blur,
.card--unroll:hover .veil,
.card--unroll:focus-visible .blur,
.card--unroll:focus-visible .veil {
  opacity: 0;
}

/* Sharp photo: no height at rest, the top half once unrolled.
   A fixed share, not flex: 1, so a card with less text than its neighbours shows no photo at rest. */
.media {
  position: relative;
  flex: 0 0 auto;
  height: 0;
  overflow: hidden;
  transition: height 0.5s var(--ease-out);
}

.card--unroll:hover .media,
.card--unroll:focus-visible .media {
  height: 50%;
}

.media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.text {
  position: relative;
  flex: 0 0 auto;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.badge {
  position: absolute;
  top: 22px;
  right: 22px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-gold);
  color: var(--color-gold-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-award-badge);
  transition: transform 0.4s var(--ease-spring);
}

.card:hover .badge,
.card:focus-visible .badge {
  transform: rotate(-12deg) scale(1.1);
}

.kicker {
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-gold-dark);
}

.title {
  padding-right: 48px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 30px;
  line-height: 1.1;
}

.description {
  font-size: var(--fs-small);
  color: var(--color-ink-2);
}
</style>
