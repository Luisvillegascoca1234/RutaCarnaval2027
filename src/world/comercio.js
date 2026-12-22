import * as T from 'three'
import { isPhone } from './gpuMemory'
import stores from './comercios.json'
import { random, sample, nearest } from './path'

// Puntos de establecimientos de OpenStreetMap. La entrada de un local suele
// estar retranqueada con respecto al borde de la manzana. Buscamos el frente
// de su lado de la calle y el hueco más próximo, sin duplicar el establecimiento.
export function locateStores(lots) {
  const sites = []
  for (const lot of lots) {
    const { front: f, width, x, z, u, v, m, dist } = lot
    if (
      !f ||
      f.plaza ||
      f.calle ||
      f.feature ||
      f.market ||
      f.arcade ||
      f.entrance ||
      dist > 24 ||
      width < 4 ||
      lot.h < 3.4
    )
      continue
    const road = sample(m)
    if (Math.abs(Math.sin(road.yaw) * u + Math.cos(road.yaw) * v) < 0.84) continue
    for (const sign of [-1, 1]) {
      sites.push({ sign, x: x + (sign * u * width) / 4, z: z + (sign * v * width) / 4, lot })
    }
  }
  const pairs = []
  for (const [i, [x, z, name]] of stores.entries()) {
    // Already painted on the transverse façade facing Villarroel.
    if (name === 'Molino de Piedra' || name === 'Tienda de Kerosene') continue
    const { meter } = nearest(x, z),
      street = sample(meter)
    const right = (x - street.x) * Math.cos(street.yaw) - (z - street.z) * Math.sin(street.yaw)
    for (const site of sites) {
      if (right * site.lot.side < 0 || [0, 1, 2, 3, 9, 10, 15].includes(site.lot.front.centerStudy))
        continue
      const { u, v } = site.lot,
        dx = x - site.x,
        dz = z - site.z
      const along = Math.abs(dx * u + dz * v),
        d = Math.hypot(dx, dz)
      if (d < 16.5 && along < 6.9 && Math.abs(site.lot.m - meter) < 12)
        pairs.push({ site, i, score: along * 1.7 + d * 0.32 })
    }
  }
  const used = new Set()
  for (const { site, i } of pairs.sort((a, b) => a.score - b.score)) {
    if (site.used || used.has(i)) continue
    site.used = true
    used.add(i)
    const items = (site.lot.shops ??= [])
    items.push([site.sign, i])
  }
  return used.size
}

const palette = {
  restaurant: ['#7d261f', '#ffdc94'],
  clothes: ['#363943', '#fffcea'],
  pharmacy: ['#f2f3e1', '#156548'],
  bank: ['#17395f', '#e7f0ee'],
  mobile_phone: ['#094592', '#fff9e9'],
  coffee: ['#402a1d', '#e9c999'],
  fast_food: ['#d02a25', '#ffda5b'],
  sports: ['#332d2b', '#eccba9'],
  computer: ['#333032', '#34cede'],
}
function bakeStoreCanvas() {
  const scale = isPhone() ? 0.5 : 1
  const cv = document.createElement('canvas')
  cv.width = 2048 * scale
  cv.height = 1536 * scale
  const c = cv.getContext('2d')
  if (scale !== 1) c.scale(scale, scale)
  const gloss = c.createLinearGradient(0, 0, 0, 128)
  gloss.addColorStop(0, '#0005')
  gloss.addColorStop(0.25, '#ffffff12')
  gloss.addColorStop(0.85, '#ffffff00')
  gloss.addColorStop(1, '#13111435')
  for (const [i, [, , name, kind]] of stores.entries()) {
    c.save()
    c.translate((i % 4) * 512, Math.floor(i / 4) * 128)
    const [paper, ink] =
      palette[kind] ||
      [
        ['#741a25', '#ffebbd'],
        ['#265652', '#eeebe3'],
        ['#172648', '#fff7dc'],
      ][i % 3]
    c.fillStyle = paper
    c.fillRect(0, 0, 512, 128)
    c.strokeStyle = ink
    c.lineWidth = 1.6
    if (i % 3 !== 2) c.strokeRect(7, 7, 498, 114)
    c.fillStyle = ink
    c.textAlign = 'center'
    const pharmacy = kind === 'pharmacy'
    if (pharmacy) {
      c.fillRect(23, 53, 65, 23)
      c.fillRect(44, 32, 23, 65)
    }
    const serif = kind === 'coffee' || kind === 'restaurant' || name.startsWith('Hotel')
    const sub = pharmacy
      ? 'F A R M A C I A'
      : name.startsWith('Hotel')
        ? 'H O T E L'
        : kind === 'restaurant'
          ? 'R E S T A U R A N T E'
          : ''
    c.font = serif ? 'italic bold 69px Georgia' : 'bold 62px Arial'
    let main = name.replace(/^(Hotel |Farmacias? )/, '')
    c.fillText(
      serif ? main : main.toLocaleUpperCase('es'),
      pharmacy ? 290 : 256,
      sub ? 98 : 85,
      pharmacy ? 376 : 452,
    )
    if (sub) {
      c.font = 'bold 20px Arial'
      c.fillText(sub, pharmacy ? 290 : 256, 36, 375)
    }
    c.fillStyle = gloss
    c.fillRect(0, 0, 512, 128)
    c.restore()
  }
  return cv
}

