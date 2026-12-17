// Achievements data: awards, contests and programs from one JSON — docs/ACHIEVEMENTS_SECTION.md §1.
import { achievementsData as data } from '../i18n/content.js'
import { t } from '../i18n/index.js'
import { formatDuration, formatMonth, toMonthIndex } from '../utils/dates.js'

const isYear = (date) => /^\d{4}(-(0[1-9]|1[0-2]))?$/.test(date ?? '')
const hasMonth = (date) => /^\d{4}-/.test(date ?? '')
const year = (date) => String(date).slice(0, 4)
const shortYear = (date) => `’${String(date).slice(2, 4)}`
const joinParts = (parts, separator = ' · ') => parts.filter(Boolean).join(separator)

/** One year "’19", consecutive "’22–’26", otherwise "’22 · ’24 · ’26". */
export function yearsLabel(dates) {
  const years = [...new Set(dates.filter(Boolean).map((d) => Number(year(d))))].sort((a, b) => a - b)
  if (years.length < 2) return years.map(shortYear).join('')
  const consecutive = years.every((y, i) => i === 0 || y === years[i - 1] + 1)
  return consecutive ? `${shortYear(years[0])}–${shortYear(years.at(-1))}` : joinParts(years.map(shortYear))
}

/** Newest first, undated last, file order otherwise. */
const newestFirst = (items) => [...items].sort((a, b) => b.sortKey.localeCompare(a.sortKey))

const toAward = (award) => {
  const date = award.date ? year(award.date) : ''
  return {
    ...award,
    focus: award.focus || 'center',
    imageAlt: award.imageAlt || t('achievements.photoFrom', { event: award.event }),
    kicker: joinParts([award.result, date]),
    ariaLabel: joinParts([award.result, award.event, date], ', ') + (award.description ? `. ${award.description}` : ''),
  }
}

const toContest = (contest) => {
  const dates = [...new Set((contest.editions ?? []).map(String))].sort()
  const results = contest.results ?? {}
  const wins = dates.filter((y) => results[y])
  return {
    ...contest,
    type: contest.type || t('achievements.contest'),
    focus: contest.focus || 'center',
    sortKey: dates.at(-1) ?? '',
    years: yearsLabel(dates),
    won: wins.length > 0,
    result: joinParts(wins.map((y) => `${results[y]} ${shortYear(y)}`)),
    meta: joinParts([contest.location, dates.length > 1 ? t('achievements.editions', { n: dates.length }) : dates[0]]),
    editions: dates.length > 1 ? dates.map((y) => ({ year: y, label: shortYear(y), won: !!results[y] })) : [],
  }
}

const formatDate = (date) => (hasMonth(date) ? formatMonth(toMonthIndex(date)) : date)

const toProgram = (program) => {
  const { start, end } = program
  const months = hasMonth(start) && hasMonth(end) ? Math.max(1, toMonthIndex(end) - toMonthIndex(start)) : null
  return {
    ...program,
    type: program.type || t('achievements.programme'),
    focus: program.focus || 'center',
    sortKey: end || start || '',
    years: yearsLabel([start, end]),
    won: false,
    result: '',
    meta: joinParts([
      program.location,
      joinParts([start && formatDate(start), end && formatDate(end)], ' – '),
      months && formatDuration(months),
    ]),
    editions: [],
  }
}

export const awards = (data.awards ?? []).map(toAward)
export const contests = newestFirst((data.contests ?? []).map(toContest))
export const programs = newestFirst((data.programs ?? []).map(toProgram))

function validate() {
  if (awards.length !== 3) console.warn(`[achievements] expected 3 awards, found ${awards.length}`)
  const seen = new Set()
  for (const item of [...awards, ...contests, ...programs]) {
    if (!item.id) console.warn('[achievements] entry without "id"', item)
    if (seen.has(item.id)) console.warn(`[achievements] duplicate id "${item.id}"`)
    seen.add(item.id)
    for (const date of [item.date, item.start, item.end, ...(item.editions ?? []).map((e) => e.year)]) {
      if (date && !isYear(date)) console.warn(`[achievements] ${item.id}: bad date "${date}"`)
    }
  }
}

if (import.meta.env.DEV) validate()
