import * as T from 'three'
import { random } from '../path'
import { CEMENTO, LOSETA } from './tipos'
import * as rutaEste from './rutaEste'
import * as rutaOeste from './rutaOeste'
import * as ciudad from './ciudad'

// Reparte la losa de una manzana entre sus frentes: cada uno lleva las piezas paralelas a
// su bordillo y su propio material, y dos frentes se juntan a inglete en la esquina.
// Tabla de cada zona: [tipo, color o null, x, z, x, z]. La línea va por el bordillo, con
// metro y medio de holgura, y puede cubrir sólo un trozo de cuadra. Donde dos filas se
// pisan manda la primera, y las del recorrido van antes que las de la ciudad.
const HOLGURA = 2.6, GIRO = Math.cos((13 * Math.PI) / 180), FONDO = 9

const tabla = new Map()
const celda = (x, z) => Math.floor(x / 48) * 4096 + Math.floor(z / 48)
for (const [tipo, color, ...p] of [...rutaEste.aceras, ...rutaOeste.aceras, ...ciudad.aceras])
  for (let i = 0; i + 3 < p.length; i += 2) {
    const [x, z, a, b] = p.slice(i, i + 4), largo = Math.hypot(a - x, b - z)
    const fila = { tipo, color: color ?? tipo[3], x, z, dx: (a - x) / largo, dz: (b - z) / largo, largo }
    const vistas = new Set()
    for (let s = 0; s <= largo + 24; s += 24) for (const [u, v] of [[0, 0], [24, 0], [-24, 0], [0, 24], [0, -24]])
      vistas.add(celda(x + fila.dx * Math.min(s, largo) + u, z + fila.dz * Math.min(s, largo) + v))
    for (const c of vistas) (tabla.get(c) ?? tabla.set(c, []).get(c)).push(fila)
  }

// Lo que dice la tabla de un frente: tramos [desde, hasta, fila] en metros a lo largo.
function tramos({ x, z, dx, dz, largo }) {
  const vistas = new Set(), salida = []
  for (let s = 0; s <= largo; s += 12) for (const f of tabla.get(celda(x + dx * s, z + dz * s)) || []) vistas.add(f)
  for (const f of vistas) {
    if (Math.abs(f.dx * dx + f.dz * dz) < 0.95) continue
    const s = [0, f.largo].map((t) => (f.x + f.dx * t - x) * dx + (f.z + f.dz * t - z) * dz).sort((a, b) => a - b)
    const a = Math.max(0, s[0]), b = Math.min(largo, s[1])
    if (b - a < 1) continue
    const m = (a + b) / 2, lejos = Math.abs((x + dx * m - f.x) * f.dz - (z + dz * m - f.z) * f.dx)
    if (lejos < HOLGURA) salida.push([a < 3 ? -1e3 : a, b > largo - 3 ? 1e3 : b, f])
  }
  return salida
}

// Sin foto ni tabla: lo corriente en Oruro es el cemento que vacía cada vecino.
function corriente(x, z) {
  const r = random((Math.round(x * 7) * 73856093) ^ (Math.round(z * 7) * 19349663))
  r()
  const q = r(), base = q < 0.97 ? CEMENTO : LOSETA
  const c = new T.Color(base[3]), k = 0.88 + 0.2 * r()
  return { tipo: base, color: c.multiplyScalar(k) }
}

