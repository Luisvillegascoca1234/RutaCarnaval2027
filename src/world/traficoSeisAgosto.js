import { clear, profileAt, random, sample } from './path'
import { views, registerView } from './references'

// Estacionamiento cotidiano en ambas orillas y tráfico circulante normal
// en las dos calzadas de la Av. 6 de Agosto (sentido norte al este, sur al oeste).
const cruces = [
  187, 292, 336, 416, 558, 673, 755, 786, 840, 901, 929, 1026, 1093, 1223, 1319, 1384, 1490,
]

const tiposParqueo = [
  'sedan',
  'wagon',
  'compact',
  'hatch',
  'sedan',
  'pickup',
  'jeep',
  'taxi',
  'wagon',
  'micro',
  'compact',
  'sedan',
]
const tiposTrafico = [
  'sedan',
  'micro',
  'wagon',
  'taxi',
  'compact',
  'hatch',
  'pickup',
  'sedan',
  'micro',
  'jeep',
]
const colores = [
  0xf2f1ea, 0xb1b6ba, 0x7d848c, 0xd8d5ca, 0x2c384a, 0x8d232b, 0x394b44, 0x9aa4ac,
  0x574c45, 0xf2f1ea, 0x3b485c, 0xc3b497, 0x6b2832, 0x23272e,
]
const franjas = [0x177049, 0x1b5c96, 0xb5302a, 0x1d7b74, 0x8f2c3c, 0x28568f]

