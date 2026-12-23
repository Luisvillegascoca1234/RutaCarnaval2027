// Lados de cada manzana y parejas de cuadras que se siguen a los dos lados de un
// cruce. Lo comparten continuidad.mjs, desfases.mjs y test-cuadras.js.
import { readFile, readdir } from 'node:fs/promises'

const { hypot, abs, sign, atan2, PI, floor, min, max } = Math
const G = 40
export const area = (r) => r.reduce((s, [x, z], i) => { const [a, b] = r[(i + 1) % r.length]; return s + x * b - a * z }, 0)
export const dentroDe = (ring, x, z) => {
  let d = false
  ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; if ((p[1] > z) !== (q[1] > z) && x < ((q[0] - p[0]) * (z - p[1])) / (q[1] - p[1]) + p[0]) d = !d })
  return d
}

// Todos los anillos giran igual: a la izquierda de cada arista queda el interior y un
// desplazamiento positivo retira el muro de la calle. Lado: aristas seguidas que casi
// no giran; los menores de seis metros son chaflanes.
export function manzanas(lista) {
  const anillos = lista.map(([tipo, ring, fuente], k) => {
    if (area(ring) < 0) { ring = [...ring].reverse(); fuente = fuente && [...fuente].reverse() }
    const n = ring.length, e = ring.map((p, i) => {
      const q = ring[(i + 1) % n], L = hypot(q[0] - p[0], q[1] - p[1]) || 1e-6
      return { p, q, L, ux: (q[0] - p[0]) / L, uz: (q[1] - p[1]) / L, i, k, tipo }
    })
    return { tipo, ring, fuente, e, k, x0: min(...ring.map((p) => p[0])), x1: max(...ring.map((p) => p[0])), z0: min(...ring.map((p) => p[1])), z1: max(...ring.map((p) => p[1])) }
  })
  const lados = []
  for (const r of anillos) {
    const [x, z] = r.ring[0]
    // Los patios son anillos dentro de otra manzana: ni dan a una calle ni se mueven.
    r.patio = anillos.some((o) => o !== r && o.tipo === r.tipo && x > o.x0 && x < o.x1 && z > o.z0 && z < o.z1 && r.x1 - r.x0 < o.x1 - o.x0 && dentroDe(o.ring, x, z))
    // Isletas y medianas: bordillo sin manzana dentro. Lo que llevan encima
    // (arriates, bancos) no sigue a ningún muro, así que se quedan quietas.
    r.isla = !r.tipo && !r.patio && !anillos.some((o) => o.tipo === 1 && o.x0 > r.x0 - 1 && o.x1 < r.x1 + 1 && o.z0 > r.z0 - 1 && o.z1 < r.z1 + 1
      && abs(area(o.ring)) > 6 * hypot(o.x1 - o.x0, o.z1 - o.z0) && o.ring.some((p) => dentroDe(r.ring, ...p)))
    const n = r.e.length, gira = (i) => { const a = r.e[(i + n - 1) % n], b = r.e[i]; return a.ux * b.ux + a.uz * b.uz < 0.94 }
    const ini = max(0, r.e.findIndex((_, i) => gira(i)))
    let l = null
    for (let j = 0; j < n; j++) {
      const a = r.e[(ini + j) % n]
      if (!l || gira(a.i)) lados.push(l = { r, k: r.k, tipo: r.tipo, aristas: [], L: 0, id: lados.length })
      a.s0 = l.L; l.L += a.L; l.aristas.push(a); a.lado = l
    }
  }
  return { anillos, lados }
}

export function indice(as) {
  const m = new Map()
  for (const a of as) for (let i = floor(min(a.p[0], a.q[0]) / G); i <= floor(max(a.p[0], a.q[0]) / G); i++) for (let j = floor(min(a.p[1], a.q[1]) / G); j <= floor(max(a.p[1], a.q[1]) / G); j++) {
    const c = i + ',' + j
    if (!m.has(c)) m.set(c, [])
    m.get(c).push(a)
  }
  return m
}
export function rayo(mapa, x, z, dx, dz, lejos = 45, vale) {
  let mejor = null, d = lejos
  const I = floor(x / G), J = floor(z / G)
  for (let i = I - 1; i <= I + 1; i++) for (let j = J - 1; j <= J + 1; j++) for (const a of mapa.get(i + ',' + j) || []) {
    const D = dx * a.uz - dz * a.ux
    if (abs(D) < 1e-9) continue
    const wx = a.p[0] - x, wz = a.p[1] - z, t = (wx * a.uz - wz * a.ux) / D, s = (wx * dz - wz * dx) / D
    if (t > 1e-6 && s >= 0 && s <= a.L && t < d && (!vale || vale(a))) { d = t; mejor = { a, d: t, s } }
  }
  return mejor
}

