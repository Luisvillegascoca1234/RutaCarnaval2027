import { utilities } from './comercio'
import * as T from 'three'
import { Tinta } from './materia'
import { isCoarse, isPhone, lazyCanvasTexture } from './gpuMemory'
import { nearest, sample, nodes } from './path'
import * as norte from './norte'
import { cercoFerrocarril, feriaEn } from './feriaTrazo'
import { createRetryTracker } from './chunkLoader'
import {
  bolivarBottom,
  bolivarProfile,
  centralProfile,
  centroProfile,
  colonnade,
  marketProfile,
  oesteProfile,
} from './archProfiles'

export { colonnade }

// Zone 0 (norte) is eager so Stop 0 paints immediately on Frame 1.
// Zones 1–3 (bolivar+pagador, centro+centralStudies, oeste) load on demand.
const districts = [norte, null, null, null]
let centralMod = null
let pagadorMod = null
const pendingZones = [null, null, null, null]

const white = new T.Color()
const tint = new Tinta()

const ZONE_META = [
  { count: 12, cols: 4, rows: 3 },
  { count: 12, cols: 4, rows: 3 },
  { count: 12, cols: 4, rows: 3 },
  { count: 12, cols: 4, rows: 3 },
  { count: 16, cols: 4, rows: 4 },
]

export function zoneOfKey(key) {
  return key === 4 ? 2 : key
}

export function isZoneLoaded(key) {
  const z = zoneOfKey(key)
  return z === 0 || districts[z] !== null
}

export function getPagador() {
  return pagadorMod
}

const zoneRetries = createRetryTracker()

export function ensureZone(key) {
  const z = zoneOfKey(key)
  if (z === 0 || districts[z]) return null
  if (pendingZones[z]) return pendingZones[z]
  if (zoneRetries.blocked(z)) return null
  let loader
  if (z === 1) {
    loader = import('./archBolivar.js').then((m) => {
      districts[1] = m.bolivar
      pagadorMod = m.pagador
      return true
    })
  } else if (z === 2) {
    loader = import('./archCentro.js').then((m) => {
      districts[2] = m.centro
      centralMod = m.central
      return true
    })
  } else if (z === 3) {
    loader = import('./archOeste.js').then((m) => {
      districts[3] = m.oeste
      return true
    })
  } else {
    return null
  }
  const p = loader
    .then((ok) => {
      zoneRetries.clear(z)
      return ok
    })
    .catch(() => {
      zoneRetries.markFailed(z)
      return false
    })
    .finally(() => {
      pendingZones[z] = null
    })
  pendingZones[z] = p
  return p
}

export function preloadAllZones() {
  const list = [ensureZone(1), ensureZone(2), ensureZone(3)].filter(Boolean)
  return list.length ? Promise.all(list) : Promise.resolve()
}

export function dressLot(w) {
  if (w.width < 1.5) return
  const n = nearest(w.x, w.z)
  if (n.dist > 66) return
  w.m = n.meter
  w.dist = n.dist
  const p = sample(w.m)
  if (w.m === 0 && (w.x - p.x) * Math.sin(p.yaw) + (w.z - p.z) * Math.cos(p.yaw) < -63) return
  w.side = (w.x - p.x) * Math.cos(p.yaw) - (w.z - p.z) * Math.sin(p.yaw) >= 0 ? 1 : -1
  w.zone = w.m < nodes[5].meter - 0.1 ? 0 : w.m < 2010 ? 1 : w.m < nodes[10].meter - 0.1 ? 2 : 3
  // The flower stalls turn the corner and run north along 6 de Agosto.
  const flowers = w.side < 0 && w.m > 1457 && w.m < 1481 && w.dist < 15
  if (flowers) w.zone = 1
  const front =
    (flowers && {
      tile: 8,
      h: 2.88,
      warehouse: true,
      plainRoof: true,
      roof: 'zinc',
      color: 0x63453c,
      flowerAvenue: true,
      deep: false,
      index: w.m > 1468 ? 3 : 0,
    }) ||
    (w.zone === 1 && marketProfile(w)) ||
    (w.zone === 2 && centralProfile(w)) ||
    (w.zone === 0
      ? norte.profile(w)
      : w.zone === 1
        ? bolivarProfile(w)
        : w.zone === 2
          ? centroProfile(w)
          : oesteProfile(w))
  if (!front) return
  w.h = front.h
  w.warehouse = !!front.warehouse
  w.plainRoof = !!front.plainRoof || (w.zone === 3 && (front.tile === 7 || front.tile === 8))
  w.front = front
  const feria = w.m > 1480 && w.m < 1495 && feriaEn(w.x, w.z, w.u)
  if (feria) front.feria = feria
  // Los puestos de calamina del sur traen su propio volumen (feriaCalamina.js).
  const bajo = feria?.calamina
    ? { h: 3.05, customBlock: true, customRoof: true, plainRoof: true, warehouse: true }
    : w.m > 1480 && w.m < 1495 && w.side > 0 && cercoFerrocarril(w.x, w.z, w.u)
  if (bajo) {
    Object.assign(front, bajo)
    Object.assign(w, { h: front.h, plainRoof: !!front.plainRoof, warehouse: true })
  }
}

