import { sample } from './path'
import { isPhone } from './gpuMemory'
import { acabadoGenero } from './acabadoGenero'
import { HIERRO, MADERA, TELA, conMateria } from './materia'
import { lona } from './generoCalle'
import { sobreMuro } from './surtidoTiendas'
import { alPie, azar, cubo, enPercha, fardo, frente, sobreMesa, tinte } from './generoMercado'

// Los dos bordes de la feria ocupan anchos distintos. Las lonas cuelgan
// de la cubierta y de puntales sobre el cordón, sin cerrar el paso central.
const frames = []
for (const side of [1, -1]) {
  for (let m = 1506 + (side > 0 ? 0 : 1), j = 0; m < 1593; j++) {
    const span = 3.26 + Math.sin(j * 7.37 + side) * 0.59
    const { x, z, yaw } = sample(m)
    const c = Math.cos(yaw),
      s = Math.sin(yaw),
      off = side === 1 ? 2.65 : -3.55
    frames.push({ x: x + c * off, z: z - s * off, c, s, span, side, m, j })
    m += span + 0.08 + (j % 7 === 3 ? 1.87 : 0)
  }
}

export function marketBlocked(x, z) {
  if (Math.abs(x - frames[10].x) > 68 || Math.abs(z - frames[10].z) > 35) return false
  for (const f of frames) {
    const u = x - f.x,
      v = z - f.z
    if (Math.abs(u * f.c - v * f.s) < 0.49 && Math.abs(u * f.s + v * f.c) < f.span * 0.5 + 0.12)
      return true
  }
  return false
}

// Plástico blanco curado al sol, azul y naranja: los colores que cubren la
// cuadra en las panorámicas de agosto de 2015.
const lonas = [0xe9e4d6, 0x2f6ea8, 0xf0ece1, 0xd9772f, 0xdcd6c4, 0x2f6ea8, 0xb23f34, 0xeee9da, 0x3f8f8a, 0xe4dcc6, 0xcfc8b6]
const tablas = [0x734132, 0x365263, 0x7d5a3a, 0x977952, 0x4f6b57]
const manteles = [0x9b3432, 0x2f4c78, 0x33716f, 0xc5492f, 0x6b3a78]
// Rubros por acera. Ningún puesto repite el del vecino ni el de enfrente.
const ventas = ['verdura', 'ropa', 'plasticos', 'frutas', 'juguetes', 'especias', 'zapatos', 'golosinas', 'telas', 'mochilas', 'abarrotes', 'jeans', 'frutas', 'gorras', 'perfumeria', 'ferreteria']
const fierro = HIERRO | 0x5d564d, junto = 4

let material = null
export function marketAisle(place) {
  const phone = isPhone()
  for (let n = 0; n < frames.length; ) {
    const grupo = []
    while (n < frames.length && grupo.length < junto && frames[n].side === (grupo[0] || frames[n]).side) grupo.push(frames[n++])
    const eje = sample((grupo[0].m + grupo.at(-1).m) / 2)
    const c0 = Math.cos(eje.yaw), s0 = Math.sin(eje.yaw)
    // Ejes de cada puesto: s de izquierda a derecha y d hacia el pasillo.
    const puesto = (f, paño) => {
      const p = ([s, y, d]) => {
        const X = -f.side * d, Z = f.side * s
        const x = f.x + f.c * X + f.s * Z - eje.x, z = f.z - f.s * X + f.c * Z - eje.z
        return [x * c0 - z * s0, y, x * s0 + z * c0]
      }
      const quad = (a, b, c, d, col) => paño(p(a), p(b), p(c), p(d), col)
      const g = sobreMuro({ quad, box: (s, y, d, w, h, f, c) => cubo({ paño: quad }, s, y - h / 2, d, w, h, f, c) })
      const i = f.j * 3 + (f.side > 0 ? 0 : 7)
      return { g, i, h: 2.49 + Math.sin(i * 3) * 0.14, L: f.span - 0.41, vuelo: f.side > 0 ? 1.7 : 2.3 }
    }
    const malla = (lote) => lote.malla((material ??= conMateria(acabadoGenero())))
    const armazon = place(eje, (b) => {
      if (!b.mesh) return
      const lote = fardo()
      for (const f of grupo) {
        const { g, i, h, L, vuelo } = puesto(f, lote.quad), e = f.span / 2
        for (const k of [-1, 1]) {
          g.viga([k * (e - 0.21), 0.04, 0], [k * (e - 0.21), h + 0.3, 0], 0.044, fierro)
          g.viga([k * (e - 0.21), h + 0.16, 0], [k * (e - 0.21), h - 0.04, vuelo], 0.036, fierro)
          g.viga([k * (e - 0.21), h - 0.65, 0], [k * (e - 0.21), h - 0.03, vuelo - 0.3], 0.03, fierro)
        }
        lona(g, [[-e, h, vuelo], [e, h, vuelo], [e, h + 0.21, -0.12], [-e, h + 0.21, -0.12]], TELA | lonas[i % lonas.length], phone ? { nu: 8, nv: 2, costuras: 1, seed: i, cae: 0.17, polvo: 0.02 } : { nu: 14, nv: 4, costuras: 2, seed: i, cae: 0.17, polvo: 0.02 })
        const c = MADERA | tablas[i % tablas.length]
        cubo({ paño: g.paño }, 0, 0.12, 0, L, 0.56, 0.54, c)
        g.paño([-L / 2, 0.12, -0.27], [L / 2, 0.12, -0.27], [L / 2, 0.68, -0.27], [-L / 2, 0.68, -0.27], tinte(c, 0.8))
        cubo({ paño: g.paño }, 0, 0.68, 0, L + 0.06, 0.05, 0.62, MADERA | 0xa8845c)
      }
      return malla(lote)
    }, 106, true)
    armazon.castShadow = true
    place(eje, (b) => {
      if (!b.mesh) return
      const lote = fardo()
      for (const f of grupo) {
        const { g, i, h, L } = puesto(f, lote.quad), venta = ventas[i % ventas.length], a = L / 2 - 0.02
        const tipo = i % 3
        frente(g, -a, a, tipo ? 0.1 : 0.13, 0.7, 0.3, tipo, tipo ? TELA | manteles[i % manteles.length] : MADERA | tablas[i % tablas.length], azar(i + 90))
        sobreMesa(g, venta, -a, a, 0.732, 0, 0.58, i + 31)
        enPercha(g, venta, -a, a, h - 0.12, 0.34, i + 5)
        const r = azar(i * 7 + 3)
        for (const k of [-1, 1]) if (r() < 0.42) alPie(g, k * (L / 2 - 0.3 - r() * 0.5), 0.52, i * 5 + k)
      }
      return malla(lote)
    }, phone ? 38 : 56, true, null, true)
  }
}
