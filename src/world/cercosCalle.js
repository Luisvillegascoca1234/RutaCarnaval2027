import { random } from './path'
import { con, tinte } from './piezasBolivarEste'
import { CARTEL, CHAPA } from './materia'
import { tono } from './piezasSucreMontes'

// Cercos de calamina de los solares y lo que queda pegado en ellos: filas de
// afiches enteros o jirones de los arrancados. Los afiches no copian ninguno:
// llevan una silueta sin rostro y renglones sin lectura.
const { cos, sin, PI, min, max, floor, round } = Math
const zinc = [0x969d9e, 0x8a9294, 0xa1a5a2, 0x8f9490, 0x7f888b], oxido = 0x7c4c36

// Planchas de alto desigual, montadas una sobre otra. La muestra va a tamaño
// real: una onda cada ocho centímetros. Devuelve la semilla y el paso.
export function calaminas(g, detalle, a0, a1, alto, z, { semilla = 1, tonos = zinc, ancho = .78, desnivel = .28, y0 = .04, rojas = .25 } = {}) {
  const r = random(semilla), n = max(1, round((a1 - a0) / ancho)), w = (a1 - a0) / n
  for (let i = 0; i < n; i++) {
    const a = a0 + i * w, h = alto - desnivel * r() ** 1.4, d = z + .012 * (i % 3), c = tonos[floor(r() * tonos.length)], canto = con(CHAPA, c), roja = r() < rojas, k = .35 + .6 * r(), x = a + w / 2, corta = .1 + .5 * r()
    if (!detalle) {
      g.mosaico(x, (y0 + h) / 2, d, w + .03, h - y0, tono(c, 'metal'), 'metal', 1.7, 2.6)
      if (roja) g.mosaico(x + .02, h - h * corta / 2, d + .005, w - .06, h * corta, tono(tinte(oxido, .85 + k * .3), 'metal'), 'metal', 1.7, 2.6)
      continue
    }
    // Canto montado con su sombra, borde de arriba abollado y clavos.
    const q = (x0, x1, y0, y1, col, e = .008) => g.quad([x0, y0, d + e], [x1, y0, d + e], [x1, y1, d + e], [x0, y1, d + e], col)
    q(a + w - .012, a + w + .016, y0, h, tinte(canto, .42)); q(a - .014, a - .004, y0, h, tinte(canto, 1.12), .016)
    for (const v of [h - .22, y0 + .35]) for (let j = 0; j < 3; j++) q(a + w * (.2 + .3 * j), a + w * (.2 + .3 * j) + .022, v, v + .022, 0x4a3a30)
    g.quad([a, h - .015, d + .02], [a + w, h - .015, d + .02], [a + w * .97, h + .02, d + .03], [a + .02, h + .012, d - .01], tinte(canto, 1.18))
    if (roja) for (let j = 0; j < 5; j++) { const s = a + .05 + j * (w - .1) / 5, l = .12 + .5 * r(), t = h - h * corta; q(s, s + .05 + .05 * r(), max(y0, t - l), t + .01, tinte(oxido, .8 + .3 * r())) }
  }
  // Barro salpicado al pie.
  if (detalle) for (let s = a0; s < a1 - .1; s += .24) { const t = .05 + .12 * r(); g.quad([s, y0 - .02, z + .04], [min(a1, s + .26), y0 - .02, z + .04], [min(a1, s + .22), y0 + t * .6, z + .04], [s + .03, y0 + t, z + .04], 0x8d8372) }
}

