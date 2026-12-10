<script setup>
// One job on the work lane. Hover/focus listeners fall through from ExperienceTimeline.
defineProps({
  job: { type: Object, required: true }, // { x, w, org, orgName, logo, url, role, description, current }
  open: { type: Boolean, default: false },
  slide: { type: Object, required: true },
})
</script>

<template>
  <article
    :ref="slide.box"
    class="work"
    :class="{ 'is-open': open, 'is-current': job.current }"
    :style="{
      left: `${job.x}px`,
      width: `${job.w}px`,
      '--box-w': `${job.w}px`,
    }"
    tabindex="0"
  >
    <div :ref="slide.t" class="work__text">
      <p class="work__org">{{ job.org }}</p>
      <h3 class="work__role">{{ job.role }}</h3>
      <p class="work__desc">{{ job.description }}</p>
    </div>
    <a
      v-if="job.url"
      :ref="slide.l"
      class="work__logo work__logo--link"
      :href="job.url"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`${job.orgName} website (opens in a new tab)`"
    >
      <img v-if="job.logo" :src="job.logo" alt="" class="work__logo-img" />
      <span v-else aria-hidden="true">[Logo]</span>
    </a>
    <div v-else :ref="slide.l" class="work__logo">
      <img v-if="job.logo" :src="job.logo" :alt="`${job.orgName} logo`" class="work__logo-img" />
      <span v-else aria-hidden="true">[Logo]</span>
    </div>
  </article>
</template>

<style scoped>
.work {
  position: absolute;
  top: 160px;
  height: 132px;
  z-index: 1;
  overflow: hidden;
  border-radius: var(--radius-card);
  border: 1.5px solid var(--color-line);
  background: var(--color-surface);
  color: var(--color-ink);
  transition:
    top var(--dur-slow) ease,
    height var(--dur-slow) ease,
    box-shadow var(--dur-slow) ease;
}

/* Grows upward — the axis never moves */
.work.is-open {
  top: 64px;
  height: 228px;
  z-index: 3;
  box-shadow: var(--shadow-box-open);
}

.work.is-current {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-on-accent);
}

.work:focus-visible {
  outline-offset: 3px;
}

.work__text {
  position: absolute;
  left: 22px;
  top: 0;
  padding-top: 38px;
  max-width: min(480px, calc(100% - 180px)); /* room for the 112px logo tile */
}

.work__org {
  margin-bottom: 6px;
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  letter-spacing: 0.04em;
  opacity: 0.8;
}

.work__role {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-card-title);
  line-height: 1.1;
  letter-spacing: -0.01em;
}

/* Out of the title's flow so it can run beneath the logo (the tile ends 100px down, above it):
   the box's inner width minus 22px each side and however far the title has slid, at most 640px. */
.work__desc {
  position: absolute;
  left: 0;
  top: 100%;
  width: min(640px, calc(var(--box-w) - 47px - var(--slide, 0px)));
  margin-top: 22px;
  font-size: var(--fs-small);
  line-height: 1.55;
  opacity: 0;
  transition: opacity 0.25s ease 0.05s;
}

.work.is-open .work__desc {
  opacity: 1;
}

.work__logo {
  position: absolute;
  right: 22px;
  top: 28px;
  width: 112px;
  height: 72px;
  padding: 10px;
  border-radius: var(--radius-sm);
  /* No frame on white boxes; on the green (current) box the white tile keeps the logo readable */
  border: 1px solid transparent;
  background: var(--color-surface);
  color: var(--color-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
}

.work.is-current .work__logo {
  border-color: var(--color-surface);
}

.work__logo-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.work.is-current .work__logo--link {
  transition:
    box-shadow var(--dur) ease,
    border-color var(--dur) ease;
}

.work.is-current .work__logo--link:hover,
.work.is-current .work__logo--link:focus-visible {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-chip-hover);
}

.work.is-current .work__logo--link:focus-visible {
  outline-color: var(--color-on-accent);
}
</style>
