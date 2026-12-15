// Client-side helpers over the catalog returned by the API.

const PHOTO_OVERRIDES = { pokhara: 'pokhara-bright' }

/** Optimised landscape photo for a destination. */
export function photoFor(place) {
  if (!place) return ''
  return `/guide/${PHOTO_OVERRIDES[place.id] ?? place.id}.webp`
}

export function placeById(destinations, id) {
  return destinations.find((place) => place.id === id)
}

/**
 * Find the hop between two places, mirroring server/catalog.js: a stored hop
 * in either direction. Reverse hops are served by the API as `<id>-return`.
 */
export function findRoute(hops, from, to) {
  if (!from || !to || from === to) return null
  const direct = hops.find((hop) => hop.from === from && hop.to === to)
  if (direct) return { hop: direct, id: direct.id, reversed: false }
  const reverse = hops.find((hop) => hop.from === to && hop.to === from)
  if (reverse) return { hop: reverse, id: `${reverse.id}-return`, reversed: true }
  return null
}

/** Places reachable from `id` in either direction. */
export function connectionsOf(hops, id) {
  const ids = new Set()
  for (const hop of hops) {
    if (hop.from === id) ids.add(hop.to)
    if (hop.to === id) ids.add(hop.from)
  }
  return [...ids]
}

/** Hops grouped by starting place, in catalog order. */
export function groupByOrigin(hops) {
  const groups = new Map()
  for (const hop of hops) {
    if (!groups.has(hop.from)) groups.set(hop.from, [])
    groups.get(hop.from).push(hop)
  }
  return [...groups.entries()].map(([from, items]) => ({ from, hops: items }))
}

/** A hop that starts or ends at the place, preferring ones that end there. */
export function hopForPlace(hops, id) {
  return hops.find((hop) => hop.to === id) ?? hops.find((hop) => hop.from === id)
}

export function joinList(items) {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}
