import data from '../startBlocks'
import { random } from '../path'

// La red de calles con su calzada medida entre bordillos. De aquí salen las cosas del asfalto
// que tienen motivo: por dónde pisan las ruedas, cómo giran en los cruces y hasta dónde llega
// cada paño, porque cada cuadra se asfaltó un año distinto.
//   arcos: cuadras de cruce a cruce {puntos, semi, tono, bocas, carriles}
//   nudos: cruces {x, z, brazos: [{arco, fin}]}
const { hypot, abs, min, max, sign } = Math
const G = 32, clave = (i, j) => i * 4096 + j

function indiceDeBordillos() {
  const mapa = new Map()
  for (const [tipo, ...anillos] of data.blocks) {
    if (tipo !== 0) continue
    for (const ring of anillos) {
      let area = 0
      ring.forEach(([x, z], i) => { const [a, b] = ring[(i + 1) % ring.length]; area += x * b - a * z })
      ring.forEach(([x, z], i) => {
        const [a, b] = ring[(i + 1) % ring.length], arista = area > 0 ? [x, z, a, b] : [a, b, x, z]
        for (let u = Math.floor(min(x, a) / G); u <= Math.floor(max(x, a) / G); u++)
          for (let v = Math.floor(min(z, b) / G); v <= Math.floor(max(z, b) / G); v++) {
            const k = clave(u, v)
            mapa.has(k) ? mapa.get(k).push(arista) : mapa.set(k, [arista])
          }
      })
    }
  }
  return mapa
}

// Metros desde (x, z) hasta el primer bordillo en que se entra yendo hacia (nx, nz). Mira
// también un poco hacia atrás: el eje del plano no siempre cae dentro de la calzada.
function alBordillo(mapa, x, z, nx, nz) {
  let cerca = Infinity
  const ax = x - nx * 3, az = z - nz * 3, bx = x + nx * 15, bz = z + nz * 15
  for (let u = Math.floor(min(ax, bx) / G); u <= Math.floor(max(ax, bx) / G); u++)
    for (let v = Math.floor(min(az, bz) / G); v <= Math.floor(max(az, bz) / G); v++)
      for (const [px, pz, qx, qz] of mapa.get(clave(u, v)) || []) {
        const ex = qx - px, ez = qz - pz, cruz = nx * ez - nz * ex
        if (cruz > -1e-6) continue
        const t = ((px - x) * ez - (pz - z) * ex) / cruz, s = ((px - x) * nz - (pz - z) * nx) / cruz
        if (s >= 0 && s <= 1 && t > -3 && t < cerca) cerca = t
      }
  return cerca <= 15 ? cerca : null
}

// Punto y normal a s metros del principio de una línea.
export function enLinea(puntos, s) {
  let i = 1
  for (; i < puntos.length - 1; i++) {
    const L = hypot(puntos[i][0] - puntos[i - 1][0], puntos[i][1] - puntos[i - 1][1])
    if (s <= L) break
    s -= L
  }
  const [x, z] = puntos[i - 1], [a, b] = puntos[i], L = hypot(a - x, b - z), dx = (a - x) / L, dz = (b - z) / L
  return { x: x + dx * s, z: z + dz * s, dx, dz }
}

