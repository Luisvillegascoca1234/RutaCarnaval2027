import { hierro, tinte } from './piezasAyacuchoMercado'
import { chapas, tono } from './piezasMontesMercado'

// Piezas comunes de Petot entre Junín y Caro. Reciben el estuche de medido():
// abscisas en metros desde el extremo izquierdo de la acera, mirando desde
// la calle, tomadas de los alzados rectificados de agosto de 2015.
export { cal, sombra, acero, hierro, medido, tinte } from './piezasAyacuchoMercado'
export { calvas, chapas, cornisa, lonaFija, recercado, trapecio, tono, verja } from './piezasMontesMercado'
export { bloques, cartela, mitra, ola, rejaTijera, tigo, viva } from './piezasCocW'
export { rejaHorizontal, ventanaMarco } from './piezasCamachoMercado'

// Azar fijo por posición: las dos pasadas del dibujo dan lo mismo.
const azar = (n) => { const q = Math.sin(n * 12.9898) * 43758.5453; return q - Math.floor(q) }

// Muro cuya coronación cae de ya (en a) a yb (en b), con su faldón detrás.
export function inclinado(e, a, b, ya, yb, fondo, c, teja, { vuelo = .16, canto = .12, base = -.3 } = {}) {
  e.cara([[a, base, 0], [b, base, 0], [b, yb, 0], [a, ya, 0]], c)
  e.cara([[a, base, -fondo], [a, base, 0], [a, ya, 0], [a, ya, -fondo]], tinte(c, .93)); e.cara([[b, base, 0], [b, base, -fondo], [b, yb, -fondo], [b, yb, 0]], tinte(c, .93))
  e.cara([[a, ya + .04, vuelo], [b, yb + .04, vuelo], [b, yb + .04, -fondo], [a, ya + .04, -fondo]], teja)
  e.cara([[a, ya + .04 - canto, vuelo], [b, yb + .04 - canto, vuelo], [b, yb + .04, vuelo], [a, ya + .04, vuelo]], tinte(teja, .82)); e.cara([[b, yb - .1, 0], [a, ya - .1, 0], [a, ya + .04 - canto, vuelo], [b, yb + .04 - canto, vuelo]], tinte(teja, .55))
}

// Cerco de planchas desiguales, oxidadas o galvanizadas.
const oxidos = [0x8a4f42, 0xa9a7a2, 0x6f4238, 0x9a958e, 0x84564a, 0xb3b0aa]
export function cerco(e, a, b, alto, { d = .07, tonos = oxidos, ancho = .8, base = .02 } = {}) {
  const n = Math.max(1, Math.round((b - a) / ancho)), w = (b - a) / n
  for (let i = 0; i < n; i++) {
    const c = tonos[Math.floor(azar(a + i) * tonos.length)], y = base + (alto - base) * (.92 + .12 * azar(a * 3 + i)), p = a + i * w, k = d + .02 * (i % 2)
    e.caja(p, p + w, base, y, k - .03, k, c)
    e.fino(() => { for (let s = p + .06; s < p + w - .03; s += .13) e.pano(s, s + .05, base + .02, y - .02, tinte(c, .78), k + .008) })
  }
}

// Papeles pegados.
export function papeles(e, a, b, y0, y1, n, d = .11, tonos = [0xe7e4dc, 0xc9d6de, 0xd9b9b4, 0xe2d8b0]) {
  e.fino(() => { for (let i = 0; i < n; i++) { const s = a + (b - a) * azar(a + i * 7), y = y0 + (y1 - y0) * azar(b + i * 5), w = .18 + .16 * azar(i + a); e.pano(s, s + w, y, y + w * 1.4, tonos[i % tonos.length], d); e.pano(s + .03, s + w - .03, y + w * .7, y + w * 1.2, tinte(tonos[i % tonos.length], .72), d + .004) } })
}

