// Experience entries for the timeline and the experience pop-up — docs/EXPERIENCE_POPUP.md.
import { experienceData } from '../i18n/content.js'
import { t } from '../i18n/index.js'
import { currentMonthIndex, isValidMonth, toMonthIndex } from '../utils/dates.js'
import { education } from './useEducation.js'
import { experienceById, projectById, projects } from './useProjects.js'
import { skillByName } from './useSkills.js'

const { experience } = experienceData

export { experience, experienceById }

// Organisation logos: organization.logo names a file in src/assets/images/Logos/
const logoFiles = import.meta.glob('../assets/images/Logos/*', { eager: true, import: 'default' })
export const logoUrl = (file) => (file ? (logoFiles[`../assets/images/Logos/${file}`] ?? null) : null)

/** Month range of anything with start / end ("YYYY-MM"; no end = still running). */
const rangeOf = (item) => ({
  from: toMonthIndex(item.start),
  to: item.end ? toMonthIndex(item.end) : currentMonthIndex(),
})

/** Overlap by at least one month: sharing just the boundary month doesn't count. */
const overlaps = (a, b) => a.from < b.to && b.from < a.to

export function isCurrent(job) {
  const { from, to } = rangeOf(job)
  const now = currentMonthIndex()
  return from <= now && now <= to
}

/** Projects done in this role (any lane) plus relatedProjectIds, oldest first. */
export function projectsOfRole(job) {
  const related = new Set(job.relatedProjectIds ?? [])
  return projects
    .filter((p) => p.experienceId === job.id || related.has(p.id))
    .sort((a, b) => (a.start ?? '').localeCompare(b.start ?? ''))
}

/**
 * "At the same time": degrees, other roles and ventures that overlap this role.
 * Items: { kind (translated: Studies / Experience / Venture), title, sub, educationId? | experienceId? | projectId? }
 */
export function alongside(job) {
  const range = rangeOf(job)
  const items = []
  for (const degree of education) {
    if (!isValidMonth(degree.start) || !overlaps(range, rangeOf(degree))) continue
    const sub = [degree.institutionShort, degree.pairId ? t('experienceDetail.dualDegree') : degree.type].filter(Boolean).join(' · ')
    items.push({ kind: t('experienceDetail.studies'), title: degree.degree, sub, educationId: degree.id })
  }
  for (const other of experience) {
    if (other.id === job.id || !overlaps(range, rangeOf(other))) continue
    items.push({ kind: t('experienceDetail.kind'), title: other.role, sub: other.organization.short, experienceId: other.id })
  }
  const own = new Set(projectsOfRole(job).map((p) => p.id))
  for (const venture of projects) {
    if (venture.lane !== 'venture' || own.has(venture.id) || !isValidMonth(venture.start)) continue
    if (!overlaps(range, rangeOf(venture))) continue
    items.push({ kind: t('experienceDetail.venture'), title: venture.title, sub: venture.laneLabel?.left ?? '', projectId: venture.id })
  }
  return items
}

/** "Skills gained": From the role, then From projects; each skill once, as its Skills-section entry. */
export function skillGroupsOfRole(job) {
  const seen = new Set()
  return [
    { label: t('experienceDetail.fromRole'), names: job.skills ?? [] },
    { label: t('experienceDetail.fromProjects'), names: projectsOfRole(job).flatMap((p) => p.skills ?? []) },
  ]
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

if (import.meta.env.DEV) {
  for (const job of experience) {
    for (const id of job.relatedProjectIds ?? []) {
      if (!projectById(id)) console.warn(`[experience] ${job.id}: unknown relatedProjectId "${id}"`)
    }
    if (job.organization?.logo && !logoUrl(job.organization.logo)) {
      console.warn(`[experience] ${job.id}: logo not found "${job.organization.logo}"`)
    }
  }
}