// El plano trae calles que se cruzan sin compartir punto, como Bolívar y 6 de Octubre: aquí
// se les pone, o ni las ruedas ni el asfalto sabrían que hay un cruce. Las sendas sin nombre
// de las plazas y el paso a desnivel no cortan ninguna calle.
function conCruces(roads) {
  const vias = roads.map(([nombre, tipo, p]) => [nombre, tipo, p]), nuevos = new Map(), celdas = new Map()
  vias.forEach(([nombre, , p], r) => {
    if (nombre && !nombre.startsWith('Paso a Desnivel')) for (let i = 1; i < p.length; i++) {
      const [x, z] = p[i - 1], [a, b] = p[i], s = { r, i, x, z, dx: a - x, dz: b - z, L: hypot(a - x, b - z) }
      for (let u = Math.floor(min(x, a) / G); u <= Math.floor(max(x, a) / G); u++)
        for (let v = Math.floor(min(z, b) / G); v <= Math.floor(max(z, b) / G); v++) {
          const k = clave(u, v)
          celdas.has(k) ? celdas.get(k).push(s) : celdas.set(k, [s])
        }
    }
  })
  const punta = (o, t) => (t < 0.6 ? vias[o.r][2][o.i - 1] : t > o.L - 0.6 ? vias[o.r][2][o.i] : null)
  const poner = (o, t, q) => nuevos.has(o.r) ? nuevos.get(o.r).push([o.i, t, q]) : nuevos.set(o.r, [[o.i, t, q]])
  for (const [k, l] of celdas) l.forEach((a, n) => {
    for (let m = n + 1; m < l.length; m++) {
      const b = l[m], c = a.dx * b.dz - a.dz * b.dx
      if (a.r === b.r || abs(c) < 0.2 * a.L * b.L) continue
      const s = (((b.x - a.x) * b.dz - (b.z - a.z) * b.dx) / c) * a.L, t = (((b.x - a.x) * a.dz - (b.z - a.z) * a.dx) / c) * b.L
      if (s < -0.6 || t < -0.6 || s > a.L + 0.6 || t > b.L + 0.6) continue
      const x = a.x + (a.dx * s) / a.L, z = a.z + (a.dz * s) / a.L, pa = punta(a, s), pb = punta(b, t)
      if ((pa && pb) || clave(Math.floor(x / G), Math.floor(z / G)) !== k) continue
      const q = pa || pb || [x, z]
      if (!pa) poner(a, s, q)
      if (!pb) poner(b, t, q)
    }
  })
  for (const [r, l] of nuevos) {
    const p = [...vias[r][2]]
    for (const [i, , q] of l.sort((a, b) => b[0] - a[0] || b[1] - a[1])) if (!p.includes(q)) p.splice(i, 0, q)
    vias[r][2] = p
  }
  // Las vueltas sin nombre son el contorno de una plaza o un estacionamiento, no una calle.
  return vias.filter(([nombre, , p]) => {
    if (nombre) return true
    const largo = p.reduce((t, q, i) => t + (i ? hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0)
    return hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]) > 0.4 * largo
  })
}

let hecha = null
export function red() {
  if (hecha) return hecha
  const calles = conCruces(data.roads)
  const id = ([x, z]) => Math.round(x * 5) + ',' + Math.round(z * 5), grado = new Map()
  for (const [, , p] of calles) p.forEach((q, i) => grado.set(id(q), (grado.get(id(q)) || 0) + (i && i < p.length - 1 ? 2 : 1)))
  const bordes = indiceDeBordillos(), arcos = [], nudos = new Map()
  for (const [nombre, tipo, p] of calles) {
    let desde = 0
    for (let i = 1; i < p.length; i++) {
      if (i < p.length - 1 && grado.get(id(p[i])) < 3) continue
      const puntos = p.slice(desde, i + 1).filter((q, k, l) => !k || hypot(q[0] - l[k - 1][0], q[1] - l[k - 1][1]) > 0.3)
      desde = i
      const largo = puntos.reduce((s, q, k) => s + (k ? hypot(q[0] - puntos[k - 1][0], q[1] - puntos[k - 1][1]) : 0), 0)
      if (puntos.length < 2 || largo < 1) continue
      const arco = { nombre, tipo, puntos, largo, bocas: [0, 0] }
      medir(arco, bordes)
      arcos.push(arco)
      for (const fin of [0, 1]) {
        const q = puntos[fin ? puntos.length - 1 : 0], k = id(q)
        if (!nudos.has(k)) nudos.set(k, { x: q[0], z: q[1], brazos: [] })
        nudos.get(k).brazos.push({ arco, fin })
      }
    }
  }
  for (const n of nudos.values()) abrirBocas(n)
  for (const a of arcos) {
    const [m, n] = a.bocas, sobra = m + n + 2 - a.largo
    // Entre dos cruces pegados no hay cuadra: se reparten el hueco.
    if (sobra > 0) a.bocas = [max(0.5, m - sobra / 2), max(0.5, n - sobra / 2)]
    a.corta = a.largo - a.bocas[0] - a.bocas[1] < 5
  }
  for (const n of nudos.values()) n.giros = girosDe(n)
  return (hecha = { arcos, nudos: [...nudos.values()] })
}