// Paño de vidrio con su carpintería.
export function vidriera(e, a, b, y0, y1, n, travesanos, marco, c = 0x6d8f92, d = .03, tile = 'espejo', grosor = .05) {
  e.pano(a, b, y0, y1, c, d, tile); e.fino(() => e.reticula(a, b, y0, y1, n, travesanos, marco, d + .02, grosor))
  e.base(() => e.marco(a, b, y0, y1, .06, marco, d + .03, true))
}

// Hueco de obra, abierto hasta las viguetas del forjado.
export function abierto(e, a, b, y0, y1, d = .02, cielo = 0x9b835c) {
  e.pano(a, b, y0, y1, 0x3a322b, d); e.pano(a, b, y1 - (y1 - y0) * .45, y1, cielo, d + .004)
  e.fino(() => { for (let s = a + .12; s < b - .06; s += .3) e.pano(s, s + .08, y1 - (y1 - y0) * .45, y1, 0x5d4c38, d + .008) })
}
// El mismo hueco cegado con planchas.
export const cegado = (e, a, b, y0, y1, c = 0xaaa49b, d = .02) => { e.pano(a, b, y0, y1, 0x3a332d, d); chapas(e, a + .04, b - .04, y1 - y0 - .05, c, d + .03, y0) }

// Medianera de ladrillo con pilares y forjados de hormigón.
export function medianera(m, L, y0, y1, { c = 0xbf7a63, horm = 0xa39b8f, piso = 2.8, luz = 3.4 } = {}) {
  m.trama(0, L, y0, y1, tono(c, 'ladrillo'), 'ladrillo', 2.1, 1.9)
  for (let y = y0 + piso; y < y1 - .3; y += piso) m.pano(0, L, y - .13, y + .13, horm, .02)
  for (let s = luz; s < L - .4; s += luz) m.pano(s - .13, s + .13, y0, y1, horm, .021)
}

// Cuadrícula de juntas finas: azulejo, baldosa o encofrado.
export function juntas(e, a, b, y0, y1, w, h, c, d = .016, t = .018) {
  e.fino(() => {
    const n = Math.max(1, Math.round((b - a) / w)), m = Math.max(1, Math.round((y1 - y0) / h))
    for (let i = 1; i < n; i++) e.pano(a + (b - a) * i / n - t / 2, a + (b - a) * i / n + t / 2, y0, y1, c, d)
    for (let j = 1; j < m; j++) e.pano(a, b, y0 + (y1 - y0) * j / m - t / 2, y0 + (y1 - y0) * j / m + t / 2, c, d)
  })
}

// Bloque de vidrio con su retícula de juntas claras.
export function paves(e, a, b, y0, y1, c = 0xa9b7b2, junta = 0xe6e9e4, d = .02, paso = .2) {
  e.pano(a, b, y0, y1, c, d); juntas(e, a, b, y0, y1, paso, paso, junta, d + .01, .024)
}

// Arco de medio punto de un orden: tímpano oscuro, rosca y jambas.
export function arcoRomano(e, a, b, y0, ya, { rosca = 0xe9dfcc, vidrio = 0x33353a, t = .15, d = .1, jamba = 0xb07a42, n = 8 } = {}) {
  const { g } = e, x0 = e.X(a), x1 = e.X(b), m = (x0 + x1) / 2, r = (x1 - x0) / 2, p = (i, q) => [m - Math.cos(Math.PI * i / n) * (r + q), ya + Math.sin(Math.PI * i / n) * (r + q)]
  e.pano(a, b, y0, ya, vidrio, .02)
  e.base(() => {
    for (let i = 0; i < n; i += 2) g.quad([m, ya, .02], [...p(i + 2, 0), .02], [...p(i + 1, 0), .02], [...p(i, 0), .02], vidrio)
    for (let i = 0; i < n; i++) { const A = p(i, 0), B = p(i + 1, 0), C = p(i + 1, t), D = p(i, t); g.quad([...B, d], [...A, d], [...D, d], [...C, d], rosca) }
  })
  e.fino(() => { for (let i = 0; i < n; i++) g.quad([...p(i, 0), .02], [...p(i + 1, 0), .02], [...p(i + 1, 0), d], [...p(i, 0), d], tinte(rosca, .8)) })
  const w = t / e.k
  for (const s of [a - w * .75, b - w * .25]) e.caja(s, s + w, y0, ya - .1, 0, d * .7, jamba)
  e.fino(() => { for (const s of [a - w * 1.1, b - w * .15]) e.caja(s, s + w * 1.25, ya - .1, ya + .02, 0, d + .03, rosca) })
}