// Afiche suelto. roto va de 0 a 1: se come la parte de arriba y deja el papel.
export function afiche({ quad }, x, y, b, h, z, colores, { giro = 0, roto = 0, r }) {
  const [c, tinta, figura] = [colores[0], colores[1] ?? 0xf0eee6, colores[2] ?? 0xc9a58b].map((k) => con(CARTEL, k))
  const p = (u, v, e = 0) => [x + u * b * cos(giro) - v * h * sin(giro), y + u * b * sin(giro) + v * h * cos(giro), z + e]
  const q = (u0, u1, v0, v1, col, e) => quad(p(u0, v0, e), p(u1, v0, e), p(u1, v1, e), p(u0, v1, e), col), n = 4
  let t = .5 - roto * r()
  for (let i = 0; i < n; i++) {
    const u0 = -.5 + i / n, u1 = u0 + 1 / n, s = .5 - roto * r()
    if (roto) quad(p(u0, -.5), p(u1, -.5), p(u1, min(.52, s + .07)), p(u0, min(.52, t + .05)), CARTEL | 0xe4e1d8)
    quad(p(u0, -.5, .003), p(u1, -.5, .003), p(u1, s, .003), p(u0, t, .003), tinte(c, i % 2 ? .97 : 1.03))
    t = s
  }
  if (roto > .45) return
  // Silueta de busto, dos renglones y la franja del pie.
  const cx = .14, tr = [[-.34, -.33], [.34, -.33], [.3, -.16], [.12, -.06], [-.12, -.06], [-.3, -.16]].map(([u, v]) => p(cx + u, v, .006)), ropa = tinte(tinta, .8), cabeza = (i) => p(cx + .15 * cos(PI * i / 4), .1 + .155 * sin(PI * i / 4), .009)
  quad(tr[0], tr[1], tr[2], tr[5], ropa); quad(tr[5], tr[2], tr[3], tr[4], ropa); q(cx - .06, cx + .06, -.09, 0, tinte(figura, .85), .008)
  for (const i of [0, 4]) quad(cabeza(i), cabeza(i + 1), cabeza(i + 2), cabeza(i + 3), figura); quad(cabeza(3), cabeza(4), cabeza(7), cabeza(8), figura)
  q(-.44, .38, .32, .4, tinta, .006); q(-.44, .02, .24, .29, tinta, .006); q(-.44, -.24, -.02, .01, tinta, .006); q(-.44, -.26, -.1, -.07, tinta, .006)
  q(-.5, .5, -.44, -.33, tinta, .006); q(-.4, .4, -.41, -.37, c, .009)
}

// Filas de afiches, alguno torcido, roto o ausente: de una misma campaña o, con
// mezcla, de varias por rachas.
export function pegada(g, a0, a1, y0, filas, z, colores, { semilla = 1, b = .44, h = .6, falta = .12, mezcla = false } = {}) {
  const r = random(semilla)
  let racha = 0, cual = 0
  for (let j = 0; j < filas; j++) for (let s = a0 + b / 2; s < a1 - b * .4; s += b * (.96 + .1 * r())) {
    const x = min(s, a1 - b / 2), v = r()
    if (mezcla && racha-- <= 0) { racha = 1 + floor(r() * 4); cual = floor(r() * colores.length) }
    if (r() < falta) continue
    afiche(g, x, y0 + h * (j + .5) * .98 + (r() - .5) * .05, b, h, z + .004 * floor(r() * 3), colores[mezcla ? cual : v < .82 ? 0 : 1 + floor(r() * (colores.length - 1))], { giro: (r() - .5) * .07, roto: r() < .3 ? .15 + .5 * r() : 0, r })
  }
}

// Lo que queda al arrancarlos: tiras de papel que siguen la onda de la chapa,
// agrupadas donde hubo un afiche, y la cola seca alrededor.
export function jirones({ quad }, a0, a1, y, alto, z, { semilla = 1, tintas = [0x5b84a6, 0x7d9fb8, 0xb7bdb9], densidad = 24 } = {}) {
  const r = random(semilla), paso = .46
  for (let s = a0 + paso * .4; s < a1 - .1; s += paso * (.8 + .5 * r())) {
    if (r() < .18) continue
    const cy = y + (r() - .5) * alto * .35, H = alto * (.3 + .4 * r()), limpio = r()
    for (let i = 0, n = round(densidad * paso); i < n; i++) {
      const x = min(a1 - .03, max(a0 + .03, s + (r() - .5) * paso * .95)), b = .018 + .05 * r(), h = b * (1.4 + 4 * r()), t = cy + (r() - .5) * H, e = z + .003 * (i % 4), k = () => (r() - .5) * b * .8
      const col = r() < .45 + .3 * limpio ? tinte(CARTEL | 0xd9d8d1, .82 + .2 * r()) : con(CARTEL, tintas[floor(r() * tintas.length)])
      quad([x - b / 2 + k(), t - h * .3 + k(), e], [x + k(), t - h / 2, e], [x + b / 2 + k(), t + h * .2 + k(), e], [x - b * .1 + k(), t + h / 2, e], col)
    }
  }
}
