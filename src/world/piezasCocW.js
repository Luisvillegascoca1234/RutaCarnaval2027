import { cal, tinte } from './piezasAyacuchoMercado'

// Piezas de Caro y Cochabamba entre Petot y Camacho. Reciben el estuche de
// medido(): abscisas en metros de izquierda a derecha mirando desde la calle.

// Las siete esquinas de estas cuadras son chaflanes casi a 45° de cada
// calle: lo que vuela d metros se prolonga d·tan(22,5°) para encontrarse.
const inglete = Math.tan(Math.PI / 8)

// Cuerpo volado de planta trapecial. ia e ib valen 1 en el extremo que da al
// chaflán y 0 en el que muere en la medianera.
export function mitra(e, a, b, y0, y1, d, c, ia = 0, ib = 0, d0 = 0) {
  const p = (d) => [a - ia * d * inglete / e.k, b + ib * d * inglete / e.k]
  const [l, r] = p(d), [m, n] = p(d0)
  e.cara([[l, y0, d], [r, y0, d], [r, y1, d], [l, y1, d]], c)
  e.cara([[m, y0, d0], [n, y0, d0], [r, y0, d], [l, y0, d]], tinte(c, .78))
  e.cara([[l, y1, d], [r, y1, d], [n, y1, d0], [m, y1, d0]], tinte(c, 1.04))
  if (!ia) e.cara([[a, y0, d0], [a, y0, d], [a, y1, d], [a, y1, d0]], tinte(c, .92))
  if (!ib) e.cara([[b, y0, d], [b, y0, d0], [b, y1, d0], [b, y1, d]], tinte(c, .92))
}

// Baranda corrida sobre una losa volada, ingletada en los chaflanes.
export function barandal(e, a, b, y, d, h, c, ia = 0, ib = 0) {
  const l = a - ia * d * inglete / e.k, r = b + ib * d * inglete / e.k
  e.baranda(l, r, y, d, h, c); e.linea(l, y + h, r, y + h, .05, c, d)
}

// Faldones de una casa baja con chaflán: las dos alas y el paño oblicuo
// comparten alero, vuelo y pendiente. cara dice de qué lado cae el chaflán.
export function faldones(e, cara, { corte, y, vuelo = .7, cumbrera = 3.6, patio = 7.2, sube = 1.7, color, canto = tinte(color, .8), hastial = cal }) {
  const { g, detalle } = e, { W, quad, box } = g, y1 = y + sube, tope = y - .26
  const X = (a) => cara === 'izq' ? W - a : a, p = (a, h, d) => [X(a), h, d], q = vuelo * inglete
  if (cara === 'chaflan') {
    const alto = [W / 2, y1, corte * Math.SQRT1_2 - cumbrera * Math.SQRT2]
    if (!detalle) {
      quad([-q, y, vuelo], [W + q, y, vuelo], alto, alto, tinte(color, .96))
      quad([-q, tope, vuelo - .02], [W + q, tope, vuelo - .02], [W + q, y, vuelo], [-q, y, vuelo], canto)
      quad([0, tope, 0], [W, tope, 0], [W + q, tope, vuelo - .02], [-q, tope, vuelo - .02], tinte(canto, .7))
    } else for (let a = -q + .1; a < W + q; a += .22) {
      const u = 1 - Math.abs(a - W / 2) / (W / 2 + q), d = vuelo + (alto[2] - vuelo) * u
      quad([a - .035, y + .02, vuelo], [a + .035, y + .02, vuelo], [a + .035, y + sube * u + .02, d], [a - .035, y + sube * u + .02, d], tinte(color, .72))
    }
    return
  }
  const cima = W + corte - cumbrera, borde = W + q
  if (!detalle) {
    quad(p(0, y, vuelo), p(borde, y, vuelo), p(cima, y1, -cumbrera), p(0, y1, -cumbrera), color)
    quad(p(0, y1, -cumbrera), p(cima, y1, -cumbrera), p(W + corte - patio, y, -patio), p(0, y, -patio), tinte(color, .9))
    quad(p(0, y, vuelo * .2), p(0, y, -patio), p(0, y1 - .04, -cumbrera), p(0, y1 - .04, -cumbrera), hastial)
    quad(p(0, tope, vuelo - .02), p(borde, tope, vuelo - .02), p(borde, y, vuelo), p(0, y, vuelo), canto)
    quad(p(0, tope, 0), p(W, tope, 0), p(borde, tope, vuelo - .02), p(0, tope, vuelo - .02), tinte(canto, .7))
    box(X(cima / 2), y1 + .03, -cumbrera, cima, .1, .24, tinte(color, 1.08))
    return
  }
  for (let a = .11; a < borde; a += .22) {
    const u = a < cima ? 1 : (borde - a) / (borde - cima)
    if (u > .04) quad([X(a) - .035, y + .02, vuelo], [X(a) + .035, y + .02, vuelo], [X(a) + .035, y + sube * u + .02, vuelo - (vuelo + cumbrera) * u], [X(a) - .035, y + sube * u + .02, vuelo - (vuelo + cumbrera) * u], tinte(color, .72))
  }
}