// El muro de una cuadra se prolonga hasta el centro del cruce y el de la siguiente
// también: el salto es lo que los separa ahí. Medido así, un giro suave no cuenta.
export function parejas(lados, tope = 9) {
  const cabos = lados.filter((l) => l.L > 8 && !l.r.patio).map((l) => {
    const largas = l.aristas.filter((a) => a.L > 5), a = largas[0] || l.aristas[0], b = largas.at(-1) || l.aristas.at(-1)
    return { l, p: a.p, v: [a.ux, a.uz], q: b.q, u: [b.ux, b.uz] }
  })
  const casillas = new Map(), casa = (x, z) => floor(x / G) + ',' + floor(z / G)
  for (const c of cabos) { const k = casa(...c.p); if (!casillas.has(k)) casillas.set(k, []); casillas.get(k).push(c) }
  const seguir = (A) => {
    let m = null
    const I = floor(A.q[0] / G), J = floor(A.q[1] / G)
    for (let i = I - 1; i <= I + 1; i++) for (let j = J - 1; j <= J + 1; j++) for (const B of casillas.get(i + ',' + j) || []) {
      if (B.l.k === A.l.k || B.l.tipo !== A.l.tipo) continue
      const giro = abs(atan2(A.u[0] * B.v[1] - A.u[1] * B.v[0], A.u[0] * B.v[0] + A.u[1] * B.v[1]))
      if (giro > 0.21) continue
      const X = B.p[0] - A.q[0], Z = B.p[1] - A.q[1], W = hypot(A.u[0] + B.v[0], A.u[1] + B.v[1]), w = [(A.u[0] + B.v[0]) / W, (A.u[1] + B.v[1]) / W]
      const g = X * w[0] + Z * w[1]
      if (g < 5 || g > 36 || (m && g >= m.g)) continue
      const h = g / 2, a = [A.q[0] + A.u[0] * h, A.q[1] + A.u[1] * h], b = [B.p[0] - B.v[0] * h, B.p[1] - B.v[1] * h]
      const t = (b[0] - a[0]) * -w[1] + (b[1] - a[1]) * w[0]
      if (abs(t) > tope) continue
      m = { A: A.l, B: B.l, g, t, giro: giro * 180 / PI, x: (A.q[0] + B.p[0]) / 2, z: (A.q[1] + B.p[1]) / 2, rumbo: Math.round((atan2(w[0], -w[1]) * 180 / PI + 360) % 360) % 360 }
    }
    return m
  }
  const m = cabos.map(seguir).filter(Boolean), mejor = new Map()
  for (const p of m) if (!mejor.has(p.B) || mejor.get(p.B).g > p.g) mejor.set(p.B, p)
  return m.filter((p) => mejor.get(p.B) === p)
}

// Excepciones comprobadas, un fichero por zona:
//   quiebre|x|z|rumbo|prueba        salto real, se deja
//   salto|x|z|rumbo|metros|prueba   salto real de otro tamaño, con el signo del detector
//   falso|x|z|rumbo|motivo          no son la misma línea de calle
//   alinear|x|z|rumbo|prueba        error nuestro aunque pase de 3,5 m
//   dudoso|x|z|rumbo|prueba         puede ser un quiebre, pero sólo lo dice la ortofoto y es de menos de 2 m: se alinea
//   ancho|x|z|metros|prueba         ancho entre muros vuelto a medir
//   fijo|x|z|radio|motivo           muros que no se mueven
// El rumbo distingue una acera de la otra; * son todas las del cruce.
export async function excepciones(carpeta = new URL('.', import.meta.url)) {
  const todas = []
  for (const f of (await readdir(carpeta)).filter((n) => /^quiebres-.*\.txt$/.test(n)).sort())
    for (const l of (await readFile(new URL(f, carpeta), 'utf8')).split('\n')) {
      if (!l.trim() || l[0] === '#') continue
      const [tipo, x, z, v, ...resto] = l.split('|').map((c) => c.trim()), metros = tipo === 'salto' ? +resto.shift() : 0
      if (!['quiebre', 'salto', 'falso', 'alinear', 'dudoso', 'ancho', 'fijo'].includes(tipo) || !resto.join('') || Number.isNaN(+x + +z + metros)) throw Error(`${f}: línea mal escrita o sin prueba: ${l}`)
      todas.push({ tipo, x: +x, z: +z, v, metros, prueba: resto.join('|'), f })
    }
  return todas
}
export const casa = (lista, p, tipos) => lista.find((e) => tipos.includes(e.tipo) && hypot(e.x - p.x, e.z - p.z) < 10 && (e.v === '*' || abs(((+e.v - p.rumbo + 540) % 360) - 180) < 20))

export async function mundo(raiz = process.cwd(), nombres = ['startBlocks']) {
  const { createServer } = await import('vite')
  const v = await createServer({ root: raiz, configFile: false, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
  try { return await Promise.all(nombres.map((n) => v.ssrLoadModule(`/src/world/${n}.js`))) } finally { await v.close() }
}
export const abiertas = (bloques, tipo) => bloques.filter((b) => b[0] === tipo).flatMap(([t, ...r]) => r.map((a) => [t, a]))
