// Género en relieve de los puestos del mercado de la Bolívar: lo que se apila
// sobre la mesa y lo que cuelga del larguero. Todo son paños sueltos con las
// caras que ve el comprador, y sólo se construyen de cerca.
// s corre a lo largo del puesto, y sube y d sale hacia el comprador.
import * as T from 'three'
import { random as serie } from './path'
import { isPhone } from './gpuMemory'
import { HIERRO, MADERA, TELA, Tinta, coloresConMateria, de, rojoMarcado } from './materia'
import { balde, bolsa, botella, carton, estuche, golosinas, lata, refrescos, ristra } from './generoCalle'
import { cajon, costal, frutas, pantalon, pollera } from './surtidoTiendas'
import { prenda } from './prendas'

const { sin, cos, PI, floor, max, min, round } = Math
const lados = [-1, 1], fino = !isPhone()
// La serie del juego arranca casi igual con semillas vecinas: se revuelven antes.
export const azar = (n) => {
  const r = serie(Math.imul((floor(n) + 7) ^ 0x5bd1e995, 0x9e3779b1) >>> 0)
  r()
  return r
}
const una = (r, l) => l[floor(r() * l.length)]
// Aclara u oscurece un color sin perder de qué está hecha la pieza.
export function tinte(c, f) {
  let r = c - (c % 16777216)
  for (const s of [16, 8, 0]) r += min(255, round(((c >> s) & 255) * f)) << s
  return r
}
const ropa = de(TELA, [0xa92f4c, 0x35598f, 0xcdb68e, 0x2f8a83, 0x7d4391, 0xece6d9, 0x2b2e38, 0xd6532f, 0x6d9ac2, 0xe3aa47, 0xe08aa2, 0x4a8a5f, 0xd8343b, 0x8fc0c9])
const vivos = [0xd8343b, 0x2d7fc1, 0xf0b429, 0x3f9c56, 0xe65d8b, 0x8a4fa3, 0xe2662e, 0x1fa3a3]
const denim = de(TELA, [0x2f4a6e, 0x223450, 0x5a7ea3, 0x3b3f4a, 0x7da0bd])
const lanas = de(TELA, vivos), madera = MADERA | 0xa98a62, fierro = HIERRO | 0x7d8080
const aguayos = [[0xc4283a, 0xf0b429, 0x1c1d22], [0x7d2f86, 0x3f9c56, 0xf3e3c8], [0x2b57a3, 0xe2662e, 0xf0c64a], [0x1f6e6a, 0xe65d8b, 0xf3e3c8], [0x24262d, 0xd8343b, 0x3f9c56]].map((t) => de(TELA, t))
const pelajes = [[0xb9814c, 0xefd9b4], [0xe9dfcc, 0xf3c6cf], [0x7a4a2c, 0xd9b588], [0xe08aa5, 0xfbe0e6], [0x8fb9cf, 0xeaf4f6], [0xd9a04a, 0xfbecc4]].map((t) => de(TELA, t))

// Fardo de caras sueltas para los puestos que no pertenecen a una casa.
const tinta = new Tinta()
export function fardo() {
  const p = [], c = [], i = []
  const quad = (a, b, e, d, col) => {
    const n = p.length / 3
    tinta.set(col)
    p.push(...a, ...b, ...e, ...d)
    for (let k = 0; k < 4; k++) c.push(rojoMarcado(tinta), tinta.g, tinta.b)
    i.push(n, n + 1, n + 2, n, n + 2, n + 3)
  }
  return {
    quad,
    malla(material) {
      const g = new T.BufferGeometry()
      g.setIndex(i)
      g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
      coloresConMateria(g, c)
      g.computeVertexNormals()
      return new T.Mesh(g, material)
    },
  }
}

// Cinco caras de un cajón: la de atrás nunca se ve.
function cubo({ paño }, s, y, d, w, h, f, c, luz = 1.1) {
  const a = s - w / 2, b = s + w / 2, e = d + f / 2, t = d - f / 2, u = y + h
  paño([a, y, e], [b, y, e], [b, u, e], [a, u, e], c)
  paño([a, u, e], [b, u, e], [b, u, t], [a, u, t], tinte(c, luz))
  paño([a, y, t], [a, y, e], [a, u, e], [a, u, t], tinte(c, 0.82))
  paño([b, y, e], [b, y, t], [b, u, t], [b, u, e], tinte(c, 0.82))
}
const cara = ({ paño }, s, y, d, w, h, c, cae = 0) => paño([s - w / 2, y, d], [s + w / 2, y, d], [s + w / 2, y + h, d - cae], [s - w / 2, y + h, d - cae], c)

