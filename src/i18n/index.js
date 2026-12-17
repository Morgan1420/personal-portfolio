// Translations — docs/TRANSLATING.md.
// The page is built in one language per load ("locale"): switching between translated
// languages reloads the page (useLanguage.js), so everything here is plain, non-reactive code.
import languagesData from '../assets/JSONs/languages.json'

const uiFiles = import.meta.glob('../locales/*/ui.json', { eager: true, import: 'default' })
const messages = Object.fromEntries(
  Object.entries(uiFiles).map(([path, value]) => [path.split('/').at(-2), value]),
)

const LANGUAGE_IDS = (languagesData.languages ?? []).map((lang) => lang.id)

/** A language is translated when src/locales/<id>/ui.json exists. Others show English. */
export const isTranslated = (id) => id in messages

// ---- Storage (private browsing can throw) ----
export function readStorage(storage, key) {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(storage, key, value) {
  try {
    storage.setItem(key, value)
  } catch {
    // not remembered: harmless
  }
}

export const STORAGE_KEY = 'lang'
const valid = (id) => (LANGUAGE_IDS.includes(id) ? id : null)

function fromBrowser() {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const id = valid(String(tag).toLowerCase().split('-')[0])
    if (id) return id
  }
  return null
}

const fromUrl = valid(new URLSearchParams(window.location.search).get('lang'))

/** The visitor's language: ?lang= link → their saved choice → browser language → English. */
export const initialLanguage =
  fromUrl ?? valid(readStorage(localStorage, STORAGE_KEY)) ?? fromBrowser() ?? 'en'

// A shared ?lang= link also becomes the visitor's choice
if (fromUrl) writeStorage(localStorage, STORAGE_KEY, fromUrl)

/** The language the page is written in: the visitor's if translated, else English. */
export const locale = isTranslated(initialLanguage) ? initialLanguage : 'en'

document.documentElement.lang = locale

// ---- Messages ----
const lookup = (lang, key) => key.split('.').reduce((node, part) => node?.[part], messages[lang])

/** The raw value of a key (string, array or plural object), with English as the fallback. */
export function message(key) {
  const own = lookup(locale, key)
  if (own !== undefined && own !== '' && own !== null) return own
  const english = lookup('en', key)
  if (english === undefined && import.meta.env.DEV) console.warn(`[i18n] missing key "${key}"`)
  return english ?? key
}

const plurals = new Intl.PluralRules(locale)

/**
 * Translated text. Placeholders like {name} are filled from params.
 * A key whose value is { "one": "…", "other": "…" } picks the form for params.n.
 */
export function t(key, params = {}) {
  let value = message(key)
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    value = value[plurals.select(params.n ?? 0)] ?? value.other ?? ''
  }
  return String(value).replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match))
}

// Title and description of the page itself
document.title = t('meta.title')
document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
