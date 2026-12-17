// Languages: one list for the navbar menu and the About box, the chosen language,
// and the "my German / Lithuanian is limited" notice — docs/LANGUAGES.md, docs/TRANSLATING.md.
// The page is built in one language per load: switching to a language with other texts reloads it.
import { readonly, ref } from 'vue'
import { languagesData as data } from '../i18n/content.js'
import { STORAGE_KEY, initialLanguage, isTranslated, locale, readStorage as read, t, writeStorage as write } from '../i18n/index.js'

const SCROLL_KEY = 'lang-scroll'
const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

/** Menu order (EN, CA, ES, DE, LT). */
export const languages = data.languages ?? []
const byId = new Map(languages.map((lang) => [lang.id, lang]))
export const languageById = (id) => byId.get(id) ?? null

/** About order (CA, ES, EN, DE, LT). */
export const aboutLanguages = (data.aboutOrder ?? []).map(languageById).filter(Boolean)

export const cefrNote = (level) => data.cefrNotes?.[level] ?? ''
export const cefrLevels = CEFR

/** The level as shown: "Native" in the page's language (language.native, capitalised), CEFR levels as they are. */
export function levelLabel(level) {
  if (level !== 'Native') return level
  const word = t('language.native')
  return word.charAt(0).toLocaleUpperCase() + word.slice(1)
}

/** Native or C1+ counts as a strong language (bold in About). */
export const isStrong = (level) => level === 'Native' || level === 'C1' || level === 'C2'

/** How many of the six CEFR segments are filled (Native fills all six). */
export const cefrFill = (level) => (level === 'Native' ? CEFR.length : CEFR.indexOf(level) + 1)

/** English line under the notice, with {language} and {level} filled in. */
export const noticeEnglish = (lang) =>
  String(data.noticeEnglish ?? '')
    .replaceAll('{language}', lang.en)
    .replaceAll('{level}', lang.level)

// ---- State ----
const current = ref(initialLanguage)
const notice = ref(null) // the language whose notice is open
let returnFocusTo = null

/** Opens the notice for this language if it has one — every time (closing it goes back to English). */
function maybeShowNotice(id, focusTarget) {
  const lang = languageById(id)
  if (!lang?.notice) return
  returnFocusTo = focusTarget ?? null
  notice.value = lang
}

/** The address with ?lang=<id> (none for English), keeping the path and any #pop-up. */
function urlFor(id) {
  const url = new URL(window.location.href)
  if (id === 'en') url.searchParams.delete('lang')
  else url.searchParams.set('lang', id)
  return url.href
}

function setLanguage(id, { returnFocus } = {}) {
  if (!languageById(id)) return
  write(localStorage, STORAGE_KEY, id)
  const pageLanguage = isTranslated(id) ? id : 'en'
  if (pageLanguage !== locale) {
    // Other texts: load the page again in that language, at the same place. Its notice shows on load.
    write(sessionStorage, SCROLL_KEY, String(Math.round(window.scrollY)))
    window.location.replace(urlFor(id))
    return
  }
  current.value = id
  window.history.replaceState(window.history.state, '', urlFor(id))
  maybeShowNotice(id, returnFocus)
}

/** After a language switch: back to where the visitor was. Call once the page has laid out. */
function restoreScroll() {
  const y = Number(read(sessionStorage, SCROLL_KEY))
  if (!y) return
  try {
    sessionStorage.removeItem(SCROLL_KEY)
  } catch {
    // nothing to clean up
  }
  window.scrollTo({ top: y, behavior: 'instant' })
}

/**
 * Closes the notice and goes back to English — its one button, Esc and the backdrop all do this
 * (German / Lithuanian aren't translated yet). Focus goes back to the language button.
 */
function closeNotice() {
  if (!notice.value) return
  notice.value = null
  setLanguage('en')
  // The desktop language button or, on phone, the menu button: whichever is shown
  const target = returnFocusTo ?? [...document.querySelectorAll('[data-language-trigger]')].find((el) => el.offsetParent !== null)
  returnFocusTo = null
  target?.focus()
}

/** On page load: a DE / LT page (?lang= link, browser language) shows its notice too. */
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
    restoreScroll,
  }
}
