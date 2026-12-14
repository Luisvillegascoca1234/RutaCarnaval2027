import * as central from './centralStudies'
import { utilities } from './comercio'
import * as T from 'three'
import { nearest, sample, nodes } from './path'
import * as bolivar from './bolivar'
import { marketProfile } from './pagador'
import * as norte from './norte'
import * as centro from './centro'
import * as oeste from './oeste'

// Each neighbourhood owns a strip of 12 hand-drawn façades. UVs are local to
// this atlas, independently of the roof texture on the back of each block.
const districts = [norte, bolivar, centro, oeste]
const white = new T.Color()
const tint = new T.Color()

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
    (w.zone === 2 && central.centralProfile(w)) ||
    districts[w.zone].profile(w)
  if (!front) return
  w.h = front.h
  w.warehouse = !!front.warehouse
  w.plainRoof = !!front.plainRoof || (w.zone === 3 && (front.tile === 7 || front.tile === 8))
  w.front = front
}
export function atlas() {
  const canvas = document.createElement('canvas')
  const edge = matchMedia('(pointer:coarse)').matches ? 320 : 512
  canvas.width = edge * 8
  canvas.height = edge * 8
  const context = canvas.getContext('2d')
  for (const [k, d] of [...districts, central].entries())
    for (let i = 0; i < (d === central ? 16 : 12); i++) {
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
  const tex = new T.CanvasTexture(canvas)
  tex.anisotropy = 4
  tex.colorSpace = T.SRGBColorSpace
  return tex
}
export function frontFace(batch, pt, w) {
  const id = w.front.centerStudy != null ? 48 + w.front.centerStudy : w.zone * 12 + w.front.tile
  const s = w.width / 2
  const l = (id % 8) / 8,
    b = 1 - (1 + Math.floor(id / 8)) / 8
  // Keep the lower shop leaf at street scale even if an individually
  // modelled upper storey differs in height from the base painting.
  if (w.zone === 1 && w.front.elevation) {
    const seam = b + bolivar.specs(w.front.tile).bottom / 4096
    for (const [low, high, from, to] of [
      [0.115, 3.3, b + 0.00063, seam],
      [3.3, w.h, seam, b + 0.12437],
    ])
      batch.quad(
        pt(s, low, 0),
        pt(-s, low, 0),
        pt(-s, high, 0),
        pt(s, high, 0),
        white,
        l + 0.00048,
        l + 0.12452,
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
    l + 0.00048,
    l + 0.12452,
    b + 0.00063,
    b + 1 / 8 - 0.00063,
  )
}
export function relief(models, w, signs, text) {
  if (w.front.pagador) return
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
  const district = w.front.centerStudy != null ? central : districts[w.zone]
  if (w.width > 3.1) district.detail({ w, profile: w.front, box, quad })
}
