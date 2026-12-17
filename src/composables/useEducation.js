// Education data: the two degrees — docs/EDUCATION_POPUP.md §1.
// One source of truth for the timeline studies lanes, the About card and the education pop-ups.
import { educationData as data, experienceData } from '../i18n/content.js'
import { t } from '../i18n/index.js'
import { currentMonthIndex, isValidMonth, toMonthIndex } from '../utils/dates.js'
import { awards, contests, programs, yearsLabel } from './useAchievements.js'
import { experienceById, projectById, projects, projectsOfExperience } from './useProjects.js'
import { skillByName } from './useSkills.js'

const { experience } = experienceData

export const education = data.education ?? []

const byId = new Map(education.map((entry) => [entry.id, entry]))

export const educationById = (id) => byId.get(id) ?? null

/** The other half of the dual degree, or null. */
export const pairOf = (entry) => (entry?.pairId ? educationById(entry.pairId) : null)

/** A string that is entirely "[...]": skipped for skills, still shown as text. */
export const isPlaceholder = (value) => /^\[.*\]$/.test(String(value ?? '').trim())

/** Number of academic years (Sep → Aug) the dates cover. */
export const yearCount = ({ start, end }) =>
  start && end ? Math.ceil((toMonthIndex(end) - toMonthIndex(start)) / 12) : 0

// ---- Year by year (§3.4) ----

/**
 * What else happened in academic year Y (Sep Y → Aug Y+1): jobs and projects overlapping it,
 * contest editions and awards in Y+1. Items: { kind: 'work' | 'project' | 'contest', label, sub, projectId?, won? }
 */
function alsoThatYear(Y, entry) {
  const from = Y * 12 + 8 // Sep Y
  const to = (Y + 1) * 12 + 7 // Aug Y+1
  const now = currentMonthIndex()
  const overlaps = (start, end) => start <= to && end >= from
  const items = []

  for (const job of experience) {
    if (!job.start) continue
    if (overlaps(toMonthIndex(job.start), job.end ? toMonthIndex(job.end) : now)) {
      items.push({ kind: 'work', label: job.role, sub: job.organization?.short ?? '' })
    }
  }
  for (const project of projects) {
    if (!isValidMonth(project.start) || project.lane === 'venture') continue
    const start = toMonthIndex(project.start)
    const end = project.end ? toMonthIndex(project.end) : project.ongoing ? now : start
    if (overlaps(start, end)) {
      const sub = project.id === entry.thesisProjectId ? t('education.thesisShort') : t('education.project')
      items.push({ kind: 'project', label: project.title, sub, projectId: project.id, start })
    }
  }
  for (const contest of contests) {
    for (const edition of contest.editions?.length ? contest.editions.map((e) => e.year) : [contest.sortKey]) {
      if (Number(String(edition).slice(0, 4)) - 1 !== Y) continue
      const result = contest.results?.[edition]
      items.push({ kind: 'contest', label: contest.name, sub: result || contest.type, won: !!result })
    }
  }
  for (const award of awards) {
    if (Number(String(award.date ?? '').slice(0, 4)) - 1 === Y) {
      items.push({ kind: 'contest', label: award.event, sub: award.result || t('achievements.award'), won: true })
    }
  }
  return items
}

/** One card per academic year, oldest first. */
export function academicYears(entry) {
  if (!entry?.start) return []
  const first = Math.floor(toMonthIndex(entry.start) / 12)
  return Array.from({ length: Math.max(1, yearCount(entry)) }, (_, k) => {
    const Y = first + k
    const source = entry.years?.[k] ?? {}
    return {
      index: k,
      title: t('education.year', { n: k + 1 }),
      label: `${String(Y).slice(2)}–${String(Y + 1).slice(2)}`,
      line: typeof source.line === 'string' ? source.line.trim() : '',
      subjects: (source.subjects ?? []).filter((subject) => String(subject ?? '').trim()),
      items: alsoThatYear(Y, entry),
    }
  })
}

// ---- Internships, projects, sidequests, skills (§3.5–§3.8) ----

/** Experience entries named in internshipIds, each with its projects (oldest first). */
export const internshipsOf = (entry) =>
  (entry?.internshipIds ?? [])
    .map(experienceById)
    .filter(Boolean)
    .map((job) => ({ job, projects: projectsOfExperience(job.id) }))

/** Projects tagged with this degree (educationIds), thesis excluded, newest first. */
export const degreeProjects = (entry) =>
  projects
    .filter((p) => p.id !== entry.thesisProjectId && (p.educationIds ?? []).includes(entry.id))
    .sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''))