// Casi todas las calles son de un sentido: en cada cruce sólo se dobla por algunas esquinas,
// y en las otras se queda el polvo.
function girosDe({ brazos, x, z }) {
  if (brazos.length < 3) return []
  const orden = [...brazos].sort((a, b) => Math.atan2(a.dz, a.dx) - Math.atan2(b.dz, b.dx)), r = random(abs(Math.round(x * 11 + z * 29)) + 3)
  const libres = orden.map((a, i) => [a, orden[(i + 1) % orden.length]]).filter(([a, b]) => abs(a.dx * b.dz - a.dz * b.dx) > 0.35)
  const punta = (l, k) => (k > 0 ? max(...l) : min(...l))
  return libres.sort(() => r() - 0.5).slice(0, libres.length > 3 ? 2 : 1).map(([a, b]) => {
    const lado = sign(a.dx * b.dz - a.dz * b.dx)
    return enlace(a, punta(a.arco.carriles, lado), b, punta(b.arco.carriles, -lado))
  })
}

function medir(arco, bordes) {
  const { puntos, largo } = arco, medidas = []
  for (const f of [0.25, 0.4, 0.5, 0.6, 0.75]) {
    const { x, z, dx, dz } = enLinea(puntos, largo * f)
    let d = alBordillo(bordes, x, z, -dz, dx), i = alBordillo(bordes, x, z, dz, -dx)
    if (d == null && i == null) continue
    // Avenida partida: del otro lado no hay bordillo, sino la vía o el jardín central.
    if (d == null || d > 6.5 && d > 1.8 * i) d = i == null ? d : max(2.4, i)
    if (i == null || i > 6.5 && i > 1.8 * d) i = max(2.4, d)
    if (d + i > 3.6) medidas.push([(d + i) / 2, (d - i) / 2])
  }
  medidas.sort((a, b) => a[0] - b[0])
  const [semi, centro] = medidas[medidas.length >> 1] || [2.8, 0]
  const r = random(abs(Math.round(puntos[0][0] * 7 + puntos[1][1] * 13)) + 1)
  arco.semi = min(semi, 8)
  arco.centro = centro
  // Asfalto reciente, oscuro; el de hace años, lavado por el sol y con polvo.
  const suerte = r()
  arco.edad = suerte < 0.2 ? 0.15 * r() : suerte < 0.62 ? 0.4 + 0.25 * r() : 0.78 + 0.22 * r()
  arco.carriles = semi < 3.7 ? [0] : semi < 6.2 ? [-0.44 * semi, 0.44 * semi] : [-0.7 * semi, -0.24 * semi, 0.24 * semi, 0.7 * semi]
}

// La boca de cada brazo: hasta dónde entra la calzada de las calles que cruza.
function abrirBocas({ brazos }) {
  for (const b of brazos) {
    const { arco, fin } = b, p = arco.puntos, q = fin ? p[p.length - 1] : p[0], o = fin ? p[p.length - 2] : p[1], L = hypot(o[0] - q[0], o[1] - q[1])
    b.dx = (o[0] - q[0]) / L
    b.dz = (o[1] - q[1]) / L
  }
  for (const b of brazos) {
    let boca = 1.5
    for (const o of brazos) {
      const seno = abs(b.dx * o.dz - b.dz * o.dx)
      if (o !== b && seno > 0.35) boca = max(boca, (o.arco.semi + abs(o.arco.centro)) / seno + 1.6)
    }
    b.boca = b.arco.bocas[b.fin] = min(boca, 16)
  }
}

