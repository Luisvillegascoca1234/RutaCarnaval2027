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
const otros = [
  ['#741a25', '#ffebbd'],
  ['#265652', '#eeebe3'],
  ['#172648', '#fff7dc'],
]
const pintura = (id) => palette[stores[id][3]] || otros[id % 3]
const sinRotulo = new Set([0, 1, 2, 3, 9, 10, 15])

// Medidas del cajón de un rótulo sobre la vitrina y, si lo lleva, de su placa colgante.
function cajones(lot) {
  if (sinRotulo.has(lot.front.centerStudy)) return []
  return lot.shops.map(([sign, id]) => {
    const local = lot.zone === 1,
      half = Math.min(3.92, lot.width * 0.241),
      center = (sign * lot.width) / 4
    const [, , name, kind] = stores[id]
    const placa =
      (kind === 'pharmacy' || kind === 'mobile_phone' || name.startsWith('Hotel')) && lot.h > 5.2
    return {
      id,
      center,
      half,
      y: local ? 2.95 : Math.min(lot.h - 0.5, 3.21),
      d: local ? 0.229 : 0.354,
      placa: placa ? center + sign * half * 0.85 : null,
    }
  })
}

// Cajones y herrajes: van con la fachada y se ven desde lejos.
export function shopSigns(lot, box) {
  for (const { id, center, half, y, d, placa } of cajones(lot)) {
    const [paper] = pintura(id)
    box(center, y, d / 2, half * 2 + 0.044, 0.837, d, 0x504943)
    box(center, y, d + 0.004, half * 2 - 0.05, 0.75, 0.024, paper)
    if (placa == null) continue
    for (const by of [3.62, 4.03]) box(placa, by, 0.81, 0.066, 0.063, 1.62, 0x342d31)
    box(placa, 3.82, 0.85, 0.122, 0.482, 1.48, 0x594c49)
    box(placa, 3.82, 0.85, 0.134, 0.42, 1.42, paper)
  }
}

// Letras, filete y cruz: sólo cerca, con las letras de contorno comunes.
export function shopLettering(signs, models, lot, texto) {
  const { x, z, u, v } = lot,
    yaw = Math.atan2(-v, u)
  const pt = (a, b, d) => [x + u * a + v * d, b, z + v * a - u * d]
  const box = (a, b, d, sx, sy, sz, color) =>
    models.box(...pt(a, b, d), sx, sy, sz, color, yaw)
  // Al ancho natural de la letra; sólo se estrecha si no cabe.
  function linea(palabra, alto, max, local, tinta, cursiva) {
    const w = Math.min(max, texto.ancho(palabra, cursiva) * alto * 1.04)
    texto(signs, palabra, w, alto, local, tinta, pt, cursiva)
  }
  for (const { id, center, half, y, d, placa } of cajones(lot)) {
    const [, , name, kind] = stores[id],
      [, ink] = pintura(id)
    const farmacia = kind === 'pharmacy',
      hotel = name.startsWith('Hotel')
    const main = name.replace(/^(Hotel |Farmacias? )/, '').toLocaleUpperCase('es')
    const sub = farmacia ? 'FARMACIA' : hotel ? 'HOTEL' : kind === 'restaurant' ? 'RESTAURANTE' : ''
    const f = d + 0.02,
      cursiva = hotel || kind === 'restaurant' || kind === 'coffee'
    if (id % 3 !== 2)
      for (const s of [-1, 1]) {
        box(center, y + s * 0.33, f, half * 2 - 0.16, 0.012, 0.012, ink)
        box(center + s * (half - 0.08), y, f, 0.012, 0.66, 0.012, ink)
      }
    const cruz = farmacia ? half - 0.42 : 0
    if (farmacia)
      for (const [w, h] of [
        [0.42, 0.14],
        [0.14, 0.42],
      ])
        box(center + cruz, y, f + 0.006, w, h, 0.022, 0x1f8a4c)
    // El texto mira a la calle: de izquierda a derecha es de más a menos.
    const eje = center - (farmacia ? 0.3 : 0),
      max = half * 2 - (farmacia ? 1.3 : 0.5)
    const al = (cx, cy, prof) => (a, b) => [cx - a, cy + b, prof]
    if (sub) {
      linea(sub, 0.115, max * 0.8, al(eje, y + 0.235, f + 0.008), ink)
      linea(main, 0.35, max, al(eje, y - 0.085, f + 0.008), ink, cursiva)
    } else linea(main, 0.4, max, al(eje, y, f + 0.008), ink, cursiva)
    if (placa == null) continue
    for (const k of [1, -1]) {
      const cara = (h) => (a, b) => [placa + k * 0.073, h + b, 0.85 + k * a]
      if (sub) {
        linea(sub, 0.085, 1, cara(3.945), ink)
        linea(main, 0.165, 1.14, cara(3.765), ink, cursiva)
      } else linea(main, 0.2, 1.14, cara(3.82), ink)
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
