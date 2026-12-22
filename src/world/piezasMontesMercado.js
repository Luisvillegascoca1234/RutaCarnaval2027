import { aleroChaflan, aleroOcre } from './aleroChaflan'
import { balconada, calamina, lona } from './piezasCochabambaMercado'
import { tinte } from './piezasAyacuchoMercado'
import { tono } from './piezasSucreMontes'

export { tono }

// Piezas propias de Presidente Montes (Cochabamba–Adolfo Mier) y de
// Cochabamba (Montes–La Plata). Trabajan sobre el estuche de medido():
// abscisas s en metros reales desde el extremo izquierdo de la acera.
export const balcon = (e, a, b, y, vuelo, o) => balconada(e.g, e.detalle, e.X(a), e.X(b), y, vuelo, o)
export const lonaFija = (e, a, b, yA, yB, vuelo, c, o) => lona(e.g, e.detalle, e.X(a), e.X(b), yA, yB, vuelo, c, o)
export const chapas = (e, a, b, alto, c, d, base) => calamina(e.g, e.detalle, e.X(a), e.X(b), alto, c, d, base)

// Cornisa de n escalones que crece hacia arriba.
export function cornisa(e, a, b, y0, y1, vuelo, c, n = 3) {
  for (let i = 0; i < n; i++) e.caja(a, b, y0 + (y1 - y0) * i / n, y0 + (y1 - y0) * (i + 1) / n, 0, vuelo * (i + 1) / n, tinte(c, 1 - .05 * (n - 1 - i)))
}
export function denticulos(e, a, b, y, alto, vuelo, c, paso = .34) {
  e.fino(() => { const n = Math.round((b - a) / paso); for (let i = 0; i < n; i++) { const s = a + (i + .5) * (b - a) / n; e.caja(s - paso * .27, s + paso * .27, y, y + alto, 0, vuelo, c) } })
}
// Ménsula de dos volutas bajo un balcón o una cornisa.
export function mensula(e, s, y, alto, vuelo, b, c) {
  e.caja(s - b / 2, s + b / 2, y - alto * .5, y, 0, vuelo, c)
  e.caja(s - b * .42, s + b * .42, y - alto, y - alto * .5, 0, vuelo * .45, tinte(c, .94))
}
// Despiece de sillería: hiladas corridas y juntas alternas.
export function sillares(e, a, b, y0, y1, junta, { h = .48, l = 1.05, d = .02, t = .035 } = {}) {
  e.fino(() => {
    const n = Math.max(1, Math.round((y1 - y0) / h)), k = (y1 - y0) / n
    for (let j = 0; j <= n; j++) e.pano(a, b, y0 + j * k - t / 2, y0 + j * k + t / 2, junta, d)
    for (let j = 0; j < n; j++) for (let s = a + (j % 2 ? .5 : 1) * l; s < b - .1; s += l) e.pano(s - t / 2, s + t / 2, y0 + j * k, y0 + (j + 1) * k, junta, d)
  })
}
// Almohadillado: cajones corridos separados por una junta en sombra.
export function almohadillado(e, a, b, y0, y1, c, { h = .46, d = .1, junta = tinte(c, .62) } = {}) {
  const n = Math.max(1, Math.round((y1 - y0) / h)), k = (y1 - y0) / n
  e.pano(a, b, y0, y1, junta, .012)
  for (let j = 0; j < n; j++) e.caja(a, b, y0 + j * k + .03, y0 + (j + 1) * k - .03, 0, d, tinte(c, .97 + .05 * (j % 2)))
}
// Vano recercado con guardapolvo.
export function recercado(e, a, b, y0, y1, marco, c, { t = .16, d = .08, dintel, alfeizar, ...o } = {}) {
  e.marco(a, b, y0, y1, t, c, d, true)
  if (dintel) e.caja(a - t - .1, b + t + .1, y1 + t, y1 + t + dintel, 0, .22, c)
  if (alfeizar) e.caja(a - t - .06, b + t + .06, y0 - t - .1, y0 - t + .02, 0, .2, c)
  e.ventana(a, b, y0, y1, marco, o)
}
// Cuerpo volado de planta trapecial: tres paños (chaflán, frente, chaflán)
// y las dos tapas. dibuja recibe el estuche de cada paño y sus abscisas.
export function trapecio(e, a, b, ch, d0, d1, y0, y1, c, dibuja) {
  const p = [[a, d0], [a + ch, d1], [b - ch, d1], [b, d0]]
  for (let i = 0; i < 3; i++) e.pliegue(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], (m) => { m.pano(p[i][0], p[i + 1][0], y0, y1, c, 0); dibuja?.(m, p[i][0], p[i + 1][0], i) })
  e.cara([[a, y0, d0], [b, y0, d0], [b - ch, y0, d1], [a + ch, y0, d1]], tinte(c, .8))
  e.cara([[a + ch, y1, d1], [b - ch, y1, d1], [b, y1, d0], [a, y1, d0]], tinte(c, 1.04))
}
// Desconchones de contorno irregular. Sobre el revoque general (d normal) el
// tono se acerca al del muro para que se lean como manchas y no como piezas.
const mezcla = (a, b, k) => [16, 8, 0].reduce((s, q) => s | Math.round((a >> q & 255) * (1 - k) + (b >> q & 255) * k) << q, 0)
export function calvas(e, a, b, y0, y1, n, c, d = .013) {
  const base = e.g.p.color, tinta = d < .014 && typeof base === 'number' ? mezcla(c, base, .5) : c
  e.fino(() => {
    const r = e.g.r
    for (let i = 0; i < n; i++) {
      const s = a + (b - a) * r(), y = y0 + (y1 - y0) * r(), w = .12 + .42 * r() * r(), h = .1 + .3 * r(), col = tinte(tinta, .97 + .06 * r())
      const p = Array.from({ length: 8 }, (_, k) => { const t = (k + .5 * r()) * Math.PI / 4, q = .55 + .6 * r(); return [Math.min(b, Math.max(a, s + Math.cos(t) * w * q)), Math.min(y1, Math.max(y0, y + Math.sin(t) * h * q)), d] })
      for (const j of [1, 3, 5]) e.cara([p[0], p[j], p[j + 1], p[j + 2]], col)
    }
  })
}
// Canales de la chapa en el faldón de limatesa que tejado() deja liso.
export function canalesLima(e, t, lado, y = e.H) {
  e.fino(() => {
    const { g } = e, fondo = t.fondo ?? g.p.fondo ?? Math.min(7.5, g.W * .8), dr = -fondo / 2, db = -fondo - .15, k = Math.min(g.W * .45, -dr)
    const x0 = lado === 'izq' ? -t.vuelo : g.W + t.vuelo, x1 = lado === 'izq' ? k : g.W - k, y0 = y - .01, y1 = y + t.sube + .02, c = tinte(t.color, .7)
    for (let d = db + .1; d < t.vuelo; d += .2) {
      const u = Math.min((d - db) / (dr - db), (t.vuelo - d) / (t.vuelo - dr)), x = x0 + (x1 - x0) * u, z = y0 + (y1 - y0) * u
      if (u > .04) g.quad([x0, y0, d - .035], [x0, y0, d + .035], [x, z, d + .035], [x, z, d - .035], c)
    }
  })
}
// Peto calado de ladrillo: tabique al tono pedido y huecos claros.
export function calado(e, a, b, y0, y1, d, c) {
  e.trama(a, b, y0, y1, tono(tinte(c, .86), 'ladrillo'), 'ladrillo', 1.6, 1.1, d)
  e.fino(() => e.g.grille(e.X((a + b) / 2), (y0 + y1) / 2, d + .02, e.X(b) - e.X(a), y1 - y0, .3, mezcla(c, 0xffffff, .35)))
}
// Verja recta de barrotes con puntas.
export function verja(e, a, b, y0, y1, c, d = .06, paso = .16) {
  e.fino(() => {
    for (let s = a; s < b + .01; s += paso) e.pano(s - .018, s + .018, y0, y1, c, d)
    for (const f of [.08, .55, .93]) e.pano(a, b, y0 + (y1 - y0) * f - .025, y0 + (y1 - y0) * f + .025, c, d + .004)
  })
}

