// Shared state for the project / education / experience pop-up: open, switch, close, and the
// #project/<id> · #education/<id> · #experience/<id> history. Closing is two-phase: close() flags it,
// DetailModal animates, then calls finishClose().
// On phone (≤ 700px) the pop-ups aren't designed yet: opening one shows a "use a computer" notice instead
// (PhoneOnlyNotice.vue), for buttons and #project/<id>-style links alike.
import { readonly, ref } from 'vue'
import { educationById } from './useEducation.js'
import { experienceById, projectById } from './useProjects.js'

const KINDS = {
  Project: { prefix: '#project/', exists: projectById },
  Education: { prefix: '#education/', exists: educationById },
  Experience: { prefix: '#experience/', exists: experienceById },
}

const detail = ref(null) // { kind: 'Project' | 'Education' | 'Experience', id }
const closing = ref(false)

let origin = null // rect of the clicked element; null = no FLIP (direct link, or switched content)
let returnFocusTo = null
let pushedEntry = false // true: our history entry is on the stack, so closing goes back
let ignoreNextPop = false

const phoneQuery = window.matchMedia('(max-width: 700px)')
const phoneNotice = ref(null) // { trigger } while the notice is shown

/** On phone: show the notice instead of a pop-up. Returns true if it did. */
function blockOnPhone(focus) {
  if (!phoneQuery.matches) return false
  phoneNotice.value = { trigger: focus?.trigger ?? document.activeElement }
  return true
}

function closePhoneNotice() {
  const trigger = phoneNotice.value?.trigger
  phoneNotice.value = null
  if (trigger?.isConnected && trigger !== document.body) trigger.focus({ preventScroll: true })
}

const exists = (kind, id) => !!KINDS[kind]?.exists(id)
const hashOf = (kind, id) => `${KINDS[kind].prefix}${encodeURIComponent(id)}`

/** { kind, id } from the URL hash, or null. */
function fromHash() {
  const { hash } = window.location
  for (const [kind, { prefix }] of Object.entries(KINDS)) {
    if (!hash.startsWith(prefix)) continue
    const id = decodeURIComponent(hash.slice(prefix.length))
    return exists(kind, id) ? { kind, id } : null
  }
  return null
}

// While open, the browser must not restore scroll on Back: the pop-up's entries are not page positions
function setScrollRestoration(mode) {
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = mode
}

function show(entry, { trigger, fallback } = {}) {
  origin = trigger?.getBoundingClientRect() ?? null
  // Pass the trigger explicitly: some browsers (Safari, Firefox on macOS) don't focus a
  // button on click, so document.activeElement would be <body>.
  returnFocusTo = { trigger: trigger ?? document.activeElement, fallback }
  setScrollRestoration('manual')
  detail.value = entry
}

/** Swap the content of an open pop-up in place. Closing after this fades instead of flying back. */
function switchDetail(kind, id) {
  if (!exists(kind, id)) return
  window.history.replaceState(window.history.state, '', hashOf(kind, id))
  origin = null
  detail.value = { kind, id }
}

/**
 * Opens a pop-up, or switches the open one in place (e.g. from a skill pop-over inside it).
 * @param focus { trigger: element that opened it, fallback: focus target if the trigger is gone by then }
 */
function open(kind, id, focus) {
  if (!exists(kind, id)) return
  if (detail.value && !closing.value) {
    switchDetail(kind, id)
    return
  }
  if (blockOnPhone(focus)) return
  window.history.pushState({ detailModal: true }, '', hashOf(kind, id))
  pushedEntry = true
  show({ kind, id }, focus)
}

const openProject = (id, focus) => open('Project', id, focus)
const openEducation = (id, focus) => open('Education', id, focus)
const switchTo = (id) => switchDetail('Project', id)
const switchToEducation = (id) => switchDetail('Education', id)
const openExperience = (id, focus) => open('Experience', id, focus)
const switchToExperience = (id) => switchDetail('Experience', id)

function close() {
  if (!detail.value || closing.value) return
  if (pushedEntry) {
    pushedEntry = false
    ignoreNextPop = true
    window.history.back()
  } else {
    // Opened from a direct link: nothing of ours to go back to
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }
  closing.value = true
}

function finishClose() {
  detail.value = null
  closing.value = false
  origin = null
  if (!ignoreNextPop) setScrollRestoration('auto')
  const { trigger, fallback } = returnFocusTo ?? {}
  returnFocusTo = null
  const usable = (el) => el?.isConnected && el !== document.body
  const target = usable(trigger) ? trigger : (fallback ?? document.querySelector('#experience [role="region"]'))
  target?.focus?.({ preventScroll: true })
}

function openFromHash() {
  const entry = fromHash()
  if (!entry) return
  if (phoneQuery.matches) {
    // A shared or remembered #project/<id> link on a phone: drop the hash, show the notice
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    blockOnPhone()
    return
  }
  pushedEntry = window.history.state?.detailModal === true
  show(entry)
  origin = null
  returnFocusTo = null
}

function onPopState() {
  if (ignoreNextPop) {
    ignoreNextPop = false
    if (!detail.value) setScrollRestoration('auto')
    return
  }
  if (!detail.value) {
    openFromHash()
    return
  }
  const entry = fromHash()
  if (entry) {
    if (entry.kind !== detail.value.kind || entry.id !== detail.value.id) {
      origin = null
      detail.value = entry
    }
  } else if (!closing.value) {
    // Browser Back: the entry is already gone
    pushedEntry = false
    closing.value = true
  }
}

/** Call once from the modal: listens to Back/Forward and honours #project/<id> and #education/<id> on load. */
function startHistorySync() {
  window.addEventListener('popstate', onPopState)
  openFromHash()
}

function stopHistorySync() {
  window.removeEventListener('popstate', onPopState)
}

export function useDetailModal() {
  return {
    detail: readonly(detail),
    closing: readonly(closing),
    getOrigin: () => origin,
    openProject,
    openEducation,
    switchTo,
    switchToEducation,
    openExperience,
    switchToExperience,
    close,
    finishClose,
    phoneNotice: readonly(phoneNotice),
    closePhoneNotice,
    startHistorySync,
    stopHistorySync,
  }
}
