import { line, stops } from '../route.js'
import city from './trazaCentro'
import sections from './sections.json'

export function profileAt(m) {
  return sections.findLast((s) => s.from <= m) ?? sections[0]
}
export function underBridge(m) {
  return Math.abs(m - 186) < 15 || Math.abs(m - 1094) < 12 || Math.abs(m - 901) < 16
}

export const project = ([lat, lng]) => ({
  x: (lng + 67.10514) * 105770,
  z: (-17.95875 - lat) * 111195,
})
export const vertices = line.map(project)
export const clamp = (n, min, max) => Math.min(max, Math.max(min, n))
let length = 0
export const segments = vertices.slice(1).map(({ x, z }, i) => {
  const p = vertices[i]
  const dx = x - p.x,
    dz = z - p.z,
    d = Math.hypot(dx, dz)
  const s = {
    ...p,
    dx: dx / d,
    dz: dz / d,
    d,
    yaw: Math.atan2(dx, dz),
    start: length,
    end: length + d,
  }
  length += d
  return s
})
export const meters = length
export const nodes = stops.map((s, i) => ({
  ...vertices[s.vertex],
  meter: segments[s.vertex]?.start ?? length,
  i,
}))
const plaza = project([-17.96957, -67.11473])
const plazaCos = Math.cos(0.3),
  plazaSin = Math.sin(0.3)
export function sample(m) {
  const s = segments.find((a) => a.end > m) || segments.at(-1)
  const t = m - s.start
  return { x: s.x + t * s.dx, z: s.z + t * s.dz, yaw: s.yaw }
}
export function nearest(x, z) {
  let best = Infinity,
    m = 0
  for (const s of segments) {
    const t = clamp((x - s.x) * s.dx + (z - s.z) * s.dz, 0, s.d)
    const d = (x - s.x - t * s.dx) ** 2 + (z - s.z - t * s.dz) ** 2
    if (d < best) {
      best = d
      m = s.start + t
    }
  }
  const node = nodes.reduce((a, b) => (Math.abs(m - a.meter) <= Math.abs(m - b.meter) ? a : b))
  const pdx = x - plaza.x,
    pdz = z - plaza.z
  const pu = pdx * plazaCos + pdz * plazaSin
  const pv = pdz * plazaCos - pdx * plazaSin
  const inPlaza = pu > -35 && pu < 49 && pv > -41 && pv < 40
  return { meter: m, dist: Math.sqrt(best), index: inPlaza ? 8 : node.i, inPlaza }
}
const GRID = 64
const PAD = 42
let streetGrid = null
function getStreetGrid() {
  if (!streetGrid) {
    streetGrid = new Map()
    for (const [name, type, pts] of city.roads) {
      for (let i = 1; i < pts.length; i++) {
        const [a, b] = pts[i - 1],
          [x, z] = pts[i],
          dx = x - a,
          dz = z - b
        const d = Math.hypot(dx, dz) || 0.01
        const seg = { name, type, x: a, z: b, dx: dx / d, dz: dz / d, d }
        const minX = Math.floor((Math.min(a, x) - PAD) / GRID)
        const maxX = Math.floor((Math.max(a, x) + PAD) / GRID)
        const minZ = Math.floor((Math.min(b, z) - PAD) / GRID)
        const maxZ = Math.floor((Math.max(b, z) + PAD) / GRID)
        for (let cx = minX; cx <= maxX; cx++) {
          for (let cz = minZ; cz <= maxZ; cz++) {
            const key = cx * 1024 + cz
            let list = streetGrid.get(key)
            if (!list) {
              list = []
              streetGrid.set(key, list)
            }
            list.push(seg)
          }
        }
      }
    }
  }
  return streetGrid
}
function streetDistance(x, z, s) {
  const t = clamp((x - s.x) * s.dx + (z - s.z) * s.dz, 0, s.d)
  return (x - s.x - s.dx * t) ** 2 + (z - s.z - s.dz * t) ** 2
}
export function streetName(x, z) {
  let best = 1600,
    name = ''
  const nearby = getStreetGrid().get(Math.floor(x / GRID) * 1024 + Math.floor(z / GRID))
  if (!nearby) return name
  for (const s of nearby)
    if (s.name) {
      const d = streetDistance(x, z, s)
      if (d < best) {
        best = d
        name = s.name
      }
    }
  return name
}
export function clear(x, z) {
  const a = nearest(x, z)
  if (a.dist < 2.65) return false
  const nearby = getStreetGrid().get(Math.floor(x / GRID) * 1024 + Math.floor(z / GRID))
  if (!nearby) return true
  const { yaw } = sample(a.meter)
  return !nearby.some(
    (s) =>
      Math.abs(s.dx * Math.sin(yaw) + s.dz * Math.cos(yaw)) < 0.78 &&
      streetDistance(x, z, s) < (s.type === 6 ? 110 : 72),
  )
}
export function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