// Bake a single zone's strip at identical per-tile resolution (512px desktop / 320px iPad / 224px phone).
// Stop 0 only paints Zone 0 (12 tiles) instead of all 64 tiles upfront.
export function zoneAtlas(key) {
  const mod = key === 4 ? centralMod : districts[key]
  if (!mod) return null
  const { count, cols, rows } = ZONE_META[key]
  const edge = isPhone() ? 224 : isCoarse() ? 320 : 512
  return lazyCanvasTexture(
    () => {
      const canvas = document.createElement('canvas')
      canvas.width = edge * cols
      canvas.height = edge * rows
      const context = canvas.getContext('2d')
      for (let i = 0; i < count; i++) {
        context.save()
        context.translate((i % cols) * edge, Math.floor(i / cols) * edge)
        context.scale(edge / 512, edge / 512)
        context.beginPath()
        context.rect(0, 0, 512, 512)
        context.clip()
        mod.paint(context, i)
        context.restore()
      }
      return canvas
    },
    (tex) => {
      tex.anisotropy = 4
      tex.colorSpace = T.SRGBColorSpace
    },
  )
}

export function atlas() {
  const canvas = document.createElement('canvas')
  const edge = matchMedia('(pointer:coarse)').matches ? 320 : 512
  canvas.width = edge * 8
  canvas.height = edge * 8
  const context = canvas.getContext('2d')
  for (const [k, d] of [...districts, centralMod].entries()) {
    if (!d) continue
    for (let i = 0; i < (k === 4 ? 16 : 12); i++) {
      const slot = k * 12 + i
      context.save()
      context.translate((slot % 8) * edge, Math.floor(slot / 8) * edge)
      context.scale(edge / 512, edge / 512)
      context.beginPath()
      context.rect(0, 0, 512, 512)
      context.clip()
      d.paint(context, i)
      context.restore()
    }
  }
  const tex = new T.CanvasTexture(canvas)
  tex.anisotropy = 4
  tex.colorSpace = T.SRGBColorSpace
  return tex
}

export function frontKey(w) {
  return w.front.centerStudy != null ? 4 : w.zone
}

export function frontFace(batch, pt, w) {
  const key = frontKey(w)
  const tile = key === 4 ? w.front.centerStudy : w.front.tile
  const { cols, rows } = ZONE_META[key]
  const s = w.width / 2
  const l = (tile % cols) / cols
  const r = l + 1 / cols
  const b = 1 - (1 + Math.floor(tile / cols)) / rows
  const t = b + 1 / rows
  const dx = (0.00048 * 8) / cols
  const dy = (0.00063 * 8) / rows
  // Keep the lower shop leaf at street scale even if an individually
  // modelled upper storey differs in height from the base painting.
  if (w.zone === 1 && w.front.elevation) {
    const seam = b + bolivarBottom(w.front.tile) / (rows * 512)
    for (const [low, high, from, to] of [
      [0.115, 3.3, b + dy, seam],
      [3.3, w.h, seam, t - dy],
    ])
      batch.quad(
        pt(s, low, 0),
        pt(-s, low, 0),
        pt(-s, high, 0),
        pt(s, high, 0),
        white,
        l + dx,
        r - dx,
        from,
        to,
      )
    return
  }
  batch.quad(
    pt(s, 0.115, 0),
    pt(-s, 0.115, 0),
    pt(-s, w.h, 0),
    pt(s, w.h, 0),
    white,
    l + dx,
    r - dx,
    b + dy,
    t - dy,
  )
}

export function relief(models, w, signs, text) {
  if (w.front.pagador) return true
  const district = w.front.centerStudy != null ? centralMod : districts[w.zone]
  if (!district) return false
  const { x, z, u, v } = w
  const yaw = Math.atan2(-v, u)
  const pt = (a, b, d) => [x + u * a + v * d, b, z + v * a - u * d]
  const box = (a, b, d, sx, sy, sz, color, rot = 0) =>
    models.box(...pt(a, b, d), sx, sy, sz, color, yaw, rot)
  const quad = (a, b, c, d, color) =>
    models.quad(pt(...a), pt(...b), pt(...c), pt(...d), tint.set(color))
  if (signs && text)
    quad.texto = (word, width, height, local, color) =>
      text(signs, word, width, height, local, color, pt)
  utilities(w, box, quad)
  if (w.width > 3.1) district.detail({ w, profile: w.front, box, quad })
  return true
}