function frentes(ring) {
  const n = ring.length, area = ring.reduce((s, [x, z], i) => s + x * ring[(i + 1) % n][1] - z * ring[(i + 1) % n][0], 0), signo = Math.sign(area)
  const lados = []
  ring.forEach(([x, z], i) => {
    const [a, b] = ring[(i + 1) % n], d = Math.hypot(a - x, b - z)
    // Los arcos de esquina no son frente: los parten los dos que se encuentran en ella.
    if (d > 1.9) lados.push({ x, z, X: a, Z: b, dx: (a - x) / d, dz: (b - z) / d, largo: d })
  })
  // Un frente con quiebros suaves es uno solo.
  const cadenas = []
  for (const l of lados) {
    const c = cadenas.at(-1)
    if (c && c.dx * l.dx + c.dz * l.dz > GIRO && Math.hypot(l.x - c.X, l.z - c.Z) < 2.5) unir(c, l)
    else cadenas.push({ ...l })
  }
  if (cadenas.length > 1) {
    const c = cadenas.at(-1), l = cadenas[0]
    if (c.dx * l.dx + c.dz * l.dz > GIRO && Math.hypot(l.x - c.X, l.z - c.Z) < 2.5) {
      unir(c, l)
      cadenas.shift()
    }
  }
  for (const c of cadenas) (c.nx = -c.dz * signo), (c.nz = c.dx * signo)
  return cadenas
}
function unir(c, l) {
  c.X = l.X
  c.Z = l.Z
  c.largo = Math.hypot(c.X - c.x, c.Z - c.z)
  c.dx = (c.X - c.x) / c.largo
  c.dz = (c.Z - c.z) / c.largo
}

// Recta que separa dos frentes seguidos: la bisectriz de la esquina.
function inglete(a, b) {
  const det = a.dx * b.dz - a.dz * b.dx
  let x = (a.X + b.x) / 2, z = (a.Z + b.z) / 2
  if (Math.abs(det) > 0.25) {
    const t = ((b.x - a.x) * b.dz - (b.z - a.z) * b.dx) / det, X = a.x + a.dx * t, Z = a.z + a.dz * t
    if (Math.hypot(X - x, Z - z) < 8) (x = X), (z = Z)
  }
  let u = a.nx + b.nx, v = a.nz + b.nz
  const L = Math.hypot(u, v)
  if (L < 0.2) (u = a.nx), (v = a.nz)
  else (u /= L), (v /= L)
  return { x, z, u, v }
}

function partir(poligonos, { x, z, u, v }, alcance = FONDO) {
  const salida = []
  for (const p of poligonos) {
    const h = p.map(([a, b]) => {
      const q = (a - x) * v - (b - z) * u
      return Math.abs(q) < 1e-6 ? 0 : q
    })
    if (Math.min(...h) >= 0 || Math.max(...h) <= 0) {
      salida.push(p)
      continue
    }
    const uno = [], otro = [], cruces = []
    p.forEach((a, i) => {
      const j = (i + 1) % p.length, b = p[j]
      if (h[i] >= 0) uno.push(a)
      if (h[i] <= 0) otro.push(a)
      if (!h[i]) cruces.push(a)
      if (h[i] * h[j] < 0) {
        // Siempre en el mismo sentido: dos piezas vecinas dan el mismo punto.
        const [s, e, k, m] = a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]) ? [a, b, h[i], h[j]] : [b, a, h[j], h[i]], t = k / (k - m)
        const c = [s[0] + (e[0] - s[0]) * t, s[1] + (e[1] - s[1]) * t]
        uno.push(c), otro.push(c), cruces.push(c)
      }
    })
    const [s0, s1] = cruces.map(([a, b]) => (a - x) * u + (b - z) * v).sort((a, b) => a - b)
    if (s0 > alcance || s1 < -1.5) salida.push(p)
    else salida.push(uno, otro)
  }
  return salida
}

const aSegmento = ([px, pz], c) => {
  const t = Math.max(0, Math.min(c.largo, (px - c.x) * c.dx + (pz - c.z) * c.dz))
  return Math.hypot(px - c.x - c.dx * t, pz - c.z - c.dz * t)
}

const dentro = (x, z, ring) => {
  let v = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i], [c, d] = ring[j]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) v = !v
  }
  return v
}

