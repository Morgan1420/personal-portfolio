// The content JSONs in the page's language — docs/TRANSLATING.md.
// English (src/assets/JSONs/) holds everything; src/locales/<lang>/ holds a twin of each file with
// only its texts. The twin's texts replace the English ones; anything missing or empty stays English.
import achievementsEn from '../assets/JSONs/achievements.json'
import educationEn from '../assets/JSONs/education.json'
import experienceEn from '../assets/JSONs/experience.json'
import languagesEn from '../assets/JSONs/languages.json'
import skillsEn from '../assets/JSONs/skills.json'
import { locale } from './index.js'
import { overlay } from './overlay.js'

const twins = import.meta.glob(['../locales/*/**/*.json', '!../locales/*/ui.json'], { eager: true, import: 'default' })

/** `file` is the path inside src/assets/JSONs/, e.g. "experience.json" or "projects/bitspace.json". */
export const localized = (file, base) => {
  if (locale === 'en') return base
  const twin = twins[`../locales/${locale}/${file}`]
  return twin ? overlay(base, twin) : base
}

const projectFiles = import.meta.glob('../assets/JSONs/projects/[!_]*.json', { eager: true, import: 'default' })

/** { 'projects/<id>.json': project } */
export const projectsByFile = Object.fromEntries(
  Object.entries(projectFiles).map(([path, data]) => {
    const file = path.replace('../assets/JSONs/', '')
    return [file, localized(file, data)]
  }),
)

export const achievementsData = localized('achievements.json', achievementsEn)
export const educationData = localized('education.json', educationEn)
export const experienceData = localized('experience.json', experienceEn)
export const languagesData = localized('languages.json', languagesEn)
export const skillsData = localized('skills.json', skillsEn)