// Pila de ropa doblada: cada pieza asoma su lomo redondo y su sombra.
function pila(g, r, s, y, d, w, f, n, gama, franjas) {
  let alto = y
  for (let k = 0; k < n; k++) {
    const h = 0.042 + r() * 0.02, c = una(r, gama), e = d + f / 2 + (r() - 0.5) * 0.02, l = s - w / 2 + (r() - 0.5) * 0.016, q = l + w
    g.paño([l, alto, e - 0.012], [q, alto, e - 0.012], [q, alto + h * 0.46, e + 0.012], [l, alto + h * 0.46, e + 0.012], tinte(c, 0.74))
    g.paño([l, alto + h * 0.46, e + 0.012], [q, alto + h * 0.46, e + 0.012], [q, alto + h, e - 0.01], [l, alto + h, e - 0.01], tinte(c, 1.06))
    if (fino && franjas) for (let j = 0; j < 4; j++) {
      const a = l + w * (0.06 + j * 0.24), col = franjas[j % franjas.length]
      g.paño([a, alto + 0.004, e - 0.007], [a + w * 0.09, alto + 0.004, e - 0.007], [a + w * 0.09, alto + h * 0.46, e + 0.017], [a, alto + h * 0.46, e + 0.017], tinte(col, 0.85))
      g.paño([a, alto + h * 0.46, e + 0.017], [a + w * 0.09, alto + h * 0.46, e + 0.017], [a + w * 0.09, alto + h, e - 0.005], [a, alto + h, e - 0.005], col)
    } else if (fino && r() < 0.4) cara(g, s + w * 0.22, alto + h * 0.3, e + 0.016, 0.05, h * 0.5, 0xf4f0e2)
    for (const [x, t] of [[l, 0.7], [q, 0.8]]) g.paño([x, alto, e - 0.01], [x, alto, e - f], [x, alto + h, e - f], [x, alto + h, e - 0.01], tinte(c, t))
    alto += h
    if (k < n - 1) continue
    // La de arriba enseña el doblez: canto mullido, cuello y pliegue del medio.
    const z = e - 0.01, o = f * 0.98, t = (x, v, h = 0.014) => [l + w * x, alto + h, z - o * v]
    g.paño(t(0, 0, 0), t(1, 0, 0), t(0.97, 0.07), t(0.03, 0.07), tinte(c, 1.1))
    g.paño(t(0.03, 0.07), t(0.97, 0.07), t(0.97, 0.93), t(0.03, 0.93), tinte(c, 1.16))
    if (!fino) continue
    for (const [x0, x1, q0] of [[0, 0.03, 0.86], [1, 0.97, 0.96]]) g.paño(t(x0, 0, 0), t(x1, 0.07), t(x1, 0.93), t(x0, 1, 0), tinte(c, q0))
    if (franjas) continue
    for (const x of [0.2, 0.79]) g.paño(t(x, 0.08, 0.019), t(x + 0.012, 0.08, 0.019), t(x + 0.012 + (0.5 - x) * 0.2, 0.92, 0.019), t(x + (0.5 - x) * 0.2, 0.92, 0.019), tinte(c, 0.74))
    g.paño(t(0.33, 0.74, 0.02), t(0.5, 0.6, 0.02), t(0.67, 0.74, 0.02), t(0.6, 0.92, 0.02), tinte(c, 1.3))
    g.paño(t(0.33, 0.74, 0.02), t(0.6, 0.92, 0.02), t(0.4, 0.92, 0.02), t(0.4, 0.92, 0.02), tinte(c, 1.3))
    g.paño(t(0.42, 0.8, 0.025), t(0.5, 0.71, 0.025), t(0.58, 0.8, 0.025), t(0.5, 0.9, 0.025), tinte(c, 0.5))
  }
}
function mochila(g, s, y, d, h, c, colgada) {
  const w = h * 0.36, f = h * 0.24, q = (k, t, e) => [s + k * w, y + h * t, d + e * f]
  const lomo = [[1, 0, 0.9], [1.04, 0.3, 1], [1, 0.68, 0.9], [0.72, 0.92, 0.5], [0.3, 1, 0]]
  for (let i = 0; i < 4; i++) {
    const [a, t, e] = lomo[i], [b, u, m] = lomo[i + 1], l = [0.9, 1, 1.12, 1.2][i]
    g.paño(q(-a, t, e), q(a, t, e), q(b, u, m), q(-b, u, m), tinte(c, l))
    for (const k of lados) g.paño(q(k * a, t, e), q(k * a, t, -0.6), q(k * b, u, -0.6), q(k * b, u, m), tinte(c, 0.72))
  }
  cubo(g, s, y + h * 0.06, d + f * 0.98, w * 1.5, h * 0.36, f * 0.3, tinte(c, 0.94))
  cara(g, s, y + h * 0.35, d + f * 1.14, w * 1.42, h * 0.018, 0x1c1d20)
  cara(g, s, y + h * 0.18, d + f * 1.14, w * 0.5, h * 0.08, 0xeeeadd)
  g.paño(q(-0.86, 0.69, 0.93), q(0.86, 0.69, 0.93), q(0.84, 0.715, 0.9), q(-0.84, 0.715, 0.9), 0x1c1d20)
  if (colgada) for (const k of lados) g.viga(q(k * 0.2, 0.98, 0), q(0, 1.18, -0.3), 0.012, tinte(c, 0.5))
}
function oso(g, s, y, d, h, [c, claro], lazo) {
  const u = h / 0.4
  g.globo(s, y + 0.11 * u, d, 0.095 * u, c, 0.115 * u)
  g.globo(s, y + 0.29 * u, d + 0.02 * u, 0.082 * u, tinte(c, 1.05), 0.075 * u)
  for (const k of lados) {
    g.globo(s + k * 0.075 * u, y + 0.035 * u, d + 0.09 * u, 0.042 * u, tinte(c, 0.95), 0.035 * u)
    if (fino) {
      g.globo(s + k * 0.1 * u, y + 0.15 * u, d + 0.045 * u, 0.036 * u, tinte(c, 0.9), 0.062 * u)
      cubo(g, s + k * 0.06 * u, y + 0.335 * u, d + 0.01 * u, 0.045 * u, 0.045 * u, 0.02 * u, c)
      cara(g, s + k * 0.03 * u, y + 0.3 * u, d + 0.103 * u, 0.013 * u, 0.016 * u, 0x17110f)
    }
  }
  cubo(g, s, y + 0.247 * u, d + 0.09 * u, 0.062 * u, 0.042 * u, 0.04 * u, claro)
  cara(g, s, y + 0.274 * u, d + 0.112 * u, 0.02 * u, 0.012 * u, 0x231a18)
  cara(g, s, y + 0.06 * u, d + 0.093 * u, 0.09 * u, 0.1 * u, claro, 0.012 * u)
  for (const k of lados) g.paño([s, y + 0.215 * u, d + 0.1 * u], [s + k * 0.05 * u, y + 0.195 * u, d + 0.1 * u], [s + k * 0.05 * u, y + 0.24 * u, d + 0.1 * u], [s, y + 0.225 * u, d + 0.1 * u], lazo)
}
function gorra(g, s, y, d, c) {
  const R = 0.088, p = (i, k, t) => [s + k * cos(PI * i / 3), y + t, d + k * sin(PI * i / 3) * 1.05]
  for (let i = 0; i < 6; i++) {
    const col = tinte(c, i % 2 ? 0.92 : 1.06)
    g.paño(p(i, R, 0), p(i + 1, R, 0), p(i + 1, R * 0.8, 0.065), p(i, R * 0.8, 0.065), col)
    g.paño(p(i, R * 0.8, 0.065), p(i + 1, R * 0.8, 0.065), p(i + 1, 0, 0.1), p(i, 0, 0.1), tinte(col, 1.1))
  }
  g.paño([s - R * 0.9, y + 0.008, d + R * 0.4], [s + R * 0.9, y + 0.008, d + R * 0.4], [s + R * 0.66, y - 0.012, d + R * 1.95], [s - R * 0.66, y - 0.012, d + R * 1.95], tinte(c, 0.72))
  cara(g, s, y + 0.026, d + R * 1.0, 0.05, 0.036, 0xf1ecdd, 0.012)
}
function zapato(g, s, y, d, c, suela = 0xe4dfd0) {
  for (const k of lados) {
    const x = s + k * 0.05, q = (e, t, w = 0.034) => [[x - w, y + t, d + e], [x + w, y + t, d + e]]
    const perfil = [[0.13, 0.022], [0.125, 0.055], [0.03, 0.09], [-0.02, 0.115], [-0.12, 0.12]]
    cubo(g, x, y, d, 0.078, 0.022, 0.26, suela)
    for (let i = 0; i < 4; i++) {
      const [a, b] = q(...perfil[i]), [e, f] = q(...perfil[i + 1])
      g.paño(a, b, f, e, tinte(c, [0.95, 1.18, 1.05, 0.4][i]))
      for (const [u, v] of [[a, e], [b, f]]) g.paño([u[0], y + 0.022, u[2]], [v[0], y + 0.022, v[2]], v, u, tinte(c, 0.84))
    }
  }
}
function frasco(g, s, y, d, w, h, c, tapa) {
  cubo(g, s, y, d, w, h * 0.8, w * 0.7, c)
  cubo(g, s, y + h * 0.8, d, w * 0.55, h * 0.2, w * 0.5, tapa)
  cara(g, s, y + h * 0.2, d + w * 0.36, w * 0.84, h * 0.38, 0xf3f0e4)
  if (fino) cara(g, s, y + h * 0.42, d + w * 0.365, w * 0.84, h * 0.09, tinte(c, 0.75))
}
function cajita(g, r, s, y, d, w, h, c) {
  cubo(g, s, y, d, w, h, w * 0.6, c)
  const e = d + w * 0.305, k = floor(r() * 3)
  if (k === 0) cara(g, s, y + h * 0.35, e, w, h * 0.3, 0xf3f0e4)
  else if (k === 1) { cara(g, s - w * 0.2, y + h * 0.2, e, w * 0.42, h * 0.6, 0xf3f0e4); cara(g, s + w * 0.24, y + h * 0.62, e, w * 0.34, h * 0.16, tinte(c, 0.62)) }
  else { cara(g, s, y + h * 0.66, e, w * 0.8, h * 0.18, 0xf3f0e4); if (fino) for (const t of [0.2, 0.34, 0.48]) cara(g, s - w * 0.1, y + h * t, e, w * 0.5, h * 0.05, tinte(c, 0.6)) }
}
function pelota({ paño }, s, y, d, R, a, b) {
  const p = (i, j) => { const t = PI * i / 4 + PI / 8, k = -PI / 2 + PI * j / 4; return [s + R * cos(k) * cos(t), y + R + R * sin(k), d + R * cos(k) * sin(t)] }
  for (let i = -1; i < 5; i++) for (let j = 0; j < 4; j++) paño(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), tinte((i + (j > 1)) % 2 ? a : b, 0.86 + 0.08 * j))
}
function paraguas(g, s, y, d, c) {
  const n = 5, p = (i, k, t) => [s + k * cos(2 * PI * i / n), y - t, d + k * sin(2 * PI * i / n)]
  for (let i = 0; i < n; i++) g.paño(p(i, 0.04, 0.12), p(i + 1, 0.04, 0.12), p(i + 1, 0.012, 0.66), p(i, 0.012, 0.66), tinte(c, i % 2 ? 0.8 : 1.1))
  g.viga([s, y, d], [s, y - 0.12, d], 0.024, 0x2a2521)
  g.viga([s, y - 0.66, d], [s, y - 0.74, d], 0.012, 0xb9bcb8)
}
function cono({ paño }, s, y, d, R, h, c) {
  const n = 7, p = (i, k, t) => [s + k * cos(2 * PI * i / n), y + t, d + k * sin(2 * PI * i / n)]
  for (let i = 0; i < n; i++) paño(p(i, R, 0), p(i + 1, R, 0), p(i + 1, 0, h), p(i, 0, h), tinte(c, i % 2 ? 0.88 : 1.08))
}
function precio(g, s, y, d, c = 0xf2e36b) {
  g.viga([s, y, d - 0.01], [s, y + 0.1, d - 0.03], 0.008, 0x8a6a49)
  g.paño([s - 0.062, y + 0.08, d], [s + 0.062, y + 0.08, d], [s + 0.062, y + 0.165, d - 0.02], [s - 0.062, y + 0.165, d - 0.02], c)
  if (fino) for (const [a, b, t] of [[-0.04, -0.012, 0.03], [0.002, 0.04, 0.03]]) g.paño([s + a, y + 0.08 + t, d + 0.0], [s + b, y + 0.08 + t, d + 0.0], [s + b, y + 0.09 + t * 1.5, d - 0.005], [s + a, y + 0.09 + t * 1.5, d - 0.005], 0x7a1f1f)
}
// En el teléfono caben menos piezas, algo más holgadas.
const cada = (a, b, paso, f) => { const n = max(1, round((b - a) / (fino ? paso : paso * 1.18))), w = (b - a) / n; for (let i = 0; i < n; i++) f(a + (i + 0.5) * w, w, i) }