// Lo que tapan las casas no se dibuja: el corazón de la manzana, encogido un palmo para que
// siga por debajo del muro. Si no cabe entero dentro de la acera se deja la losa completa.
const SOLAPE = 0.35
export function hueco(acera, casas) {
  const n = casas.length, area = casas.reduce((s, [x, z], i) => s + x * casas[(i + 1) % n][1] - z * casas[(i + 1) % n][0], 0)
  const signo = Math.sign(area), p = casas.filter(([x, z], i) => Math.hypot(casas[(i + 1) % n][0] - x, casas[(i + 1) % n][1] - z) > 0.05), m = p.length
  if (m < 3 || Math.abs(area) < 80) return null
  const u = p.map(([x, z], i) => {
    const [a, b] = p[(i + 1) % m], d = Math.hypot(a - x, b - z)
    return [(a - x) / d, (b - z) / d]
  })
  const corto = p.map(([x, z], i) => {
    const [a, b] = u[(i + m - 1) % m], [c, d] = u[i], k = (SOLAPE * signo) / Math.max(0.3, 1 + a * c + b * d)
    return [x - (b + d) * k, z + (a + c) * k]
  })
  for (const [x, z] of corto) {
    if (!dentro(x, z, acera)) return null
    for (let i = 0, j = acera.length - 1; i < acera.length; j = i++) {
      const [a, b] = acera[j], ex = acera[i][0] - a, ez = acera[i][1] - b, t = Math.max(0, Math.min(1, ((x - a) * ex + (z - b) * ez) / (ex * ex + ez * ez || 1)))
      if (Math.hypot(x - a - ex * t, z - b - ez * t) < 0.05) return null
    }
  }
  // Un pasillo estrecho puede darse la vuelta al encoger.
  const nueva = corto.reduce((s, [x, z], i) => s + x * corto[(i + 1) % m][1] - z * corto[(i + 1) % m][0], 0)
  if (nueva * signo < Math.abs(area) * 0.5 || acera.some(([x, z]) => dentro(x, z, corto))) return null
  return corto
}

// Escribe la losa en el lote de aceras. tinte es un THREE.Color y sólo cuenta en lo corriente.
export function losaPorFrentes(rings, y, lote, tinte) {
  const pts = rings.map((r) => r.map((p) => new T.Vector2(...p))), todos = pts.flat()
  let piezas = T.ShapeUtils.triangulateShape(pts[0], pts.slice(1)).map((t) => t.map((k) => [todos[k].x, todos[k].y]))
  const lados = frentes(rings[0])
  if (lados.length < 1) return
  if (lados.length > 1) lados.forEach((a, i) => (piezas = partir(piezas, inglete(a, lados[(i + 1) % lados.length]))))
  for (const l of lados) {
    l.tramos = tramos(l)
    l.normal = corriente(l.x, l.z)
    for (const [a, b] of l.tramos) for (const s of [a, b]) if (s > 0 && s < l.largo) piezas = partir(piezas, { x: l.x + l.dx * s, z: l.z + l.dz * s, u: l.nx, v: l.nz }, 5)
  }
  const color = new T.Color()
  for (const p of piezas) {
    if (p.length < 3) continue
    // El frente al que pertenece es el que más la toca.
    let suyo = lados[0], cerca = Infinity
    for (const l of lados) {
      const d = p.map((q) => aSegmento(q, l)).sort((a, b) => a - b), e = d[0] + d[1] + 0.02 * d[2]
      if (e < cerca) (cerca = e), (suyo = l)
    }
    const { x, z, dx, dz, nx, nz } = suyo, cx = p.reduce((s, q) => s + q[0], 0) / p.length, cz = p.reduce((s, q) => s + q[1], 0) / p.length
    const s = (cx - x) * dx + (cz - z) * dz, fila = suyo.tramos.find(([a, b]) => s > a && s < b)?.[2] ?? suyo.normal
    const [tipo, paso, fondo] = fila.tipo
    color.set(fila.color)
    if (tinte && fila === suyo.normal) color.multiply(tinte)
    // Cada frente empieza en una pieza distinta de la muestra.
    const salto = Math.floor(Math.abs(x * 3.1 + z * 1.7)) % 211
    const n = lote.p.length / 3
    for (const [a, b] of p) {
      lote.p.push(a, y, b)
      lote.u.push(((a - x) * dx + (b - z) * dz) / paso + salto, ((a - x) * nx + (b - z) * nz) / fondo)
      // El tipo viaja con el rojo hasta que la losa se corta por la rasante.
      lote.c.push(color.r + 2 * tipo, color.g, color.b)
    }
    // Mirando hacia arriba, sea cual sea el sentido del contorno.
    const giro = p.reduce((t, [a, b], i) => t + a * p[(i + 1) % p.length][1] - b * p[(i + 1) % p.length][0], 0) < 0
    for (let k = 2; k < p.length; k++) giro ? lote.i.push(n, n + k - 1, n + k) : lote.i.push(n, n + k, n + k - 1)
  }
}

