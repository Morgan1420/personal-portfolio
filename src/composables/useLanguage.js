// Languages: one list for the navbar menu and the About box, the chosen language,
// and the "my German / Lithuanian is limited" notice — docs/LANGUAGES.md.
// Copy is English-only for now: the choice is remembered but doesn't translate anything yet.
import { readonly, ref } from 'vue'
import data from '../assets/JSONs/languages.json'

const STORAGE_KEY = 'lang'
const NOTICE_KEY = (id) => `lang-notice:${id}`
const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

/** Menu order (EN, CA, ES, DE, LT). */
export const languages = data.languages ?? []
const byId = new Map(languages.map((lang) => [lang.id, lang]))
export const languageById = (id) => byId.get(id) ?? null

/** About order (CA, ES, EN, DE, LT). */
export const aboutLanguages = (data.aboutOrder ?? []).map(languageById).filter(Boolean)

export const cefrNote = (level) => data.cefrNotes?.[level] ?? ''
export const cefrLevels = CEFR

/** Native or C1+ counts as a strong language (bold in About). */
export const isStrong = (level) => level === 'Native' || level === 'C1' || level === 'C2'

/** How many of the six CEFR segments are filled (Native fills all six). */
export const cefrFill = (level) => (level === 'Native' ? CEFR.length : CEFR.indexOf(level) + 1)

/** English line under the notice, with {language} and {level} filled in. */
export const noticeEnglish = (lang) =>
  String(data.noticeEnglish ?? '')
    .replaceAll('{language}', lang.en)
    .replaceAll('{level}', lang.level)

// ---- Storage (private browsing can throw) ----
function read(storage, key) {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

function write(storage, key, value) {
  try {
    storage.setItem(key, value)
  } catch {
    // not remembered: harmless
  }
}

// ---- State ----
const saved = read(localStorage, STORAGE_KEY)
const current = ref(languageById(saved) ? saved : 'en')
const notice = ref(null) // the language whose notice is open
let returnFocusTo = null

/** Opens the notice for this language if it has one and it hasn't been shown this visit. */
function maybeShowNotice(id, focusTarget) {
  const lang = languageById(id)
  if (!lang?.notice || read(sessionStorage, NOTICE_KEY(id))) return
  write(sessionStorage, NOTICE_KEY(id), '1')
  returnFocusTo = focusTarget ?? null
  notice.value = lang
}

function setLanguage(id, { returnFocus } = {}) {
  if (!languageById(id)) return
  current.value = id
  write(localStorage, STORAGE_KEY, id)
  maybeShowNotice(id, returnFocus)
}

/** Closes the notice; toEnglish also switches the site to English. Focus goes back to the language button. */
function closeNotice({ toEnglish = false } = {}) {
  if (!notice.value) return
  notice.value = null
  if (toEnglish) setLanguage('en')
  const target = returnFocusTo ?? document.querySelector('[data-language-trigger]')
  returnFocusTo = null
  target?.focus()
}

/** On page load: a saved DE / LT shows its notice too (once per visit). */
let started = false
function startLanguage() {
  if (started) return
  started = true
  maybeShowNotice(current.value)
}

if (import.meta.env.DEV) {
  for (const id of data.aboutOrder ?? []) {
    if (!byId.has(id)) console.warn(`[languages] aboutOrder: unknown id "${id}"`)
  }
  for (const lang of languages) {
    if (lang.level !== 'Native' && !CEFR.includes(lang.level)) {
      console.warn(`[languages] ${lang.id}: level must be "Native" or A1–C2, got "${lang.level}"`)
    }
  }
}

export function useLanguage() {
  return {
    current: readonly(current),
    notice: readonly(notice),
    setLanguage,
    closeNotice,
    startLanguage,
  }
}
