// Lays a translation over the English data — shared by the site (content.js) and scripts/i18n.mjs.
// Plain JavaScript with no Vite features, so Node can run it too.
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const isEmpty = (value) => value === '' || value === null || (Array.isArray(value) && value.length === 0)
const IDENTITY = ['id', 'name', 'src', 'url'] // how list items are matched (media by src / url, skills by name)

function identityOf(item) {
  const key = IDENTITY.find((k) => item?.[k] !== undefined)
  return key ? `${key}:${item[key]}` : null
}

/**
 * English `base` with the texts of `twin` laid over it.
 * - strings replace strings; lists of texts (paragraphs, tasks) are replaced whole, so their order is free;
 * - lists of objects are matched item by item: by id / name / src / url, or else by position;
 * - keys starting with "_" or "$" are notes, and keys the English file doesn't have are ignored.
 */
export function overlay(base, twin) {
  if (isEmpty(twin) || twin === undefined) return base
  if (typeof base === 'string') return typeof twin === 'string' ? twin : base
  if (Array.isArray(base)) {
    if (!Array.isArray(twin)) return base
    if (base.every((item) => typeof item === 'string')) return twin.every((item) => typeof item === 'string') ? twin : base
    const byIdentity = new Map(twin.map((item) => [identityOf(item), item]))
    return base.map((item, i) => {
      const id = identityOf(item)
      return overlay(item, id ? byIdentity.get(id) : twin[i])
    })
  }
  if (isObject(base)) {
    if (!isObject(twin)) return base
    const result = { ...base }
    for (const [key, value] of Object.entries(twin)) {
      if (key.startsWith('_') || key.startsWith('$') || !(key in base)) continue
      result[key] = overlay(base[key], value)
    }
    return result
  }
  return base
}