// Cada rubro llena la mesa entre a y b. D es el eje de la mesa y F su fondo.
const mesa = {
  juguetes(g, r, a, b, y, D, F) {
    cada(a, b, 0.31, (s, w, i) => (i % 4 === 3 ? pelota(g, s, y, D, min(w * 0.46, 0.13), una(r, vivos), 0xf3efe2) : oso(g, s, y, D - F * 0.12, 0.38 + r() * 0.08, una(r, pelajes), una(r, vivos))))
    cada(a, b, 0.24, (s, w, i) => i % 2 && pelota(g, s, y, D + F * 0.36, 0.055, una(r, vivos), una(r, vivos)))
  },
  mochilas(g, r, a, b, y, D, F) {
    cada(a, b, 0.42, (s, w, i) => (i % 3 === 2 ? pila(g, r, s, y, D, w * 0.8, F * 0.6, 4, lanas) : mochila(g, s, y, D - F * 0.1, 0.42 + r() * 0.06, una(r, [...vivos, 0x2b2b2f, 0x31506f]))))
  },
  gorras(g, r, a, b, y, D, F) {
    cada(a, b, 0.23, (s) => { for (const [e, t] of [[-0.24, 0.1], [0.16, 0]]) { const c = una(r, [...vivos, 0x1c1d22, 0xece6d9, 0x24395c]); for (let k = 0; k < 2; k++) gorra(g, s, y + t + k * 0.035, D + e * F, k ? c : tinte(c, 0.7)) } })
  },
  ropa(g, r, a, b, y, D, F) {
    cada(a, b, 0.34, (s, w) => pila(g, r, s, y, D, w * 0.9, F * 0.82, 3 + floor(r() * 5), ropa))
  },
  jeans(g, r, a, b, y, D, F) {
    cada(a, b, 0.33, (s, w) => pila(g, r, s, y, D, w * 0.92, F * 0.84, 4 + floor(r() * 4), denim))
  },
  telas(g, r, a, b, y, D, F) {
    cada(a, b, 0.4, (s, w, i) => {
      const t = una(r, aguayos)
      if (i % 3 === 1) for (let k = 0; k < 5; k++) {
        // Rollos de tela echados, con el tubo de cartón a la vista.
        const c = una(r, ropa), x = s - w * 0.36 + (k % 3) * w * 0.34 + (k > 2 ? w * 0.17 : 0), u = y + 0.065 + (k > 2 ? 0.108 : 0)
        const n = 6, p = (j, e) => [x + 0.062 * cos(PI * j / n), u + 0.062 * sin(PI * j / n), D + e * F]
        for (let j = 0; j < n; j++) g.paño(p(j, 0.4), p(j + 1, 0.4), p(j + 1, -0.45), p(j, -0.45), tinte(c, 0.8 + 0.05 * j))
        for (let j = 0; j < 2 * n; j += 2) { const m = [x, u, D + F * 0.4]; g.paño(m, p(j, 0.4), p(j + 1, 0.4), p(j + 2, 0.4), tinte(c, 0.7)) }
        cara(g, x, u - 0.018, D + F * 0.4 + 0.004, 0.036, 0.036, 0xb99a68)
      } else pila(g, r, s, y, D, w * 0.92, F * 0.84, 4 + floor(r() * 3), [t[0], tinte(t[0], 0.8)], [t[1], t[2], una(r, lanas)])
    })
  },
  zapatos(g, r, a, b, y, D, F) {
    // Grada de dos escalones con los pares mirando al comprador.
    cubo(g, (a + b) / 2, y, D - F * 0.26, b - a - 0.04, 0.13, F * 0.46, madera)
    cada(a, b, 0.22, (s) => { zapato(g, s, y + 0.13, D - F * 0.24, una(r, [0x2d2622, 0x6b4128, 0xe9e4d8, 0xb5333b, 0x2f3f66, 0xc66f92])); zapato(g, s, y, D + F * 0.24, una(r, [0x24262d, 0xf0ece0, 0x2d7fc1, 0xb5333b, 0x6b4128, 0x3f9c56])) })
  },
  perfumeria(g, r, a, b, y, D, F) {
    for (const [e, h] of [[-0.28, 0.26], [0.02, 0.2], [0.3, 0.14]]) {
      let s = a + 0.05
      while (s < b - 0.05) {
        const c = una(r, [...vivos, 0xf1efe6, 0x5a3a24]), n = 2 + floor(r() * 3), w = 0.062 + r() * 0.022, caja = r() < 0.4, t = una(r, [0xf3f0e6, 0x24262d, 0xd9b23a, c])
        for (let i = 0; i < n && s < b - 0.04; i++, s += w + 0.008) caja ? cajita(g, r, s, y, D + e * F, w, h * 0.8, c) : frasco(g, s, y, D + e * F, w, h, c, t)
        s += 0.02
      }
    }
  },
  ferreteria(g, r, a, b, y, D, F) {
    cada(a, b, 0.29, (s, w, i) => {
      const k = i % 4
      if (k === 0) for (let j = 0; j < 2; j++) lata(g, s, y + j * 0.2, D, 0.1, 0.2, [0xd9d5c8, una(r, vivos)])
      else if (k === 1) for (let j = 0; j < 4; j++) cajita(g, r, s + (j % 2 - 0.5) * 0.12, y + (j > 1 ? 0.11 : 0), D, 0.11, 0.105, una(r, [0xf0b429, 0xd8343b, 0x2d5fa8, 0xe9e4d8]))
      else if (k === 2) balde(g, s, y, D, 0.115, 0.22, una(r, [0x9a9d9b, 0x2b2c2e, 0x2f5f9c]), { asa: true })
      else for (let j = 0; j < 3; j++) { cubo(g, s - 0.08 + j * 0.08, y, D + 0.02, 0.022, 0.02, 0.3, una(r, [0xb98f5e, 0xd8343b, 0xf0b429])); cubo(g, s - 0.08 + j * 0.08, y, D + 0.17, 0.034, 0.03, 0.1, 0x8d9599) }
    })
  },
  plasticos(g, r, a, b, y, D) {
    cada(a, b, 0.34, (s, w, i) => {
      const c = una(r, vivos)
      if (i % 3 === 2) for (let j = fino ? 2 : 3; j < 6; j++) balde(g, s, y + j * 0.034, D, w * 0.46, 0.08, una(r, vivos), { base: 0.7 })
      else for (let j = fino ? 1 : 2; j < 4; j++) balde(g, s, y + j * 0.065, D, w * 0.42 - j * 0.003, 0.2, j % 2 ? c : tinte(una(r, vivos), 0.95), { asa: j === 3 && fino })
    })
  },
  golosinas(g, r, a, b, y, D, F) {
    cada(a, b, 0.27, (s, w) => { estuche(g, s, y, D + F * 0.46, w * 0.92, F * 0.42, una(r, golosinas), 6); const c = una(r, golosinas); for (let k = 0; k < 2; k++) bolsa(g, s + (k - 0.5) * w * 0.46, y, D - F * 0.2, w * 0.46, 0.24 + r() * 0.04, c, { vira: (r() - 0.5) * 0.3 }) })
  },
  abarrotes(g, r, a, b, y, D, F) {
    cada(a, b, 0.36, (s, w, i) => {
      if (i % 3 === 0) for (let k = 0; k < 3; k++) botella(g, s + (k - 1) * w * 0.31, y, D - F * 0.2, 0.046, 0.31, una(r, [[0xe0b63a, 0xf3efe2], [0xe0b63a, 0xd8343b], ...refrescos]))
      else if (i % 3 === 1) for (let k = 0; k < 4; k++) lata(g, s + (k % 2 - 0.5) * 0.12, y + (k > 1 ? 0.115 : 0), D - F * 0.12, 0.052, 0.115, una(r, golosinas))
      else for (let k = 0; k < 2; k++) bolsa(g, s + (k - 0.5) * w * 0.48, y, D - F * 0.18, w * 0.48, 0.27, una(r, [[0xf1eee2, 0xc9302b], [0xe9d9a8, 0x2f7a3c], [0xf1c22e, 0xc9302b]]))
      estuche(g, s, y, D + F * 0.46, w * 0.9, F * 0.36, una(r, golosinas), 7)
    })
  },
  especias(g, r, a, b, y, D, F) {
    const granos = [0xb43a20, 0xe0a92e, 0x6b4022, 0xac8653, 0x896530, 0xe1cc9b, 0x5b6b34, 0x3a2a20]
    cada(a, b, 0.29, (s, w, i) => {
      for (const [e, t] of [[-0.23, 0.07], [0.24, 0]]) {
        const c = granos[(i * 3 + (t ? 5 : 0) + floor(r() * 2)) % 8], R = min(w, F * 0.46) * 0.46
        balde(g, s, y + t, D + e * F, R, 0.1, una(r, [0xe4dcc4, 0xd8cba8, 0xb9bcbd]), { base: 0.92, dentro: tinte(c, 0.7) })
        cono(g, s, y + t + 0.078, D + e * F, R * 0.94, 0.085 + r() * 0.05, c)
        if (r() < 0.4) precio(g, s, y + t + 0.11, D + e * F + R * 0.5)
      }
    })
  },
  frutas(g, r, a, b, y, D, F) {
    cada(a, b, 0.42, (s, w) => {
      const f = una(r, frutas)
      cajon(g, s, y, D, w - 0.03, F * 0.9, f, r)
      if (r() < 0.45) precio(g, s + w * 0.2, y + 0.16, D + F * 0.34, una(r, [0xf2e36b, 0xf4f0e2]))
    })
  },
  verdura(g, r, a, b, y, D, F) {
    cada(a, b, 0.4, (s, w, i) => {
      const c = una(r, [0xb7884f, 0x8c5a3a, 0xc99a3a, 0x9c3a3f, 0x6d8f3a])
      if (i % 2) { cajon(g, s, y, D, w - 0.03, F * 0.9, una(r, [[0x6d8f3a, 0.07, 0.85], [0xd9d0b4, 0.055, 0.8], [0xc23a2f, 0.045], [0xe5872c, 0.036, 0.8]]), r); return }
      // Montones sobre un aguayo doblado.
      g.paño([s - w * 0.48, y + 0.008, D + F * 0.47], [s + w * 0.48, y + 0.008, D + F * 0.47], [s + w * 0.48, y + 0.008, D - F * 0.45], [s - w * 0.48, y + 0.008, D - F * 0.45], una(r, aguayos)[0])
      for (let k = 0; k < 14; k++) { const t = k < 9 ? 0 : k < 13 ? 1 : 2, n = [9, 4, 1][t], j = k - [0, 9, 13][t], R = [0.115, 0.06, 0][t]; g.globo(s + R * cos(2 * PI * j / n), y + 0.045 + t * 0.062, D + R * 1.15 * sin(2 * PI * j / n), 0.044, tinte(c, 0.86 + r() * 0.26), 0.036) }
    })
  },
}
// Lo que cuelga del larguero, a la altura y.
const tallas = [['polera', 0.44, 0.56, 0.4], ['chompa', 0.46, 0.54, 0.75], ['camisa', 0.44, 0.62, 0.4], ['vestido', 0.44, 0.82, 0.6], ['polera', 0.36, 0.44, 0.6], ['chompa', 0.36, 0.42, 0.9]]
const cuelga = {
  ropa: (g, r, a, b, y, D) => cada(a, b, 0.4, (s, w, i) => {
    // Tallas y largos salteados: de niño, de mujer y de hombre.
    const [tipo, A, H, vuelo] = una(r, tallas), k = 0.88 + r() * 0.2
    prenda(g, s, y - 0.075, D + (i % 2) * 0.03, A * k, H * (0.93 + r() * 0.16) * k, una(r, ropa), { tipo, franja: r() < vuelo ? una(r, ropa) : undefined, semilla: floor(r() * 9999) })
  }),
  jeans: (g, r, a, b, y, D) => cada(a, b, 0.31, (s) => { g.viga([s, y, D], [s, y - 0.05, D], 0.01, fierro); pantalon(g, s, y - 0.05, D, 0.27, 0.78, una(r, denim)) }),
  telas: (g, r, a, b, y, D) => cada(a, b, 0.52, (s) => pollera(g, s, y - 0.03, D, 0.48, 0.5, una(r, de(TELA, [0x7d2f86, 0xc4283a, 0x1f6e6a, 0x2b57a3, 0xd9762c])))),
  mochilas: (g, r, a, b, y, D) => cada(a, b, 0.42, (s, w, i) => (i % 4 === 3 ? paraguas(g, s, y, D, una(r, vivos)) : mochila(g, s, y - 0.5, D, 0.42, una(r, [...vivos, 0x2b2b2f]), true))),
  gorras: (g, r, a, b, y, D) => cada(a, b, 0.24, (s, w, i) => (i % 3 === 1 ? paraguas(g, s, y, D, una(r, vivos)) : [0, 1].forEach((k) => { g.viga([s, y, D], [s, y - 0.12 - k * 0.2, D], 0.006, 0xd9d2c0); gorra(g, s, y - 0.2 - k * 0.2, D, una(r, vivos)) }))),
  juguetes: (g, r, a, b, y, D) => cada(a, b, 0.38, (s, w, i) => { g.viga([s, y, D], [s, y - 0.14, D], 0.006, 0xd9d2c0); i % 2 ? pelota(g, s, y - 0.36, D, 0.11, una(r, vivos), 0xf3efe2) : oso(g, s, y - 0.5, D, 0.37, una(r, pelajes), una(r, vivos)) }),
  golosinas: (g, r, a, b, y, D) => cada(a, b, 0.2, (s) => ristra(g, s, y, D, 2 + floor(r() * 2), 0.16, 0.19, una(r, golosinas), r)),
  plasticos: (g, r, a, b, y, D) => cada(a, b, 0.33, (s) => { g.viga([s, y, D], [s, y - 0.1, D], 0.01, 0xd9d2c0); balde(g, s, y - 0.32, D, 0.12, 0.2, una(r, vivos), { asa: true }) }),
  especias: (g, r, a, b, y, D) => cada(a, b, 0.36, (s) => { const c = una(r, [0xe9e0c8, 0xb23a2c, 0xe9e0c8]); for (let k = 0; k < 11; k++) casquete(g, s + 0.026 * sin(k * 2.2), y - 0.08 - k * 0.045, D + 0.02 * cos(k * 2.2), 0.032, tinte(c, 0.88 + r() * 0.2), 0.029) }),
}
Object.assign(cuelga, { zapatos: cuelga.gorras, perfumeria: cuelga.golosinas, abarrotes: cuelga.golosinas, frutas: cuelga.especias, verdura: cuelga.especias, ferreteria: cuelga.plasticos })
export const rubros = Object.keys(mesa)