// ---------------------------------------------------------------------
// Casona ocre de la esquina sureste de Montes y Cochabamba. Las dos calles
// comparten alero, cornisa de ménsulas, sillares y la esquina almohadillada.
// ---------------------------------------------------------------------
// cara dice qué extremo da al chaflán (ver aleroChaflan.js).
export function casonaOcre(e, { a, b, liso: [l0, l1], ejes, mensulas, pilastras = [], labrado = true, base = 1.05, cara, portal }) {
  const cremaC = 0xe9e0cb, madera = 0xb9803c, H = 8.6, yo = 4.75, yc = 7
  aleroChaflan(e.g, e.detalle, cara, aleroOcre)
  // Paño liso sobre la losa blanca y almohadillado de piedra.
  e.pano(l0, l1, 4.4, 7.65, 0xd3cbb7)
  for (const s of [l0 + .22, l1 - .22, ...pilastras]) e.caja(s - .2, s + .2, 4.4, 7.65, 0, .1, 0xe0d6c4)
  // El almohadillado se abre ante el portón del chaflán.
  if (portal) { const [p, q, y] = portal; almohadillado(e, l0, p, base, y, 0xa88c5c); almohadillado(e, q, l1, base, y, 0xa88c5c); almohadillado(e, l0, l1, y, 4.12, 0xa88c5c) } else almohadillado(e, l0, l1, base, 4.12, 0xa88c5c)
  e.zocalo(base, 0x8d8c88, 'piedra')
  if (labrado) for (const [p, q] of [[a, l0], [l1, b]]) if (q - p > .5) sillares(e, p, q, base, 7.65, 0xe5dcc4)
  for (const s of mensulas) {
    e.caja(s - .3, s + .3, 4.7, 7.5, 0, .09, 0xd6b878); e.caja(s - .36, s + .36, 7.45, 7.67, 0, .2, cremaC)
    mensula(e, s, H - .1, .85, .72, .34, cremaC)
  }
  for (const [s, w, balconado] of ejes) {
    recercado(e, s - w / 2, s + w / 2, yo + (balconado ? 0 : .35), yc, madera, 0xd8b568, { t: .2, d: .07, tile: 'cristal', cuadros: 4 })
    if (balconado) balcon(e, s - .95, s + .95, 4.5, .68, { losa: 0xe6e1d5, baranda: 0xcdb98c, alto: .92 })
    else e.caja(s - w / 2 - .35, s + w / 2 + .35, 4.75, 4.9, 0, .24, 0xe6e1d5)
  }
}

// Pórtico de arcos abiertos: el muro que queda sobre los arcos y entre
// ellos, con su intradós. ya es el arranque, yc la clave e yt el remate.
export function arcada(e, a, b, vanos, ya, yc, yt, c, grosor = .5, d = 0) {
  const n = 10, ry = yc - ya
  let s = a
  for (const [p, q] of vanos) {
    e.cara([[s, ya, d], [p, ya, d], [p, yt, d], [s, yt, d]], c); s = q
    const m = (p + q) / 2, r = (q - p) / 2, f = (i) => [m - r * Math.cos(Math.PI * i / n), ya + ry * Math.sin(Math.PI * i / n)]
    for (let i = 0; i < n; i++) {
      const [x0, y0] = f(i), [x1, y1] = f(i + 1)
      e.cara([[x0, y0, d], [x1, y1, d], [x1, yt, d], [x0, yt, d]], c)
      e.cara([[x0, y0, d - grosor], [x1, y1, d - grosor], [x1, y1, d], [x0, y0, d]], tinte(c, .78))
    }
  }
  e.cara([[s, ya, d], [b, ya, d], [b, yt, d], [s, yt, d]], c)
}
