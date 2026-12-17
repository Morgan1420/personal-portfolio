// Seamless auto-scrolling for the projects carousel and the skills rows.
// All of them share one requestAnimationFrame loop; each pauses on its own.
import { computed, onBeforeUnmount, onMounted, ref, toValue, watch } from 'vue'
import { useDetailModal } from './useDetailModal.js'

const TOUCH_RESUME_DELAY = 1500

const moving = new Set()
let frame = 0

function tick() {
  for (const step of moving) step()
  frame = requestAnimationFrame(tick)
}

function start(step) {
  moving.add(step)
  if (!frame) frame = requestAnimationFrame(tick)
}

function stop(step) {
  moving.delete(step)
  if (moving.size === 0) {
    cancelAnimationFrame(frame)
    frame = 0
  }
}

/**
 * @param {object}   opts
 * @param {Ref}      opts.scroller  the element that scrolls
 * @param {Ref}      opts.list      the element whose children are the items, rendered `copies` times
 * @param {number|Ref|Function} opts.copies  how many times the set is rendered (may change)
 * @param {number}   opts.speed     px per frame
 * @param {number}   opts.duration  instead of speed: seconds for one whole set to go by (phone rows)
 * @param {boolean}  opts.reverse   true: content moves left → right
 * @param {Function} opts.pausedBy  extra reactive pause condition
 */
export function useMarquee({ scroller, list, copies = 2, speed, duration, reverse = false, pausedBy = () => false }) {
  const { detail } = useDetailModal()

  const hovering = ref(false)
  const focused = ref(false)
  const touching = ref(false)
  const onScreen = ref(false)
  const reducedMotion = ref(false)

  const running = computed(
    () =>
      !reducedMotion.value &&
      onScreen.value &&
      !hovering.value &&
      !focused.value &&
      !touching.value &&
      !detail.value &&
      !pausedBy(),
  )

  let position = 0 // scrollLeft may round: keep the exact value here

  function step() {
    const el = scroller.value
    const items = list.value?.children
    const perSet = items ? items.length / toValue(copies) : 0
    if (!el || !perSet) return
    const setWidth = items[perSet].offsetLeft - items[0].offsetLeft
    // Too few items to overflow by a whole set: a loop can't be seamless, so stay still
    if (el.scrollWidth - el.clientWidth < setWidth) return
    const pxPerFrame = duration ? setWidth / (duration * 60) : speed
    position += reverse ? -pxPerFrame : pxPerFrame
    if (position <= 0 && reverse) position += setWidth
    while (position >= setWidth) position -= setWidth
    el.scrollLeft = position
  }

  watch(running, (isRunning) => {
    if (!isRunning) {
      stop(step)
      return
    }
    position = scroller.value?.scrollLeft ?? 0 // the visitor may have scrolled by hand
    start(step)
  })

  // ---- Pause conditions ----
  const onPointerEnter = (event) => {
    if (event.pointerType === 'mouse') hovering.value = true
  }
  const onPointerLeave = () => {
    hovering.value = false
  }

  // Keyboard focus only: a mouse click also focuses the button, and the marquee
  // must not stay paused after the pointer has left
  const onFocusIn = (event) => {
    focused.value = event.target.matches(':focus-visible')
  }
  const onFocusOut = (event) => {
    if (!scroller.value?.contains(event.relatedTarget)) focused.value = false
  }

  let touchTimer = 0
  const onTouchStart = () => {
    clearTimeout(touchTimer)
    touching.value = true
  }
  const onTouchEnd = () => {
    touchTimer = setTimeout(() => (touching.value = false), TOUCH_RESUME_DELAY)
  }

  // ---- Lifecycle ----
  let observer
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  const onMotionChange = () => {
    reducedMotion.value = motionQuery.matches
  }
  const listeners = {
    pointerenter: onPointerEnter,
    pointerleave: onPointerLeave,
    focusin: onFocusIn,
    focusout: onFocusOut,
    touchstart: onTouchStart,
    touchend: onTouchEnd,
    touchcancel: onTouchEnd,
  }

  onMounted(() => {
    onMotionChange()
    motionQuery.addEventListener('change', onMotionChange)
    for (const [name, listener] of Object.entries(listeners)) {
      scroller.value.addEventListener(name, listener, { passive: true })
    }
    observer = new IntersectionObserver(([entry]) => {
      onScreen.value = entry.isIntersecting
    })
    observer.observe(scroller.value)
  })

  onBeforeUnmount(() => {
    stop(step)
    clearTimeout(touchTimer)
    observer?.disconnect()
    motionQuery.removeEventListener('change', onMotionChange)
  })

  return { focused, reducedMotion }
}