const yearOf = (date) => Number(String(date ?? '').slice(0, 4))
/** "YYYY" or "YYYY-MM" → month index; a bare year counts from January (start) or to December (end). */
const monthOf = (date, edge) => (/^\d{4}-\d{2}$/.test(date ?? '') ? toMonthIndex(date) : yearOf(date) * 12 + (edge === 'end' ? 11 : 0))

/** Awards, contests and programmes that happened during the degree, newest first, as pop-over items. */
export function sidequestsOf(entry) {
  if (!entry?.start) return []
  const from = toMonthIndex(entry.start)
  const to = entry.end ? toMonthIndex(entry.end) : currentMonthIndex()
  const firstYear = Math.floor(from / 12)
  const lastYear = Math.floor(to / 12)
  const inYears = (year) => year >= firstYear && year <= lastYear

  const fromAwards = awards
    .filter((award) => award.date && inYears(yearOf(award.date)))
    .map((award) => ({
      ...award,
      name: award.event,
      type: t('achievements.award'),
      won: true,
      result: award.result ?? '',
      years: yearsLabel([award.date]),
      meta: award.location ?? '',
      sortKey: String(award.date),
      editions: [],
    }))
  const contestYears = (contest) => (contest.editions?.length ? contest.editions.map((e) => e.year) : contest.sortKey ? [contest.sortKey] : [])
  const fromContests = contests.filter((contest) => contestYears(contest).some((year) => inYears(yearOf(year))))
  const fromPrograms = programs.filter(
    (program) => program.start && monthOf(program.start, 'start') <= to && monthOf(program.end || program.start, 'end') >= from,
  )
  return [...fromAwards, ...fromContests, ...fromPrograms].sort((a, b) => String(b.sortKey).localeCompare(String(a.sortKey)))
}

/**
 * "Skills gained": degree → thesis → projects → internships. Each skill once (first group wins),
 * as the Skills-section entry so it opens the same pop-over. Placeholders and hidden skills are skipped.
 */
export function skillGroupsOf(entry) {
  const thesis = projectById(entry.thesisProjectId)
  const internshipProjects = internshipsOf(entry).flatMap((i) => i.projects)
  const groups = [
    { label: t('education.fromDegree'), names: entry.skills ?? [] },
    { label: t('education.fromThesis'), names: thesis?.skills ?? [] },
    { label: t('education.fromProjects'), names: degreeProjects(entry).flatMap((p) => p.skills ?? []) },
    { label: t('education.fromInternships'), names: internshipProjects.flatMap((p) => p.skills ?? []) },
  ]
  const seen = new Set()
  return groups
    .map(({ label, names }) => {
      const skills = []
      for (const name of names) {
        const skill = skillByName(name)
        if (!skill || seen.has(skill.id)) continue
        seen.add(skill.id)
        skills.push(skill)
      }
      return { label, skills }
    })
    .filter((group) => group.skills.length)
}

function validate() {
  const seen = new Set()
  const experienceIds = new Set(experience.map((e) => e.id))
  for (const entry of education) {
    const name = entry.id ?? '(no id)'
    if (!entry.id) console.warn('[education] entry without "id"', entry)
    if (seen.has(entry.id)) console.warn(`[education] duplicate id "${entry.id}"`)
    seen.add(entry.id)
    for (const key of ['degree', 'fullName', 'institution', 'start']) {
      if (!entry[key]) console.warn(`[education] ${name}: missing "${key}"`)
    }
    for (const key of ['start', 'end']) {
      if (entry[key] && !isValidMonth(entry[key])) console.warn(`[education] ${name}: bad ${key} date "${entry[key]}"`)
    }
    if (entry.pairId && !byId.has(entry.pairId)) console.warn(`[education] ${name}: unknown pairId "${entry.pairId}"`)
    if (entry.thesisProjectId && !projectById(entry.thesisProjectId)) {
      console.warn(`[education] ${name}: unknown thesisProjectId "${entry.thesisProjectId}"`)
    }
    for (const id of entry.internshipIds ?? []) {
      if (!experienceIds.has(id)) console.warn(`[education] ${name}: unknown internshipId "${id}"`)
    }
    const years = entry.years?.length ?? 0
    const expected = yearCount(entry)
    if (years && expected && years !== expected) {
      console.warn(`[education] ${name}: ${years} entries in "years", but the dates cover ${expected} academic years`)
    }
  }
  for (const project of projects) {
    for (const id of project.educationIds ?? []) {
      if (!byId.has(id)) console.warn(`[projects] ${project.id}: unknown educationId "${id}"`)
    }
  }
}

if (import.meta.env.DEV) validate()