// Cada corte por la rasante repite sus vértices en las dos caras vecinas: aquí se juntan.
function soldar({ p, i, u, c }) {
  const n = p.length / 3, P = Float32Array.from(p), U = Float32Array.from(u), bits = new Int32Array(P.buffer), bitsU = new Int32Array(U.buffer)
  let talla = 1
  while (talla < n * 2) talla *= 2
  const tabla = new Int32Array(talla).fill(-1), destino = new Uint32Array(n)
  let m = 0
  for (let k = 0; k < n; k++) {
    const a = bits[3 * k], y = bits[3 * k + 1], b = bits[3 * k + 2], d = bitsU[2 * k], e = bitsU[2 * k + 1], rojo = c[3 * k]
    let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(d, 83492791) ^ Math.imul(e, 50331653)) >>> 0
    h = (h ^ (h >>> 15)) & (talla - 1)
    for (; ; h = (h + 1) & (talla - 1)) {
      const q = tabla[h]
      if (q < 0) {
        tabla[h] = m
        bits[3 * m] = a, bits[3 * m + 1] = y, bits[3 * m + 2] = b
        bitsU[2 * m] = d, bitsU[2 * m + 1] = e
        for (let j = 0; j < 3; j++) c[3 * m + j] = c[3 * k + j]
        destino[k] = m++
        break
      }
      if (bits[3 * q] === a && bits[3 * q + 2] === b && bitsU[2 * q] === d && bitsU[2 * q + 1] === e && bits[3 * q + 1] === y && Math.abs(c[3 * q] - rojo) < 1e-5) {
        destino[k] = q
        break
      }
    }
  }
  const indice = new Uint32Array(i.length)
  for (let k = 0; k < i.length; k++) indice[k] = destino[i[k]]
  return { p: P.slice(0, 3 * m), u: U.slice(0, 2 * m), c, m, i: indice }
}

// Color y tipo en cuatro bytes por vértice.
export function mallaAceras(lote, material) {
  const { p, i, u, c, m } = soldar(lote)
  const datos = new Uint8Array(m * 4)
  for (let k = 0, j = 0; k < 3 * m; k += 3) {
    const tipo = Math.floor(c[k] / 2 + 1e-4)
    datos[j++] = Math.min(255, Math.max(0, (c[k] - 2 * tipo) * 255 + 0.5))
    datos[j++] = Math.min(255, c[k + 1] * 255 + 0.5)
    datos[j++] = Math.min(255, c[k + 2] * 255 + 0.5)
    datos[j++] = tipo
  }
  const g = new T.BufferGeometry()
  g.setIndex(new T.BufferAttribute(i, 1))
  g.setAttribute('position', new T.BufferAttribute(p, 3))
  g.setAttribute('uv', new T.BufferAttribute(u, 2))
  g.setAttribute('color', new T.BufferAttribute(datos, 4, true))
  // Una losa mira al cielo: la normal cabe en cuatro bytes.
  const normales = new Int8Array(m * 4)
  for (let k = 1; k < normales.length; k += 4) normales[k] = 127
  g.setAttribute('normal', new T.BufferAttribute(normales, 4, true))
  // Ya va cortada por la rasante: que grade.js no la vuelva a cortar por redondeo.
  g.userData.sinCortes = true
  const malla = new T.Mesh(g, material)
  malla.receiveShadow = true
  return malla
}