export function traficoSeisAgosto(cars, place, city) {
  const r = random(6084201)
  const pick = (a) => a[Math.floor(r() * a.length)]
  const cameras = views
    .filter((view) => view.at < 1490)
    .map((view) => registerView(view, () => false))

  const close = (a, x, z, margin) =>
    Math.abs((x - a.x) * a.c - (z - a.z) * a.s) < a.w + margin &&
    Math.abs((x - a.x) * a.s + (z - a.z) * a.c) < a.l + margin

  function intentar(m, d, kind, color, yaw, stripe) {
    const side = Math.sign(d)
    const curb = side > 0 ? profileAt(m).left : profileAt(m).right
    place(m, d, kind, color, yaw)
    const v = cars.at(-1)
    let lat = d
    if (Math.abs(lat) + v.w + 0.14 > curb) {
      lat = side * (curb - v.w - 0.22)
      cars.pop()
      place(m, lat, kind, color, yaw)
    }
    const cur = cars.at(-1)
    if (Math.abs(lat) + cur.w + 0.08 > curb) {
      cars.pop()
      return false
    }
    const minCentro = m < 295 ? 0.95 : 2.25
    if (Math.abs(lat) - cur.w < minCentro) {
      cars.pop()
      return false
    }
    if (cameras.some((p) => close(cur, p.x, p.z, 1.45))) {
      cars.pop()
      return false
    }
    if (
      cars.some(
        (a) =>
          a !== cur &&
          Math.abs(cur.m - a.m) < cur.l + a.l + 0.95 &&
          Math.abs((cur.x - a.x) * a.c - (cur.z - a.z) * a.s) < a.w + cur.w + 0.48,
      )
    ) {
      cars.pop()
      return false
    }
    for (const h of [-cur.l, 0, cur.l]) {
      const x = cur.x + cur.s * h
      const z = cur.z + cur.c * h
      if (!clear(x, z)) {
        cars.pop()
        return false
      }
      for (const a of [-cur.w - 0.12, cur.w + 0.12]) {
        if (city.blocked(x + a * cur.c, z - a * cur.s)) {
          cars.pop()
          return false
        }
      }
    }
    cur.stripe = stripe || pick(franjas)
    cur.destination = m > 890 ? 'market' : 'center'
    return true
  }

  // 1. Filas continuas de coches estacionados junto a ambos bordillos.
  // En la orilla este desde Villarroel hasta Ayacucho; en la oeste desde Aroma
  // hasta Junín (antes de los puestos de la feria).
  for (const side of [1, -1]) {
    const desde = side === 1 ? 212 : 308
    const hasta = side === 1 ? 1205 : 1285
    const yawBase = side === 1 ? Math.PI : 0
    for (let m = desde; m < hasta; ) {
      if (cruces.some((c) => Math.abs(c - m) < 13.5)) {
        m += 5.5
        continue
      }
      // Huecos ocasionales para garajes y paradas.
      if (r() < 0.2) {
        m += 7.5 + r() * 6
        continue
      }
      const kind = pick(tiposParqueo)
      const color = kind === 'taxi' || kind === 'micro' ? 0xf3f2eb : pick(colores)
      const curb = side === 1 ? profileAt(m).left : profileAt(m).right
      const d = side * (curb - 1.05)
      const yaw = yawBase + (r() - 0.5) * 0.035
      intentar(m, d, kind, color, yaw, pick(franjas))
      m += 5.9 + r() * 2.4
    }
  }

  // 2. Tráfico normal circulando por las dos calzadas (norte al este, sur al oeste),
  // dejando despejados los cruces, el rombo escolar y las flechas de giro.
  const zonasLibres = [
    [391, 442], // Rodríguez (flechas y PARE)
    [524, 590], // León (rombo escolar y flechas)
    [648, 697], // 1.º de Noviembre
    [912, 947], // U.E. Mario Flores (rombo amarillo, PARE y cebra)
    [1002, 1050], // Caro
  ]
  for (const side of [1, -1]) {
    const desde = side === 1 ? 222 : 316
    const hasta = 1265
    const yawBase = side === 1 ? Math.PI : 0
    let carril = 0
    for (let m = desde; m < hasta; m += 25 + r() * 20) {
      if (cruces.some((c) => Math.abs(c - m) < 15)) continue
      if (zonasLibres.some(([a, b]) => m > a && m < b)) continue
      const kind = pick(tiposTrafico)
      const color = kind === 'taxi' || kind === 'micro' ? 0xf3f2eb : pick(colores)
      // Alternar entre carril interior (junto a la vía) y exterior (junto a los estacionados).
      // Entre Villarroel y Aroma (m < 295) la calzada este mide ~8,4 m entre la vía y el bordillo.
      const d =
        side === 1
          ? m < 295
            ? carril % 2
              ? 2.15
              : -1.95
            : m < 325
              ? 3.55
              : carril % 2
                ? 6.15
                : 3.55
          : carril % 2
            ? -6.35
            : -3.7
      carril++
      intentar(m, d, kind, color, yawBase + (r() - 0.5) * 0.02, pick(franjas))
    }
  }

  // 3. Vehículos circulando hacia el sur por el carril interior (este) de la
  // calzada oeste junto a Plazuela Jach'a Flores, despejando los estacionados en el bordillo oeste.
  const yawO = -0.04
  const csO = Math.cos(yawO),
    snO = Math.sin(yawO)
  for (const [z, carrilX, kind, color, stripe] of [
    [224, 1.45, 'taxi', 0xf3f2eb, 0x177049],
    [252, 1.45, 'hatch', 0x2c384a, 0xb5302a],
    [270, 1.45, 'compact', 0x9aa4ac, 0x1b5c96],
  ]) {
    const x = -85.5 - (z - 191) * 0.04 + carrilX
    const mAprox = 200 + (z - 191)
    place(mAprox, 0, kind, color, 0)
    const cur = cars.at(-1)
    cur.x = x
    cur.z = z
    cur.c = csO
    cur.s = snO
    cur.side = -1
    cur.stripe = stripe
    cur.destination = 'center'
    if (
      cameras.some((p) => close(cur, p.x, p.z, 1.45)) ||
      city.blocked(x, z) ||
      city.blocked(x - cur.w * csO, z + cur.w * snO) ||
      city.blocked(x + cur.w * csO, z - cur.w * snO)
    ) {
      cars.pop()
    }
  }
}
