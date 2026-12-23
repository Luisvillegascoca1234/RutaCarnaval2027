// Juntas, grietas y losas rehechas de los pisos de plazas y explanadas de la zona este. Sólo
// existen a unos pasos: cada trozo de piso es un conjunto con nivel «menudo» propio.
import { isPhone } from '../gpuMemory'
import { MOLDURA } from '../materia'
import { random } from '../path'
import { tinte } from '../mierPetotPiezas'
import { plataformaTerminal } from './isletas'
import { centroRecinto } from './piezas'
import { centroAceraNorte, centroExplanada, centroJardin, centroLeon, centroMediana, centroReloj, centroTerrazas, contornoExplanada, plazuelaAroma } from './plazas'

// El desgaste oscurece los pisos de base; lo menudo lleva otro acabado y se iguala aquí. Sin
// marca saldría con trama de tela: el grano de la moldura es el del mortero alisado. Sólo la
// caja conserva la marca, así que la losa rehecha es una caja de un centímetro.
const IGUALA = .84
const TROZO = 14, { cos, sin, floor, ceil, max, min, hypot } = Math
const dentro = (P, [s, d]) => P.reduce((q, [a, b], i) => { const [c, e] = P[(i + 1) % P.length]; return (b > d) !== (e > d) && s < (c - a) * (d - b) / (e - b) + a ? !q : q }, false)
// Tramos de una recta (eje k, cota t) que caen dentro del contorno, entre lo y hi.
function tramos(P, k, t, lo, hi) {
  const x = []
  P.forEach((p, i) => { const q = P[(i + 1) % P.length]; if ((p[k] > t) !== (q[k] > t)) x.push(p[1 - k] + (q[1 - k] - p[1 - k]) * (t - p[k]) / (q[k] - p[k])) })
  x.sort((a, b) => a - b)
  const r = []
  for (let i = 0; i + 1 < x.length; i += 2) { const a = max(lo, x[i]), b = min(hi, x[i + 1]); if (b - a > .1) r.push([a, b]) }
  return r
}

// Losas de hormigón de `paso` metros: junta honda, alguna rehecha en otro tono y grietas.
function losasHormigon({ paño, caja }, r, P, [s0, d0, s1, d1], y, paso, tono) {
  const movil = isPhone(), junta = tinte(tono, .66), linea = (a, b, w, c, e) => {
    const l = hypot(b[0] - a[0], b[1] - a[1]) || 1, u = -(b[1] - a[1]) / l * w / 2, v = (b[0] - a[0]) / l * w / 2
    paño([a[0] - u, e, a[1] - v], [b[0] - u, e, b[1] - v], [b[0] + u, e, b[1] + v], [a[0] + u, e, a[1] + v], c)
  }
  for (let i = ceil(s0 / paso); i * paso < s1; i++) for (const [a, b] of tramos(P, 0, i * paso, d0, d1)) linea([i * paso, a], [i * paso, b], .03, junta, y + .014)
  for (let j = ceil(d0 / paso); j * paso < d1; j++) for (const [a, b] of tramos(P, 1, j * paso, s0, s1)) linea([a, j * paso], [b, j * paso], .03, junta, y + .014)
  for (let i = ceil(s0 / paso); i * paso < s1; i++) for (let j = ceil(d0 / paso); j * paso < d1; j++) {
    const a = i * paso, b = j * paso, k = r(), esquinas = [[a, b], [a + paso, b], [a + paso, b + paso], [a, b + paso]]
    if (!esquinas.every((q) => dentro(P, q))) continue
    if (k < .3) caja(a + paso / 2, y + .002, b + paso / 2, paso, .01, paso, MOLDURA | tinte(tono, IGUALA * (k < .14 ? .98 : k < .24 ? 1.03 : 1.09)))
    if (movil || k < .62) continue
    // Grieta: parte la losa de una junta a otra con un quiebro cada medio metro.
    const n = 5, va = r() < .5, e0 = .2 + r() * .6, e1 = .2 + r() * .6
    let p = null
    for (let t = 0; t <= n; t++) {
      const u = paso * t / n, v = paso * (e0 + (e1 - e0) * t / n) + (t % n ? (r() - .5) * .34 : 0), q = va ? [a + u, b + v] : [a + v, b + u]
      if (p) linea(p, q, .012 + r() * .012, tinte(tono, .6), y + .014)
      p = q
    }
  }
}
// Adoquín hexagonal: tres lados por pieza, y unas cuantas piezas de otro tono.
function adoquin({ paño }, r, P, [s0, d0, s1, d1], y, lado, tono) {
  const a = isPhone() ? lado * 1.7 : lado, w = a * 1.732, h = a * 1.5, junta = tinte(tono, .68), g = isPhone() ? .03 : .022
  const V = [[0, -a], [w / 2, -a / 2], [w / 2, a / 2], [0, a], [-w / 2, a / 2], [-w / 2, -a / 2]]
  for (let j = floor(d0 / h); j * h < d1; j++) for (let i = floor(s0 / w); i * w < s1; i++) {
    const s = (i + (j & 1) / 2) * w, d = j * h, k = r()
    if (s < s0 || s >= s1 || d < d0 || d >= d1 || !dentro(P, [s, d])) continue
    const p = V.map(([u, v]) => [s + u, d + v])
    if (k < .34 && p.every((q) => dentro(P, q))) {
      const c = tinte(tono, IGUALA * (k < .16 ? .92 : k < .26 ? .97 : 1.07)), q = p.map(([u, v]) => [u, y + .007, v])
      paño(q[3], q[2], q[1], q[0], c); paño(q[0], q[5], q[4], q[3], c)
    }
    for (let n = 0; n < 3; n++) {
      const [A, B] = [p[n], p[n + 1]]
      if (!dentro(P, A) || !dentro(P, B)) continue
      const l = a, u = -(B[1] - A[1]) / l * g / 2, v = (B[0] - A[0]) / l * g / 2
      paño([A[0] - u, y + .014, A[1] - v], [B[0] - u, y + .014, B[1] - v], [B[0] + u, y + .014, B[1] + v], [A[0] + u, y + .014, A[1] + v], junta)
    }
  }
}

