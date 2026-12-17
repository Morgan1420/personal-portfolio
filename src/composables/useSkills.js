// Skills: skills.json + every project's skills + experience.json + education.json — docs/SKILLS_SECTION.md §1.
// Degrees count as uses (EDUCATION_POPUP.md §4). education.json is read directly: useEducation imports this file.
import { educationData, experienceData, skillsData as data } from '../i18n/content.js'
import { t } from '../i18n/index.js'
import { experienceById, projects } from './useProjects.js'

const { experience } = experienceData

const ROWS = 5

const keyOf = (name) => String(name).trim().toLowerCase()
const isPlaceholder = (name) => /^\[.*\]$/.test(String(name).trim())

const listed = data.skills ?? []
const hidden = new Set((data.hidden ?? []).map(keyOf))

const canonical = new Map()
for (const skill of listed) {
  canonical.set(keyOf(skill.name), skill.name)
  for (const alias of skill.aliases ?? []) canonical.set(keyOf(alias), skill.name)
}

const merged = new Map()

function add(raw, { featured = false, note, use } = {}) {
  if (!String(raw ?? '').trim() || isPlaceholder(raw)) return
  const name = canonical.get(keyOf(raw)) ?? String(raw).trim()
  const key = keyOf(name)
  if (hidden.has(key)) return
  if (!merged.has(key)) merged.set(key, { name, featured: false, note: '', uses: [] })
  const skill = merged.get(key)
  skill.featured ||= featured
  skill.note ||= note ?? ''
  if (use && !skill.uses.some((u) => u.key === use.key)) skill.uses.push(use)
}

for (const skill of listed) add(skill.name, skill)
for (const project of projects) {
  const use = {
    key: `project:${project.id}`,
    projectId: project.id,
    title: project.title,
    org: experienceById(project.experienceId)?.organization?.short ?? t('skills.personal'),
  }
  for (const skill of project.skills ?? []) add(skill, { use })
}
// Roles count as uses too (EXPERIENCE_POPUP.md §4)
for (const job of experience) {
  const use = { key: `experience:${job.id}`, experienceId: job.id, title: job.role, org: job.organization?.short ?? '' }
  for (const skill of job.skills ?? []) add(skill, { use })
}
for (const degree of educationData.education ?? []) {
  const use = { key: `education:${degree.id}`, educationId: degree.id, title: degree.degree, org: degree.institutionShort ?? '' }
  for (const skill of degree.skills ?? []) add(skill, { use })
}


/** "Used in 2 projects · 1 role · 1 degree"; a part that is 0 is left out. */
function usedIn(uses) {
  const projectCount = uses.filter((u) => u.projectId).length
  const roleCount = uses.filter((u) => u.experienceId).length
  const degreeCount = uses.filter((u) => u.educationId).length
  const parts = [
    projectCount && t('skills.projects', { n: projectCount }),
    roleCount && t('skills.roles', { n: roleCount }),
    degreeCount && t('skills.degrees', { n: degreeCount }),
  ]
  return t('skills.usedIn', { parts: parts.filter(Boolean).join(' · ') })
}

/** Same shape as an achievements entry, so they share a pop-over. */
const toItem = ({ name, featured, note, uses }) => {
  const count = uses.length
  return {
    id: keyOf(name),
    name,
    featured,
    uses,
    type: featured ? t('skills.core') : t('skills.skill'),
    meta: count ? usedIn(uses) : note ? '' : t('skills.notLinked'),
    description: note,
    won: false,
    editions: [],
  }
}

export const skills = [...merged.values()]
  .sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))
  .map(toItem)

const byKey = new Map(skills.map((skill) => [skill.id, skill]))

/** The Skills-section entry for any spelling of a skill (aliases included), or null if hidden / a placeholder. */
export function skillByName(raw) {
  if (!String(raw ?? '').trim() || isPlaceholder(raw)) return null
  return byKey.get(keyOf(canonical.get(keyOf(raw)) ?? String(raw).trim())) ?? null
}

/** Dealt round-robin, so every row mixes letters and featured chips. */
export const skillRows = Array.from({ length: ROWS }, (_, row) => skills.filter((_, k) => k % ROWS === row))

/**
 * Phone: 10 shorter rows — docs/PHONE_PART3.md §3. About six chips a row: with few skills each one
 * appears twice. Dealt round-robin (deterministic); the second pass is shifted so a skill never sits
 * in the same column on neighbouring rows, nor twice in one row.
 */
const PHONE_ROWS = 10
const PHONE_PER_ROW = 6
function dealPhoneRows() {
  const passes = skills.length * 2 <= PHONE_ROWS * PHONE_PER_ROW * 1.3 ? 2 : 1
  const fits = (rows) =>
    rows.every((row, r) => {
      if (new Set(row).size !== row.length) return false
      const next = rows[r + 1]
      return !next || row.every((skill, col) => next[col] !== skill)
    })
  for (let shift = 0; shift < Math.max(1, skills.length); shift++) {
    const sequence = Array.from({ length: passes }, (_, pass) =>
      skills.map((_, k) => skills[(k + pass * shift) % skills.length]),
    ).flat()
    const rows = Array.from({ length: PHONE_ROWS }, (_, row) => sequence.filter((_, k) => k % PHONE_ROWS === row))
    if (passes === 1 || fits(rows)) return rows
  }
  return Array.from({ length: PHONE_ROWS }, (_, row) => skills.filter((_, k) => k % PHONE_ROWS === row))
}
export const phoneSkillRows = dealPhoneRows()

function validate() {
  const sources = new Set(
    [...projects, ...experience, ...(educationData.education ?? [])]
      .flatMap((source) => source.skills ?? [])
      .filter((s) => !isPlaceholder(s))
      .map(keyOf),
  )
  const owners = new Map()
  const unused = []
  for (const skill of listed) {
    if (!skill.name) console.warn('[skills] entry without "name"', skill)
    for (const alias of skill.aliases ?? []) {
      const key = keyOf(alias)
      if (!key) console.warn(`[skills] ${skill.name}: empty alias`)
      if (owners.has(key)) console.warn(`[skills] alias "${alias}" belongs to both ${owners.get(key)} and ${skill.name}`)
      owners.set(key, skill.name)
      if (listed.some((other) => other !== skill && keyOf(other.name) === key)) {
        console.warn(`[skills] alias "${alias}" of ${skill.name} is also a skill of its own`)
      }
      if (!sources.has(key)) unused.push(alias)
    }
  }
  if (unused.length) console.info(`[skills] aliases no file uses yet: ${unused.join(', ')}`)
  for (const name of data.hidden ?? []) {
    if (!sources.has(keyOf(name)) && !listed.some((s) => keyOf(s.name) === keyOf(name))) {
      console.warn(`[skills] hidden "${name}" matches nothing`)
    }
  }
}

if (import.meta.env.DEV) validate()