// Sillarejo de castillo: tono de base y piezas sueltas de color vario.
const piedras = [0x8d7c62, 0x9c8a6d, 0x776c5c, 0xa3957c, 0x857058, 0x6f685e, 0xab9a7d]
export function sillarejo(e, a, b, y0, y1, d = .012, paso = .46) {
  e.trama(a, b, y0, y1, tono(0x8f8069, 'piedra'), 'piedra', 1.7, 1.7, d)
  e.fino(() => {
    for (let y = y0 + .02, j = 0; y < y1 - .12; j++) { const h = Math.min(y1 - y, .2 + .16 * azar(j + a)); for (let s = a; s < b - .08;) { const w = Math.min(b - s, paso * (.6 + .9 * azar(s * 3 + j))); e.pano(s + .015, s + w - .015, y + .012, y + h - .012, piedras[Math.floor(azar(s + j * 11) * 7)], d + .006); s += w } y += h }
  })
}
export function almenas(e, a, b, y, alto, d0, d1, c = 0x8a7b63, paso = 1.25, lleno = .52) {
  const n = Math.max(1, Math.round((b - a) / paso)), w = (b - a) / n
  for (let i = 0; i < n; i++) e.caja(a + (i + .5 - lleno / 2) * w, a + (i + .5 + lleno / 2) * w, y - .02, y + alto, d0, d1, tinte(c, .95 + .1 * (i % 3) / 2))
}
// Cubo semicilíndrico almenado; ventanas da los ángulos de sus saeteras.
export function cubo(e, s, r, y0, y1, { d = 0, saeteras = [], v0, v1, c = 0x8f8069, almena = .4, pie = true, n = 8 } = {}) {
  e.curva(s, d, r, 0, 180, n, y0, y1, (i) => tinte(c, .92 + .09 * (i % 3)))
  if (pie) e.tapa(s, d, r + .06, 0, 180, n, y0, tinte(c, .7))
  e.tapa(s, d, r, 0, 180, n, y1, tinte(c, .85))
  e.curva(s, d, r + .03, 0, 180, n, y1 - .02, y1 + almena, (i) => i % 2 ? null : tinte(c, 1.05))
  e.fino(() => { e.curva(s, d, r + .06, 0, 180, n, y0, y0 + .14, tinte(c, .8)); e.curva(s, d, r - .1, 180, 0, n, y1 - .02, y1 + almena, (i) => i % 2 ? null : tinte(c, .8)) })
  const P = (t, q) => { const w = t * Math.PI / 180; return [s + Math.cos(w) * q / e.k, d + Math.sin(w) * q] }
  for (const t of saeteras) {
    const [a, da] = P(t + 15, r + .02), [b, db] = P(t - 15, r + .02)
    e.pliegue(a, da, b, db, (m) => { m.pano(a, b, v0, v1, 0x2f2a26, .02); m.fino(() => { m.marco(a, b, v0, v1, .05, 0x8a5a2f, .04, true); m.linea((a + b) / 2, v0, (a + b) / 2, v1, .04, 0x8a5a2f, .035) }) })
  }
  e.fino(() => { for (let y = y0 + .2; y < y1; y += .3) for (let i = 0; i < n; i++) { const t = 180 * (i + .5 * (Math.round(y * 10) % 2)) / n; if (saeteras.some((q) => Math.abs(q - t) < 22) && y > v0 - .1 && y < v1 + .1) continue; const [a, da] = P(t, r + .012); e.g.box(e.X(a), y, da, .04, .26, .04, 0x6d6353) } })
}

