// Keeps the translation files in step with the English ones — docs/TRANSLATING.md.
//
//   npm run i18n              update every language in src/locales/ and report what's still English
//   npm run i18n -- --list    …and list each text that is still English
//   npm run i18n -- --add de  start a new language (copies of the English texts to translate)
//
// For each language it writes src/locales/<lang>/ui.json and a twin of every content JSON holding
// only its texts. Your translations are kept; new English texts are added (in English, to translate);
// texts that no longer exist in English are dropped. Nothing here is ever machine-translated.
import fs from 'node:fs'
import path from 'node:path'
import { overlay } from '../src/i18n/overlay.js'

const ROOT = path.resolve(import.meta.dirname, '..')
const CONTENT = path.join(ROOT, 'src/assets/JSONs')
const LOCALES = path.join(ROOT, 'src/locales')
const IDENTITY = ['id', 'name', 'src', 'url']

// Which fields are text, per file. "[]" = every item of a list, "*" = every key.
const PROJECT_TEXTS = [
  'title', 'tagline', 'summary', 'role', 'context', 'overview',
  'media[].alt', 'media[].caption',
  'highlights[].label', 'highlights[].title', 'highlights[].text',
  'links[].label', 'outcomes[].value', 'outcomes[].label',
  'laneLabel.left', 'laneLabel.right',
]
const TEXTS = {
  'experience.json': [
    'experience[].role', 'experience[].type', 'experience[].description', 'experience[].tagline',
    'experience[].overview', 'experience[].tasks', 'experience[].media[].alt', 'experience[].media[].caption',
  ],
  'education.json': [
    'education[].degree', 'education[].fullName', 'education[].type',
    'education[].laneLabel.left', 'education[].laneLabel.right', 'education[].tagline', 'education[].overview',
    'education[].media[].alt', 'education[].media[].caption', 'education[].years[].line', 'education[].years[].subjects',
  ],
  'achievements.json': [
    'awards[].result', 'awards[].description', 'awards[].imageAlt',
    'contests[].type', 'contests[].description', 'contests[].imageAlt', 'contests[].results.*',
    'programs[].type', 'programs[].description', 'programs[].imageAlt',
  ],
  'skills.json': ['skills[].note'],
  'languages.json': ['languages[].en', 'cefrNotes.*'],
}

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))
const writeJson = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n')
}
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const isText = (v) => typeof v === 'string' || (Array.isArray(v) && v.every((x) => typeof x === 'string'))

const toPaths = (specs) => specs.map((spec) => spec.replaceAll('[]', '.[]').split('.'))

/** Only the text fields of `base` (plus each list item's id / name / src / url, used to match it). */
function textsOf(base, paths) {
  if (paths.some((p) => p.length === 0)) return isText(base) ? base : undefined
  if (Array.isArray(base)) {
    const rest = paths.filter((p) => p[0] === '[]').map((p) => p.slice(1))
    const out = []
    for (const item of base) {
      const texts = textsOf(item, rest) ?? {}
      const key = IDENTITY.find((k) => typeof item?.[k] === 'string')
      if (key && !Object.keys(texts).length) continue // nothing to translate in this item
      out.push(key ? { [key]: item[key], ...texts } : texts)
    }
    return out.length ? out : undefined
  }
  if (!isObject(base)) return undefined
  const out = {}
  for (const [key, value] of Object.entries(base)) {
    const rest = paths.filter((p) => p[0] === key || p[0] === '*').map((p) => p.slice(1))
    if (!rest.length) continue
    const texts = textsOf(value, rest)
    if (texts !== undefined) out[key] = texts
  }
  return Object.keys(out).length ? out : undefined
}