// Mural de telefonía: aro ovalado, palabra, sonrisa y globos de colores.
export function tigo(e, s, y, r, { globos = 0, letra = r * .72, muro, d = .03, lleno } = {}) {
  // Con muro, los colores se dan desvaídos: a medio camino del de la pared.
  const mezcla = (h) => [16, 8, 0].reduce((v, n) => v | Math.round((h >> n & 255) * .6 + (muro >> n & 255) * .4) << n, 0)
  const c = (h) => muro == null ? h : mezcla(h), { g, X } = e, x = X(s)
  if (lleno != null) e.base(() => g.ring(x, y, d - .008, 0, 0, r, c(lleno), 26))
  e.fino(() => {
    if (globos) for (const [f, h, q, col] of [[1.4, .02, .43, 0xe3c351], [1.86, -.2, .33, 0x79b04c], [2.04, .27, .19, 0xcf4043]]) g.ring(x + globos * r * f, y + r * h, d - .004 + q * .004, 0, 0, r * q, c(col), 18)
    if (lleno == null) g.ring(x, y, d, r * .97, r * .99, .05, c(0xf2f3f6), 28)
    e.texto('tigo', s - r * .86 / e.k, s + r * .86 / e.k, y + r * .08, letra, c(0xf4f5f8), d + .004)
    for (let k = 0; k < 6; k++) { const t = (k0) => { const v = (208 + 124 * k0 / 6) * Math.PI / 180; return [x + Math.cos(v) * r * .3, y - r * .38 + Math.sin(v) * r * .24] }, [a, m] = t(k), [b, n] = t(k + 1); g.line(a, m, b, n, d + .004, r * .09, c(0xf4f5f8)) }
  })
}

// Logotipo pintado de cuatro trazos en zigzag con la barra de la última letra.
export function viva(e, a, b, y0, y1, c, sombra, grosor = .16, d = .03) {
  const h = y1 - y0, L = b - a, P = [[0, .8], [.2, 0], [.42, .62], [.55, .12], [.78, 1], [1, .1]]
  e.fino(() => {
    for (const [dx, dy, col, z] of sombra == null ? [[0, 0, c, d]] : [[.05, -.05, sombra, d - .006], [0, 0, c, d]])
      P.slice(1).forEach(([u, v], i) => e.linea(a + P[i][0] * L + dx, y0 + P[i][1] * h + dy, a + u * L + dx, y0 + v * h + dy, grosor, col, z + i * .001))
  })
}

// Revoque caído: contorno mordido, con entrantes grandes y dientes chicos, que
// deja ver el adobe. De cerca, la sombra del canto por arriba y las hiladas.
export function caido(e, s, y, rx, ry, c, d = .018, n = 11) {
  const R = e.detalle ? null : Array.from({ length: n }, () => .72 + .5 * e.g.r()), azar = (i) => { const k = Math.sin(i * 12.9898 + s * 7.31 + y * 3.7) * 43758.5453; return k - Math.floor(k) }
  // En la pasada fina el sorteo de la lejana ya no está: el canto va por dentro.
  const radio = (i) => R ? (i % 2 ? (R[(i - 1) / 2] + R[((i + 1) / 2) % n]) / 2 : R[i / 2]) * (.86 + .28 * azar(i)) : .7
  const p = (i, k = 1) => { const t = Math.PI * i / n, q = radio(i % (2 * n)) * k; return [s + Math.cos(t) * rx * q, Math.max(.04, y + Math.sin(t) * ry * q), d] }
  e.base(() => { for (let i = 0; i < 2 * n; i += 2) e.cara([[s, y, d], p(i), p(i + 1), p(i + 2)], c) })
  if (rx * ry < .06) return
  e.fino(() => {
    const paso = .14, z = d + .005
    for (let v = Math.ceil((y - ry * .55) / paso) * paso; v < y + ry * .55; v += paso) {
      const k = rx * .62 * Math.sqrt(Math.max(0, 1 - ((v - y) / ry) ** 2)), a = Math.round(v / paso) % 2 ? 0 : .16
      if (k < .1 || v < .06) continue
      e.cara([[s - k, v, z], [s + k, v, z], [s + k, v + .012, z], [s - k, v + .016, z]], tinte(c, .84))
      for (let u = Math.ceil((s - k) / .32) * .32 + a; u < s + k; u += .32) e.cara([[u, v, z], [u + .013, v, z], [u + .013, v + paso * .9, z], [u, v + paso * .9, z]], tinte(c, .87))
    }
  })
}

// Franja ondulada entre dos colores: y0 constante y borde superior en ola.
export function ola(e, a, b, y0, f, c, d = .014, n = 14) {
  for (let i = 0; i < n; i++) { const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n; e.cara([[p, y0, d], [q, y0, d], [q, f(q), d], [p, f(p), d]], c) }
}