// Reja de barrotes con cenefa de aros en la franja alta.
export function rejaAros(e, a, b, y0, y1, c = hierro, d = .14, paso = .15) {
  e.fino(() => {
    for (let s = a; s < b + .01; s += paso) e.pano(s - .012, s + .012, y0, y1, c, d)
    for (const y of [y0 + .05, y1 - .32, y1 - .04]) e.pano(a, b, y - .018, y + .018, c, d + .004)
    for (let s = a + .3; s < b - .1; s += .42) e.g.ring(e.X(s), y1 - .18, d + .006, .08, .08, .02, c, 10)
  })
}

// Reja labrada de varilla: aros enlazados sobre barrotes cruzados.
export function rejaLabrada(e, a, b, y0, y1, c, d = .15, paso = .34) {
  e.fino(() => {
    const n = Math.max(2, Math.round((b - a) / paso)), m = Math.max(2, Math.round((y1 - y0) / paso)), w = (b - a) / n, h = (y1 - y0) / m
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const s = a + i * w, y = y0 + j * h; e.linea(s, y, s + w, y + h, .02, c, d); e.linea(s, y + h, s + w, y, .02, c, d); if ((i + j) % 2) e.g.ring(e.X(s + w / 2), y + h / 2, d + .004, w * .24, w * .24, .018, c, 8) }
    e.marco(a, b, y0, y1, .03, c, d + .004, true)
  })
}

// Cuarterones en espiga de tablas anchas, con montante de barrotes.
export function espigaAncha(e, a, b, y0, y1, c, montante = 0, d = .02) {
  const m = (a + b) / 2, yt = y1 - montante
  e.pano(a, b, y0, yt, c, d); if (montante) e.pano(a, b, yt, y1, 0x2f2b28, d, 'cristal')
  e.fino(() => {
    for (const [p, q] of [[a, m], [b, m]]) for (let y = y0 - Math.abs(q - p) * .8; y < yt; y += .2) { const f = (s) => y + Math.abs(s - p) * .8, u0 = Math.max(0, (y0 - y) / .8), u1 = Math.min(Math.abs(q - p), (yt - y) / .8), k = Math.sign(q - p); if (u1 > u0) e.linea(p + k * u0, f(p + k * u0), p + k * u1, f(p + k * u1), .025, tinte(c, .62), d + .01) }
    e.pano(m - .03, m + .03, y0, yt, tinte(c, .5), d + .014); e.marco(a, b, y0, y1, .06, tinte(c, .8), d + .05, true)
    if (montante) { e.pano(a, b, yt - .04, yt + .04, tinte(c, .85), d + .05); for (let s = a + .22; s < b - .1; s += .24) e.pano(s - .025, s + .025, yt, y1, c, d + .04) }
  })
}

// Rótulo pintado en minúsculas: la palabra, la tilde curva y la sonrisa.
export function letraTigo(e, s, y, h, d = .03) {
  const blanco = 0xf1f0ea
  e.fino(() => {
    const X = (u) => s + (u - .66) * h, Y = (v) => y + (v - .25) * h, g = .15 * h
    const raya = (a, m, b, n) => e.linea(X(a), Y(m), X(b), Y(n), g, blanco, d)
    const arco = (cx, cy, r, a0, a1, w = g, n = 7) => { const p = (q) => { const t = (a0 + (a1 - a0) * q / n) * Math.PI / 180; return [X(cx + Math.cos(t) * r), Y(cy + Math.sin(t) * r)] }; for (let k = 0; k < n; k++) e.linea(...p(k), ...p(k + 1), w, blanco, d + .002) }
    raya(.08, .1, .08, .74); raya(-.06, .47, .27, .47); arco(.19, .11, .11, 180, 290, g, 3)
    raya(.41, 0, .41, .5); raya(.41, .64, .41, .78)
    arco(.76, .25, .21, 0, 360); raya(.97, .5, .97, -.1); arco(.77, -.1, .2, 0, -145, g, 4)
    arco(1.37, .25, .21, 0, 360); arco(1.37, .56, .28, 155, 25, .11 * h, 5); arco(.82, -.16, .42, 205, 335, .12 * h, 6)
  })
}