// Línea paralela al eje de un arco, de boca a boca, a d metros del centro de la calzada.
export function paralela({ puntos, largo, bocas, centro }, d, sobra = 0) {
  const a = bocas[0] - sobra, b = largo - bocas[1] + sobra, s = [a]
  let L = 0
  for (let i = 1; i < puntos.length - 1; i++) {
    L += hypot(puntos[i][0] - puntos[i - 1][0], puntos[i][1] - puntos[i - 1][1])
    if (L > a + 1 && L < b - 1) s.push(L)
  }
  s.push(b)
  return s.map((t) => {
    const p = enLinea(puntos, t), k = p.x - p.dz * (centro + d)
    return [k, p.z + p.dx * (centro + d)]
  })
}

// La cuadra entre sus dos bocas, con las medidas que piden las funciones de uso.js.
export function cuadra(arco) {
  const L = arco.largo - arco.bocas[0] - arco.bocas[1], { dx, dz } = enLinea(arco.puntos, arco.largo / 2)
  return {
    L, semi: arco.semi, giro: Math.atan2(dx, dz), semilla: abs(Math.round(arco.puntos[0][0] * 131 + arco.puntos[0][1] * 17)),
    punto: (s, d) => {
      const p = enLinea(arco.puntos, arco.bocas[0] + s)
      return [p.x - p.dz * (arco.centro + d), p.z + p.dx * (arco.centro + d)]
    },
  }
}

// La entrada a una calle desde el cruce más cercano a (x, z), saliendo con ese rumbo en
// grados: s crece desde la boca hacia dentro de la calle.
export function boca(x, z, rumbo) {
  const n = red().nudos.filter((q) => q.brazos.length > 2).reduce((a, b) => (hypot(b.x - x, b.z - z) < hypot(a.x - x, a.z - z) ? b : a))
  const g = (rumbo * Math.PI) / 180, b = n.brazos.reduce((a, o) => (o.dx * Math.sin(g) - o.dz * Math.cos(g) > a.dx * Math.sin(g) - a.dz * Math.cos(g) ? o : a))
  const c = cuadra(b.arco)
  return b.fin ? { ...c, giro: c.giro + Math.PI, punto: (s, d) => c.punto(c.L - s, -d) } : c
}

// Por dónde cruza una rueda de un brazo a otro: sigue recta o gira cortando la esquina.
function enlace(a, da, b, db) {
  // Los carriles de un brazo se cuentan mirando desde el cruce hacia fuera.
  const sale = (n, d) => {
    const linea = paralela(n.arco, n.fin ? -d : d)
    return n.fin ? linea[linea.length - 1] : linea[0]
  }
  const p = sale(a, da), q = sale(b, db), cruz = a.dx * b.dz - a.dz * b.dx, puntos = []
  let m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  if (abs(cruz) > 0.25) {
    const t = ((q[0] - p[0]) * b.dz - (q[1] - p[1]) * b.dx) / cruz
    if (t < 1 && t > -22) m = [p[0] + a.dx * t, p[1] + a.dz * t]
  }
  for (let k = 0; k <= 9; k++) {
    const t = k / 9, u = 1 - t
    puntos.push([u * u * p[0] + 2 * u * t * m[0] + t * t * q[0], u * u * p[1] + 2 * u * t * m[1] + t * t * q[1]])
  }
  return puntos
}

const aLado = (linea, d) => linea.map(([x, z], i) => {
  const [a, b] = linea[max(0, i - 1)], [e, f] = linea[min(linea.length - 1, i + 1)], L = hypot(e - a, f - b) || 1
  return [x - ((f - b) / L) * d, z + ((e - a) / L) * d]
})