// Lo que sólo se ve desde el pasillo no necesita la bola entera: un casquete
// de gajos con la tercera parte de caras. En el teléfono, todas las bolitas.
const casquete = (g, s, y, d, r, c, ry = r, n = fino ? 8 : 6) => {
  const p = (i) => { const a = (2 * PI * i) / n, u = ry * sin(a); return [s + r * cos(a), y + u * 0.9, d - u * 0.42] }
  for (let i = 0; i < n; i += 2) g.paño([s, y + ry * 0.4, d + r * 0.86], p(i), p(i + 1), p(i + 2), c)
}
const ligero = (g) => fino ? g : { ...g, globo: (...t) => casquete(g, ...t) }
export function sobreMesa(g, rubro, a, b, y, d, f, semilla) {
  mesa[rubro](ligero(g), azar(semilla), a + 0.03, b - 0.03, y, d, f)
}
export function enPercha(g, rubro, a, b, y, d, semilla) {
  g.viga([a, y + 0.02, d], [b, y + 0.02, d], 0.024, fierro)
  cuelga[rubro](ligero(g), azar(semilla + 7), a + 0.06, b - 0.06, y, d)
}
// Debajo y a los lados: costales, cajas y banquitos arrimados a la mesa.
export function alPie(g, s, d, semilla) {
  g = ligero(g)
  const r = azar(semilla), k = floor(r() * 3)
  if (k === 0) costal(g, s, 0, d, 0.19, 0.42, TELA | una(r, [0xc3b592, 0xcdc6b2, 0xb7a67c, 0x9fb0ae]), una(r, [0xb7884f, 0xd9d0b4, 0x8c5a3a, 0xefe6cf]))
  else if (k === 1) { carton(g, s, 0, d, 0.36, 0.26, 0.28, {}); carton(g, s + 0.03, 0.262, d - 0.02, 0.3, 0.2, 0.24, { abierto: true }) }
  else for (let i = 0; i < 2; i++) cajon(g, s, i * 0.17, d, 0.38, 0.28, una(r, frutas), r)
}
// Frente de la mesa: tabla machihembrada, mantel con vuelos o hule a cuadros.
export function frente(g, a, b, y0, y1, d, tipo, c, r) {
  const n = max(4, round((b - a) / (tipo === 1 ? 0.085 : 0.16))), w = (b - a) / n
  if (tipo === 1) d += 0.03
  if (tipo === 0) g.paño([a, y0, d - 0.012], [b, y0, d - 0.012], [b, y1, d - 0.012], [a, y1, d - 0.012], tinte(c, 0.38))
  for (let i = 0; i < n; i++) {
    const s = a + i * w
    if (tipo === 0) {
      const t = tinte(c, 0.86 + r() * 0.26), k = r() * 0.02
      g.paño([s + 0.004, y0 + k, d], [s + w - 0.004, y0 + k, d], [s + w - 0.004, y1, d], [s + 0.004, y1, d], t)
      if (fino && r() < 0.5) g.paño([s + w * 0.3, y0 + 0.05, d + 0.004], [s + w * 0.42, y0 + 0.05, d + 0.004], [s + w * 0.4, y1 - 0.1, d + 0.004], [s + w * 0.3, y1 - 0.1, d + 0.004], tinte(t, 0.88))
    } else if (tipo === 1) {
      const e = (j) => d + 0.022 * sin(j * 1.9) + 0.012 * sin(j * 0.7), baja = (j) => y0 + 0.018 * sin(j * 1.1)
      const q = (j, y, k) => [a + j * w, y, d + (e(j) - d) * k]
      g.paño(q(i, baja(i) + 0.09, 1), q(i + 1, baja(i + 1) + 0.09, 1), q(i + 1, y1, 0.2), q(i, y1, 0.2), tinte(c, i % 2 ? 0.9 : 1.06))
      g.paño(q(i, baja(i), 1.1), q(i + 1, baja(i + 1), 1.1), q(i + 1, baja(i + 1) + 0.09, 1), q(i, baja(i) + 0.09, 1), tinte(c, i % 2 ? 1.25 : 1.45))
    } else for (let j = 0; j < 4; j++) {
      const h = (y1 - y0) / 4
      g.paño([s, y0 + j * h, d], [s + w, y0 + j * h, d], [s + w, y0 + (j + 1) * h, d], [s, y0 + (j + 1) * h, d], (i + j) % 2 ? c : 0xe9e4d6)
    }
  }
}
// Toldo corto de puesto: cae hacia la calle con su seno, su ruedo y dos costuras.
export function lonaCorta(quad, a, b, y0, y1, d0, d1, c, seed = 1) {
  const n = fino ? 10 : 6, m = 2
  const q = (i, j) => { const u = i / n, v = j / m; return [a + (b - a) * u, y0 + (y1 - y0) * v - 0.07 * sin(PI * v) * (0.6 + 0.4 * sin(PI * u)) - 0.05 * v * sin(PI * u) + 0.012 * sin(i * 2.1 + seed), d0 + (d1 - d0) * v] }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) quad(q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1), tinte(c, i % 4 === 2 ? 0.93 : 1))
    const [e, f] = [q(i, m), q(i + 1, m)], k = (t, x) => [t[0], t[1] - 0.14 - 0.03 * (x % 2), t[2] + 0.02]
    quad(e, f, k(f, i + 1), k(e, i), tinte(c, i % 2 ? 0.82 : 0.96))
  }
}
export { cubo, cada }