/** [path, english text] for every text still identical to English. */
function stillEnglish(english, twin, at = '') {
  if (typeof english === 'string') return english && english === twin ? [[at, english]] : []
  if (Array.isArray(english)) {
    if (english.every((x) => typeof x === 'string')) {
      return JSON.stringify(english) === JSON.stringify(twin) ? english.map((x, i) => [`${at}[${i}]`, x]) : []
    }
    return english.flatMap((item, i) => stillEnglish(item, twin?.[i], `${at}[${i}]`))
  }
  if (isObject(english)) {
    return Object.entries(english).flatMap(([k, v]) =>
      IDENTITY.includes(k) || k.startsWith('_') ? [] : stillEnglish(v, twin?.[k], at ? `${at}.${k}` : k),
    )
  }
  return []
}

const note = (lang, file) =>
  `Texts of src/assets/JSONs/${file} in "${lang}". Translate the values only: ids, src and url are there to match items. ` +
  'Empty or missing = English. Lists of paragraphs can have any length and order. Run "npm run i18n" after changing the English file.'

function syncLanguage(lang, { list }) {
  const dir = path.join(LOCALES, lang)
  const report = []

  // Interface text
  const englishUi = readJson(path.join(LOCALES, 'en/ui.json'))
  const uiFile = path.join(dir, 'ui.json')
  const ownUi = fs.existsSync(uiFile) ? readJson(uiFile) : {}
  const ui = overlay(englishUi, ownUi)
  ui._comment = `Interface text in "${lang}". Same keys as en/ui.json; translate the values. {name} placeholders stay as they are.`
  writeJson(uiFile, ui)
  report.push(['ui.json', englishUi, ui])

  // Content twins
  const files = [
    ...Object.keys(TEXTS),
    ...fs.readdirSync(path.join(CONTENT, 'projects')).filter((f) => f.endsWith('.json') && !f.startsWith('_')).map((f) => `projects/${f}`),
  ]
  const wanted = new Set(files)
  for (const file of files) {
    const specs = file.startsWith('projects/') ? PROJECT_TEXTS : TEXTS[file]
    const english = textsOf(readJson(path.join(CONTENT, file)), toPaths(specs)) ?? {}
    const twinFile = path.join(dir, file)
    const own = fs.existsSync(twinFile) ? readJson(twinFile) : {}
    const twin = { _comment: note(lang, file), ...overlay(english, own) }
    writeJson(twinFile, twin)
    report.push([file, english, twin])
  }
  // Twins whose English file is gone
  const projectsDir = path.join(dir, 'projects')
  if (fs.existsSync(projectsDir)) {
    for (const f of fs.readdirSync(projectsDir)) {
      if (!wanted.has(`projects/${f}`)) {
        fs.rmSync(path.join(projectsDir, f))
        console.log(`  removed ${lang}/projects/${f} (no English project)`)
      }
    }
  }

  let total = 0
  console.log(`\n${lang}:`)
  for (const [file, english, twin] of report) {
    const left = stillEnglish(english, twin)
    const all = stillEnglish(english, english).length
    total += left.length
    console.log(`  ${left.length ? '…' : '✓'} ${file.padEnd(36)} ${all - left.length}/${all} translated`)
    if (list) for (const [at, text] of left) console.log(`      ${at}: ${text.slice(0, 90)}`)
  }
  console.log(`  ${total ? `${total} texts still in English` : 'everything translated'}`)
}

const args = process.argv.slice(2)
const add = args.includes('--add') ? args[args.indexOf('--add') + 1] : null
if (add) {
  if (!/^[a-z]{2}$/.test(add)) throw new Error('--add needs a two-letter language id, e.g. --add de')
  const ids = readJson(path.join(CONTENT, 'languages.json')).languages.map((l) => l.id)
  if (!ids.includes(add)) throw new Error(`"${add}" isn't in languages.json`)
  fs.mkdirSync(path.join(LOCALES, add), { recursive: true })
}
const languages = fs.readdirSync(LOCALES).filter((d) => d !== 'en' && fs.statSync(path.join(LOCALES, d)).isDirectory())
for (const lang of languages) syncLanguage(lang, { list: args.includes('--list') })