export function storeAtlas() {
  const tex = new T.CanvasTexture(null)
  tex.anisotropy = 6
  tex.colorSpace = T.SRGBColorSpace
  let cv = null
  Object.defineProperty(tex.source, 'data', {
    configurable: true,
    enumerable: true,
    get() {
      if (!cv) cv = bakeStoreCanvas()
      return cv
    },
    set(v) {
      cv = v
    },
  })
  tex.addEventListener('dispose', () => {
    cv = null
  })
  return tex
}
export function shopSigns(batch, lot, pt, box) {
  for (const [sign, id] of lot.shops) {
    if ([0, 1, 2, 3, 9, 10, 15].includes(lot.front.centerStudy)) continue
    const local = lot.zone === 1
    const center = (sign * lot.width) / 4
    const y = local ? 2.95 : Math.min(lot.h - 0.5, 3.21)
    const half = Math.min(3.92, lot.width * 0.241)
    const bottom = y - 0.399,
      top = y + 0.4
    const d = local ? 0.229 : 0.354
    const u = (id % 4) / 4,
      v = 1 - (Math.floor(id / 4) + 1) / 12
    const put = (a, b, c, e) =>
      batch.quad(a, b, c, e, undefined, u + 0.001, u + 0.249, v + 0.001, v + 1 / 12 - 0.001)
    box(center, y, d / 2, half * 2 + 0.044, 0.837, d, 0x504943)
    put(
      pt(center + half, bottom, d + 0.005),
      pt(center - half, bottom, d + 0.005),
      pt(center - half, top, d + 0.005),
      pt(center + half, top, d + 0.005),
    )
    const kind = stores[id][3]
    if (
      (kind === 'pharmacy' || kind === 'mobile_phone' || stores[id][2].startsWith('Hotel')) &&
      lot.h > 5.2
    ) {
      const x = center + sign * half * 0.85
      for (const by of [3.62, 4.03]) box(x, by, 0.81, 0.066, 0.063, 1.62, 0x342d31)
      box(x, 3.82, 0.85, 0.122, 0.482, 1.48, 0x594c49)
      for (const k of [1, -1]) {
        const x0 = x + k * 0.063,
          z = 0.85 - k * 0.72,
          z1 = 0.85 + k * 0.72
        put(pt(x0, 3.6, z), pt(x0, 3.6, z1), pt(x0, 4.04, z1), pt(x0, 4.04, z))
      }
    }
  }
}

// Detalles a escala de acera. Las bajantes, conductos, cajas y anclajes se
// agrupan con el resto de cada cuadra para evitar una llamada WebGL por objeto.
export function utilities(w, box, quad) {
  const f = w.front
  if (w.m < 170 && w.side < 0) return
  if (w.dist > 23 || w.width < 3.9 || f.feature || f.arcade || f.market || f.formal || w.m > 2842)
    return
  const r = random(w.seed * 3781),
    side = r() < 0.5 ? 1 : -1
  const x = side * (w.width / 2 - 0.268),
    h = w.h - 0.12
  const metal = [0x746863, 0x827976, 0x706358, 0x9f9b90, 0x554c46][w.seed % 5]
  if (r() < 0.48) {
    box(x, h * 0.5 + 0.116, 0.192, 0.085, h - 0.272, 0.093, metal)
    for (let y = 0.466; y < h - 0.08; y += 2.25) box(x, y, 0.186, 0.133, 0.047, 0.161, 0x514943)
    box(x, 0.242, 0.245, 0.09, 0.213, 0.092, metal, -0.61)
    box(x, h - 0.143, 0.131, 0.118, 0.15, 0.217, 0x615c55)
  }
  if (r() < 0.52) {
    const a = x - side * 0.231,
      b = 1.47 + r() * 0.56
    box(a, b, 0.121, 0.273, 0.401, 0.133, 0x514d47)
    box(a, b, 0.201, 0.257, 0.363, 0.052, 0xaaa89d)
    box(a, b + 0.051, 0.232, 0.171, 0.123, 0.023, 0x354145)
    box(a, b + 0.055, 0.246, 0.12, 0.067, 0.018, 0x879492)
    box(a, b * 0.5, 0.139, 0.028, b, 0.03, 0x62615e)
    for (let j = 0; j < 3; j++) box(a, b - 0.106 - j * 0.02, 0.232, 0.095, 0.009, 0.019, 0x645951)
  }
  if (r() < 0.48 && h > 5.28) {
    const y = Math.min(h - 0.33, 4.65 + r() * 1.64),
      len = w.width
    for (let j = 0; j < 2; j++) {
      let prev
      for (let i = 0; i <= 8; i++) {
        const t = i / 8,
          yy = y + 0.072 * j - 4 * t * (1 - t) * (0.17 + j * 0.045)
        const p = [(t - 0.5) * len, yy, 0.233]
        if (prev)
          quad(prev, p, [p[0], p[1] + 0.017, 0.235], [prev[0], prev[1] + 0.017, 0.235], 0x332c2b)
        prev = p
      }
    }
    box(x, y, 0.169, 0.18, 0.28, 0.164, 0x524840)
  }
}
