// The one pop-over shared by all achievement chips — docs/ACHIEVEMENTS_SECTION.md §5.
import { nextTick, shallowRef } from 'vue'

const WIDTH = 300
const MARGIN = 16 // kept clear of the viewport edges
const GAP = 12 // between chip and pop-over
const ARROW_INSET = 22
const FADE = 48 // right-edge fade of the chip strips
const HIDE_DELAY = 140
const SETTLE = 200 // scrolling this soon after keyboard focus is the browser revealing the chip
const TAP_BLUR = 300

const open = shallowRef(null) // { item, chip, left, top, arrow, below }
const element = shallowRef(null)

let hideTimer = 0
let settleUntil = 0
let ignoreBlurUntil = 0
let overPopover = false
let restoringFocus = false

function position(chip, height = 0) {
  const rect = chip.getBoundingClientRect()
  const centre = rect.left + rect.width / 2
  const viewport = document.documentElement.clientWidth
  const left = Math.min(Math.max(centre, MARGIN + WIDTH / 2), viewport - MARGIN - WIDTH / 2)
  const roomAbove = rect.top - GAP
  const roomBelow = window.innerHeight - rect.bottom - GAP
  const below = height > 0 && roomAbove - height < MARGIN && roomBelow > roomAbove
  return {
    left,
    top: below ? rect.bottom + GAP : roomAbove,
    below,
    arrow: Math.min(Math.max(centre - left + WIDTH / 2, ARROW_INSET), WIDTH - ARROW_INSET),
  }
}

function place() {
  if (!open.value) return
  const { item, chip } = open.value
  open.value = { item, chip, ...position(chip, element.value?.offsetHeight) }
}

function cancelHide() {
  clearTimeout(hideTimer)
}

function close() {
  cancelHide()
  if (!open.value) return
  const { chip } = open.value
  if (element.value?.contains(document.activeElement)) {
    restoringFocus = true
    chip.focus({ preventScroll: true })
    restoringFocus = false
  }
  open.value = null
  overPopover = false
  removeListeners()
}

function scheduleHide() {
  cancelHide()
  hideTimer = setTimeout(close, HIDE_DELAY)
}

async function show(item, chip) {
  cancelHide()
  if (!open.value) addListeners()
  if (open.value?.chip === chip) return
  overPopover = false
  open.value = { item, chip, ...position(chip) }
  await nextTick()
  place() // now the height is known: flip below the chip if it doesn't fit above
}

// ---- Global closers, only while open ----
function onScroll(event) {
  const target = event.target
  const isPage = target === document || target === document.documentElement
  const isOwnRow = target === open.value?.chip.closest('[data-event-strip]')
  if (!isPage && !isOwnRow) return // the projects carousel scrolls constantly
  if (performance.now() < settleUntil) {
    settleUntil = performance.now() + SETTLE
    place()
    return
  }
  close()
}

function onKeydown(event) {
  if (event.key === 'Escape') close()
}

function onPointerdown(event) {
  const target = event.target
  if (element.value?.contains(target) || target.closest?.('[data-event-chip]')) return
  close()
}

function addListeners() {
  window.addEventListener('scroll', onScroll, { capture: true, passive: true })
  window.addEventListener('resize', close)
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onPointerdown)
}

function removeListeners() {
  window.removeEventListener('scroll', onScroll, { capture: true })
  window.removeEventListener('resize', close)
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onPointerdown)
}

// ---- Chip ----
/** The browser leaves a focused chip alone if it fits the strip, even when it sits under the right-edge fade. */
function revealFromFade(chip) {
  const strip = chip.closest('[data-event-strip]')
  const hidden = chip.getBoundingClientRect().right - (strip.getBoundingClientRect().right - FADE)
  if (hidden > 0) strip.scrollLeft += hidden
}

// Hover is mouse only and focus keyboard only: on touch a tap also fires both,
// and they would open the pop-over just for the click to toggle it shut.
function chipHandlers(item) {
  return {
    pointerenter(event) {
      if (event.pointerType === 'mouse') show(item, event.currentTarget)
    },
    pointerleave(event) {
      if (event.pointerType === 'mouse') scheduleHide()
    },
    focus(event) {
      if (restoringFocus || !event.currentTarget.matches(':focus-visible')) return
      settleUntil = performance.now() + SETTLE
      revealFromFade(event.currentTarget)
      show(item, event.currentTarget)
    },
    blur() {
      if (!overPopover && performance.now() > ignoreBlurUntil) scheduleHide()
    },
    click(event) {
      if (open.value?.chip === event.currentTarget) close()
      else show(item, event.currentTarget)
    },
    // The pop-over lives outside the tab order: Tab steps into its link, then on to the next chip
    keydown(event) {
      if (event.key !== 'Tab' || event.shiftKey || open.value?.chip !== event.currentTarget) return
      const link = element.value?.querySelector('a')
      if (!link) return
      event.preventDefault()
      link.focus({ preventScroll: true })
    },
  }
}

// ---- Pop-over ----
const popoverHandlers = {
  pointerenter() {
    overPopover = true
    cancelHide()
  },
  pointerleave(event) {
    overPopover = false
    if (event.pointerType === 'mouse') scheduleHide()
  },
  // A tap inside takes focus off the chip just after the pointer has left: that blur mustn't close it
  pointerup() {
    ignoreBlurUntil = performance.now() + TAP_BLUR
  },
  focusin: cancelHide,
  focusout(event) {
    if (event.relatedTarget !== open.value?.chip && !overPopover) scheduleHide()
  },
}

function onLinkKeydown(event) {
  if (event.key !== 'Tab' || !open.value) return
  // Back on the chip: Shift+Tab stops there, Tab carries on from it to the next one
  if (event.shiftKey) event.preventDefault()
  open.value.chip.focus({ preventScroll: true })
}

export function useEventPopover() {
  return { open, element, chipHandlers, popoverHandlers, onLinkKeydown }
}