const franja = (x, z, giro, a, b, y, tono = 0xada79c, paso = 2.95) => [[x, z, giro], [[0, 0], [a, 0], [a, b], [0, b]], y, tono, paso]
// [origen y giro, contorno, cota del piso, tono, paso de la losa o lado del adoquín, ¿adoquín?, ¿sólo escritorio?]
const pisos = [
  [centroTerrazas, [[-24.3, 21.1], [18.6, 32.6], [17.2, 37.8], [-25.6, 26.2]], .15, 0xb4aaa4, .27, 1],
  [centroMediana, [[1.2, 0], [98.6, 0], [98.6, -8.4], [3.4, -8.4]], .16, 0xba978e, .22, 1],
  [centroReloj, [[-.4, 3], [1.6, .5], [42.4, .5], [42.4, 18.6], [3.6, 18.6], [.6, 16.6], [-.6, 12]], .15, 0xb3b5b2, 2.6],
  [centroLeon, [[0, -1.2], [1.4, -2.3], [53, -2.3], [56.6, -1.4], [57.9, 0], [56.6, 1.4], [53, 2.3], [1.4, 2.3], [0, 1.2]], .17, 0xb3b6b5, 2.3],
  [centroJardin, plataformaTerminal.map(([x, z]) => [x - centroJardin[0], z - centroJardin[1]]), .15, 0xadb0af, 3.1],
  [centroJardin, plazuelaAroma, .172, 0xb2b5b4, 2.7],
  [centroExplanada, contornoExplanada, .137, 0xaaa49d, 3.2],
  [centroAceraNorte, [[-1.4, 0], [104.6, 0], [103, 1.1], [.8, 1.1]], .135, 0xbcbfbe, 1.1],
  [centroRecinto, [[0, 0], [137.8, 0], [137.8, 113.6], [0, 113.6]], .16, 0xafa99e, 3.05, 0, 1],
  franja(185.43, 258.55, .2419, 94.69, 11.8, .166),
  franja(287.59, 284.02, .266, 100.1, 11.8, .166),
]
export function soladosEste(conjunto) {
  for (const [[x, z, giro], P, y, tono, paso, hex, grande] of pisos) {
    // En el teléfono, el patio del recinto queda tras la verja y sus trozos pesan en llamadas.
    if (isPhone() && grande) continue
    const s = P.map((p) => p[0]), d = P.map((p) => p[1]), s0 = min(...s), d0 = min(...d), n = max(1, Math.round((max(...s) - s0) / TROZO)), m = max(1, Math.round((max(...d) - d0) / TROZO))
    const w = (max(...s) - s0) / n, h = (max(...d) - d0) / m
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const a = s0 + i * w, b = d0 + j * h, c = [a + w / 2, b + h / 2]
      if (![0, .25, .5, .75, 1].some((u) => [0, .5, 1].some((v) => dentro(P, [a + u * w * .98 + .01, b + v * h * .98 + .01])))) continue
      const mover = (g) => ({ caja: (s, e, d, ...q) => g.caja(s - c[0], e, d - c[1], ...q), paño: (...q) => g.paño(...q.slice(0, 4).map(([u, e, v]) => [u - c[0], e, v - c[1]]), q[4]) })
      conjunto(x + c[0] * cos(giro) - c[1] * sin(giro), z + c[0] * sin(giro) + c[1] * cos(giro), giro, () => () => {}, {
        menudo: (g) => (hex ? adoquin : losasHormigon)(mover(g), random(((x * 31 + z * 7 + i * 131 + j * 977) | 0) ^ 0x3b1), P, [a, b, a + w, b + h], y, paso, tono),
      })
    }
  }
}
