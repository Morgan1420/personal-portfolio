// Project data: one JSON per project in assets/JSONs/projects/ (files starting with "_" are skipped).
import { experience } from '../assets/JSONs/experience.json'
import { isValidMonth } from '../utils/dates.js'

const files = import.meta.glob('../assets/JSONs/projects/[!_]*.json', { eager: true, import: 'default' })

export const projects = Object.values(files)

const byId = new Map(projects.map((p) => [p.id, p]))

export const projectById = (id) => byId.get(id)

export const experienceById = (id) => experience.find((e) => e.id === id) ?? null

/** Projects of one experience, oldest first. */
export const projectsOfExperience = (experienceId) =>
  projects
    .filter((p) => p.experienceId === experienceId)
    .sort((a, b) => (a.start ?? '').localeCompare(b.start ?? ''))

const isPinned = (project) => [1, 2, 3].includes(project.pinned)

/** Pinned cards of the Projects section, in their "pinned" order. */
export const pinnedProjects = projects.filter(isPinned).sort((a, b) => a.pinned - b.pinned)

/** Everything else, newest first; projects without a start go last, in file order. */
export const carouselProjects = projects
  .filter((p) => !isPinned(p))
  .sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''))

/** Card image: "cover", or else the first image in media. Null means a placeholder. */
export function projectCover(project) {
  const images = (project.media ?? []).filter((m) => m?.type === 'image' && m.src)
  if (project.cover) return { src: project.cover, focus: images.find((m) => m.src === project.cover)?.focus }
  return images[0] ? { src: images[0].src, focus: images[0].focus } : null
}

function validate() {
  const seen = new Set()
  const seenPinned = new Set()
  const experienceIds = new Set(experience.map((e) => e.id))
  for (const [file, p] of Object.entries(files)) {
    const name = file.split('/').pop()
    if (!p.id) console.warn(`[projects] ${name}: missing "id"`)
    if (!p.title) console.warn(`[projects] ${name}: missing "title"`)
    if (seen.has(p.id)) console.warn(`[projects] ${name}: duplicate id "${p.id}"`)
    seen.add(p.id)
    if (p.experienceId && !experienceIds.has(p.experienceId)) {
      console.warn(`[projects] ${name}: unknown experienceId "${p.experienceId}"`)
    }
    if (p.lane && !['projects', 'venture', 'portfolio'].includes(p.lane)) {
      console.warn(`[projects] ${name}: unknown lane "${p.lane}"`)
    }
    if (p.pinned !== undefined && !isPinned(p)) console.warn(`[projects] ${name}: pinned must be 1, 2 or 3`)
    if (isPinned(p) && seenPinned.has(p.pinned)) console.warn(`[projects] ${name}: pinned ${p.pinned} is already used`)
    if (isPinned(p)) seenPinned.add(p.pinned)
    for (const key of ['start', 'end']) {
      if (p[key] && !isValidMonth(p[key]) && !/^\[.*\]$/.test(p[key])) console.warn(`[projects] ${name}: bad ${key} date "${p[key]}"`)
    }
  }
}

if (import.meta.env.DEV) validate()
