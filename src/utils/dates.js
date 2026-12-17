// Date helpers shared by the timeline and the pop-ups. Dates are "YYYY-MM".
// Month names and duration words come from the locale files (dates.*).
import { message, t } from '../i18n/index.js'

/** "YYYY-MM" → months since year 0. */
export const toMonthIndex = (date) => {
  const [year, month] = date.split('-').map(Number)
  return year * 12 + (month - 1)
}

export const currentMonthIndex = (now = new Date()) => now.getFullYear() * 12 + now.getMonth()

/** Month index → "Feb 2024". */
export const formatMonth = (index) => `${message('dates.months')[index % 12]} ${Math.floor(index / 12)}`

/** "Feb 2024 – Jun 2024"; no end → "Feb 2024 – Present". */
export const formatRange = (fromIndex, toIndex) =>
  `${formatMonth(fromIndex)} – ${toIndex === null || toIndex === undefined ? t('dates.present') : formatMonth(toIndex)}`

/**
 * Months → "4 months", "1 year", "1 year 10 months".
 * short (the timeline, where space is tight) → "4 mos", "1 yr 10 mos".
 */
export const formatDuration = (months, { short = false } = {}) => {
  const words = short ? 'dates.short' : 'dates.long'
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts = []
  if (years) parts.push(t(`${words}.years`, { n: years }))
  if (rest) parts.push(t(`${words}.months`, { n: rest }))
  return parts.join(' ') || t(`${words}.underMonth`)
}

export const isValidMonth = (date) => /^\d{4}-(0[1-9]|1[0-2])$/.test(date ?? '')
