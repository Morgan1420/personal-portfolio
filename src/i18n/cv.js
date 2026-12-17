// The CV in the page's language: src/assets/CV_JanMoran_<Lang>.pdf (Ca, Es, …) if it exists,
// else the English CV_JanMoran_En.pdf. Adding a language's CV is just dropping its file in src/assets/.
import { locale } from './index.js'

const files = import.meta.glob('../assets/CV_JanMoran_*.pdf', { eager: true, import: 'default' })

const fileName = (lang) => `CV_JanMoran_${lang[0].toUpperCase()}${lang.slice(1)}.pdf`
const own = fileName(locale)

export const cvName = files[`../assets/${own}`] ? own : fileName('en')
export const cvFile = files[`../assets/${cvName}`]

if (import.meta.env.DEV && !cvFile) console.warn(`[cv] src/assets/${cvName} not found`)