// Ventana de arco rebajado con rosca de ladrillo visto.
export function arcoLadrillo(e, a, b, y0, y1, c = 0x9a4a35, o = {}) {
  const m = (a + b) / 2, r = (b - a) / 2, f = .18, d = o.d ?? .03
  e.ventana(a, b, y0, y1, o.marco ?? 0x5b3a2a, { d, hojas: 3, cuadros: 2, tile: 'cristal' })
  for (const s of [a - .16, b]) e.caja(s, s + .16, y0 - .1, y1, d - .03, d + .1, c)
  e.caja(a - .2, b + .2, y0 - .2, y0 - .06, d - .03, d + .16, c)
  for (let k = 0; k < 7; k++) { const p = -1 + 2 * k / 7, q = p + 2 / 7, h = (t) => y1 + f * (1 - t * t); e.cara([[m + r * 1.12 * p, h(p) - .02, d + .1], [m + r * 1.12 * q, h(q) - .02, d + .1], [m + r * 1.12 * q, h(q) + .16, d + .1], [m + r * 1.12 * p, h(p) + .16, d + .1]], tinte(c, k % 2 ? .92 : 1.06)); e.cara([[m + r * p, y1 - .02, d + .06], [m + r * q, y1 - .02, d + .06], [m + r * q, h(q), d + .06], [m + r * p, h(p), d + .06]], tinte(c, .8)) }
}

// Alero de chapa a rayas sobre dos brazos.
export function aleroRayado(e, a, b, y0, y1, vuelo, c1, c2, paso = .3) {
  const n = Math.max(2, Math.round((b - a) / paso))
  for (let i = 0; i < n; i++) { const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n; e.cara([[p, y1, .02], [q, y1, .02], [q, y0, vuelo], [p, y0, vuelo]], i % 2 ? c1 : c2) }
  e.caja(a, b, y0 - .07, y0, vuelo - .05, vuelo, tinte(c1, .8))
  for (const s of [a + .08, b - .08]) e.cara([[s, y1, .02], [s, y0 - .03, vuelo - .04], [s, y0 - .09, vuelo - .04], [s, y1 - .06, .02]], tinte(c1, .6))
}

// Lajas menudas en hiladas, como las del bajo de la esquina de Caro.
export function hiladas(e, a, b, alto, d = .02) {
  const tonos = [0xa3978a, 0x7d8688, 0xa07a62, 0xb5a994, 0x6d7274, 0x93897c]
  e.pano(a, b, .05, alto, 0x8d877d)
  e.fino(() => { const r = e.g.r; for (let y = .08; y < alto - .04; y += .115) for (let s = a; s < b - .1;) { const w = Math.min(b - s, .3 + r() * .5); e.pano(s + .008, s + w - .008, y, Math.min(alto, y + .1), tonos[Math.floor(r() * 6)], d); s += w } })
}

// Fábrica de bloque de cara partida a rompejuntas, con la junta señalada.
export function bloques(e, a, b, y0, y1, c, junta, alto = .28, ancho = .55, d = .012) {
  e.pano(a, b, y0, y1, c, d)
  e.fino(() => {
    const n = Math.max(1, Math.round((y1 - y0) / alto)), h = (y1 - y0) / n, r = e.g.r
    e.pano(a, b, y0, y1, junta, d + .004)
    for (let j = 0; j < n; j++) for (let s = a - (j % 2) * ancho / 2; s < b - .03; s += ancho) { const p = Math.max(a, s) + .018, q = Math.min(b, s + ancho) - .018; if (q > p) e.pano(p, q, y0 + j * h + .018, y0 + (j + 1) * h - .018, tinte(c, .93 + r() * .14), d + .008) }
  })
}

// Reja plegable de tijera: barrotes dobles y tres hileras de rombos.
export function rejaTijera(e, a, b, h, c = 0x26262a, d = .1) {
  e.fino(() => {
    const n = Math.max(4, Math.round((b - a) / .24)), w = (b - a) / n
    for (let k = 0; k <= n; k++) e.pano(a + k * w - .02, a + k * w + .02, .1, h, c, d)
    for (const y of [.25, h / 2 - .12, h - .5]) for (let k = 0; k < n; k++) { const s = a + k * w; e.linea(s, y, s + w, y + .26, .022, c, d + .006); e.linea(s, y + .26, s + w, y, .022, c, d + .006) }
    e.pano(a, b, h - .05, h, c, d + .004); e.pano((a + b) / 2 - .05, (a + b) / 2 + .05, .1, h, c, d + .008)
  })
}

// Placa de cartela bajo ventana, de esquinas recortadas.
export function cartela(e, a, b, y0, y1, c, d) {
  const q = .14
  e.caja(a + q, b - q, y0, y1, d - .02, d + .035, c); e.caja(a, b, y0 + q, y1 - q, d - .02, d + .035, c)
}