// Canal rojo del mapa de desgaste: 0,8 es el piso tal cual; por debajo, rodado y oscuro; por
// encima, polvo claro. El sombreador lo reescala a 1. Los otros dos canales guardan las sombras y no se tocan.
export const NEUTRO = 0.8
const rojo = (v) => `rgb(${Math.round(255 * v)},255,255)`
export function pintarDesgaste(ctx, metrosPorPunto) {
  const { arcos, nudos } = red()
  const trazar = (p, l) => l.forEach(([x, z], i) => (i ? p.lineTo(x, z) : p.moveTo(x, z)))
  const valor = (edad) => NEUTRO * (0.96 + 0.2 * edad)
  ctx.globalCompositeOperation = 'source-over'
  // Los cruces, con el paño de la calle que los atraviesa: la de más tráfico se asfalta de un tirón.
  for (const { brazos } of nudos) {
    if (brazos.length < 3) continue
    const manda = brazos.reduce((a, b) => (b.arco.semi + (b.arco.tipo === 5 ? 1 : 0) > a.arco.semi + (a.arco.tipo === 5 ? 1 : 0) ? b : a))
    const orden = [...brazos].sort((a, b) => Math.atan2(a.dz, a.dx) - Math.atan2(b.dz, b.dx)), p = new Path2D()
    const esquinas = orden.flatMap((b) => [-1, 1].map((k) => {
      const l = paralela(b.arco, (b.fin ? -k : k) * b.arco.semi)
      return b.fin ? l[l.length - 1] : l[0]
    }))
    trazar(p, esquinas)
    ctx.fillStyle = rojo(valor(manda.arco.edad))
    ctx.fill(p)
  }
  for (const a of arcos) {
    const p = new Path2D()
    trazar(p, [...paralela(a, -a.semi + 0.1), ...paralela(a, a.semi - 0.1).reverse()])
    ctx.fillStyle = rojo(valor(a.edad))
    ctx.fill(p)
  }
  // Las ruedas limpian y pulen. Donde se juntan varias trayectorias el piso está más gastado.
  ctx.globalCompositeOperation = 'multiply'
  ctx.lineCap = 'butt'
  ctx.lineJoin = 'round'
  const rectas = new Path2D(), giros = [new Path2D(), new Path2D(), new Path2D()]
  // En el teléfono las dos ruedas caben en un punto: se pinta la banda entera del coche.
  const gruesa = metrosPorPunto > 1, huella = (p, linea) => { for (const k of gruesa ? [0] : [-0.74, 0.74]) trazar(p, aLado(linea, k)) }
  for (const a of arcos) for (const d of a.carriles) huella(rectas, paralela(a, d))
  for (const { brazos, giros: g } of nudos) {
    brazos.forEach((a, i) => brazos.slice(i + 1).forEach((b) => {
      // Cada brazo mira hacia fuera del cruce: los de enfrente se oponen.
      if (a.dx * b.dx + a.dz * b.dz > -0.8) return
      const A = a.arco.carriles, B = b.arco.carriles, cerca = (l, v) => l.reduce((m, q) => (abs(q - v) < abs(m - v) ? q : m))
      for (const d of A.length >= B.length ? A : B) huella(rectas, enlace(a, cerca(A, d), b, cerca(B, -d)))
    }))
    g.forEach((linea, i) => huella(giros[i % 3], linea))
  }
  // Dos pasadas dan un borde en rampa: el sombreador lo corta fino contra el grano.
  for (const [grupo, v] of [[rectas, 0.86], ...giros.map((g) => [g, 0.91])])
    for (const ancho of gruesa ? [3.4, 1.7] : [1.2, 0.55]) {
      ctx.lineWidth = ancho
      ctx.strokeStyle = rojo(v)
      ctx.stroke(grupo)
    }
  ctx.globalCompositeOperation = 'lighten'
  ctx.fillStyle = 'rgb(122,0,0)'
  ctx.fillRect(-1750, -256, 2048, 2304)
}

// La junta donde acaba un paño y empieza otro de distinto año.
export function juntasDePanos(cinta) {
  for (const { brazos } of red().nudos) {
    if (brazos.length < 3) continue
    const manda = brazos.reduce((a, b) => (b.arco.semi > a.arco.semi ? b : a)).arco.edad
    for (const { arco, fin } of brazos) {
      if (abs(arco.edad - manda) < 0.2 || arco.corta) continue
      const borde = [-1, 1].map((k) => { const l = paralela(arco, k * (arco.semi - 0.15)); return fin ? l[l.length - 1] : l[0] })
      cinta(borde[0], borde[1])
    }
  }
}
