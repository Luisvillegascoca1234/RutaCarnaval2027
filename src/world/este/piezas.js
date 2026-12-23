// Edificios de la zona este que no caben en un predio plano: la esquina
// redonda del Hotel Oporto y el esqueleto de hormigón de Villarroel. Medidas y
// colores de las panorámicas de julio y agosto de 2015.

import { CARTEL, CHAPA, VIDRIO } from '../materia'

// Ejes del hotel: s hacia el este por 21 de Enero, d hacia el sur por el jardín.
export const centroOporto = [123.36, 410.5, .2806]
const blanco = 0xeceae3, canela = 0xcf9468, vidrio = VIDRIO | 0x4a8590, vidrioOscuro = VIDRIO | 0x2f5a63, plata = CHAPA | 0xcfd2d0

export function oporto() {
  return ({ caja, tubo }) => {
    const c = 1.7, r = 3.4
    // Planta baja con pilares, faja del rótulo y mirador bajo acristalado.
    tubo(c, 2.2, c, r - .7, 4.4, 0x3a3f40)
    for (const a of [-2.7, -1.95, -1.2]) tubo(c + Math.cos(a) * (r - .2), 1.7, c + Math.sin(a) * (r - .2), .24, 3.4, blanco)
    tubo(c, 4.1, c, r + .05, 1.4, blanco)
    tubo(c, 5.15, c, r + .12, .7, canela)
    tubo(c, 7, c, r - .05, 3, vidrioOscuro)
    tubo(c, 8.9, c, r + .15, .9, canela)
    // Cinco plantas de vidrio curvo entre petos blancos.
    for (let i = 0; i < 5; i++) {
      const y = 9.35 + i * 3.1
      tubo(c, y + 1.1, c, r - .1, 2.2, vidrio)
      tubo(c, y + 2.65, c, r, .9, blanco)
    }
    // Dos fustes plateados y la visera circular del remate.
    for (const [s, d] of [[5.7, .1], [-.42, 5.6]]) { tubo(s, 17.4, d, .36, 17, plata); caja(s, 9.2, d, 1.2, .8, 1.2, canela) }
    tubo(c, 25.4, c, r + .5, 1, blanco)
    tubo(c, 27, c, r + .1, 2.4, vidrio)
    tubo(c, 28.8, c, r + .7, 1.3, blanco)
    tubo(c, 29.55, c, r + 1.1, .4, canela)
    for (const a of [-2.8, -2.35, -1.9, -1.45]) tubo(c + Math.cos(a) * (r + .1), 10.4, c + Math.sin(a) * (r + .1), .03, 1, 0xb58a4c)
    
    // Balcones de la cara del jardín.
    caja(-.36, 19.4, 9.1, .4, 21.4, 4.2, blanco)
    // Cuerpo de la torre, detrás de las dos fachadas.
    caja(6.9, 15, 7.95, 9, 29.8, 13.1, 0xe3dfd4)
    for (let i = 0; i < 7; i++) {
      const y = 9.4 + i * 3.1
      caja(-.9, y, 9.1, 1, .16, 3.7, blanco)
      caja(-1.36, y + .5, 9.1, .08, .9, 3.7, i ? blanco : 0xb7b2a6)
      caja(-.56, y + 1.6, 9.1, .06, 2, 3.3, vidrioOscuro)
    }
  }
}
export function rotulosOporto(escribir) {
  const giro = -2.2, r = 3.52
  escribir('EL FOGÓN', 3, .62, 0xb5322b, (u, v) => [1.7 + r * Math.cos(giro - u / r), 4.12 + v, 1.7 + r * Math.sin(giro - u / r)])
}

// Esqueleto abandonado: s de oeste a este por Villarroel, d hacia la calle.
export const centroEsqueleto = [185.24, 225.29, .2386]
const hormigon = 0xb3aa98, techo = 0xb29a70
export function esqueleto() {
  return ({ caja }) => {
    const x = [5.8, 11, 16.2, 21.4, 26.6, 31.8], filas = [-.9, -6.6, -12.3, -18], pisos = [3, 6.6, 10.2, 13.8]
    for (const s of x) for (const d of filas) caja(s, 6.9, d, .5, 13.8, .55, hormigon)
    for (const s of [2.2, 35.6]) for (const d of filas) caja(s, 5.1, d, .5, 10.2, .55, hormigon)
    pisos.forEach((y, i) => {
      const [a, b] = i < 3 ? [1.9, 35.9] : [5.5, 32.1]
      caja((a + b) / 2, y - .12, -9.45, b - a, .22, 17.6, techo)
      for (const d of [-.62, -18.28]) caja((a + b) / 2, y, d, b - a, .5, .3, hormigon)
      for (const s of [a, b]) caja(s, y, -9.45, .3, .5, 17.6, hormigon)
      for (const s of x) caja(s, y - .32, -9.45, .3, .3, 17, 0x9c8a68)
      // El vuelo del tramo central.
      if (i) caja(18.8, y + .1, -.3, 5.6, .5, .5, hormigon)
    })
    // Tabiques de ladrillo del fondo.
    caja(33.6, 1.5, -.9, 3.6, 2.6, .2, 0xb0705a)
    caja(24, 4.7, -18, 4.6, 3, .2, 0xb0705a)
  }
}

// Farol municipal de fuste rojo con pantalla de cono invertido.
const farolRojo = (tubo, s, d) => {
  tubo(s, .3, d, .16, .4, 0x8d8a83)
  tubo(s, 2.9, d, .055, 5.6, 0xb23a35)
  tubo(s, 5.72, d, .13, .12, 0xb23a35); tubo(s, 5.88, d, .22, .2, 0xe6e2d4); tubo(s, 6.02, d, .36, .1, 0xc9c8c0)
}
// Jardineras de los medianos de Villarroel: bordillo rojo, césped y copas bajas.
export const jardineras = (largo, tramo, ancho = 1.1) => (obstaculo, arbol) => {
  const n = Math.floor(largo / tramo), centros = Array.from({ length: n }, (_, i) => (i + .5) * largo / n)
  centros.forEach((s, i) => arbol(s + (i % 2 ? 2.6 : -2.2), 0, 2.6 + (i * 7 % 5) * .32, 'copa'))
  const faroles = centros.slice(1).map((s) => s - largo / n / 2)
  for (const s of faroles) obstaculo(s, 0, .28)
  return ({ caja, tubo, verde }) => centros.forEach((s, i) => {
    const l = largo / n - 3.4
    if (i) farolRojo(tubo, faroles[i - 1], 0)
    caja(s, .3, 0, l, .34, ancho * 2, 0xb0564a)
    const q = l / 2 - .15, m = ancho - .15
    verde.lecho([[s - q, .492, -m], [s + q, .492, -m]], [[s - q, .492, m], [s + q, .492, m]], { desgaste: .22 + i % 4 * .07, seco: .3 + i % 3 * .15 })
    caja(s, .5, 0, l, .06, .12, 0x9c4a40)
    for (const k of [-.3, .12, .34]) verde.recortado(s + k * l, .48, (i % 2 ? .3 : -.3), [.4, .62, .4], { especie: 'ligustro', giro: s + k })
  })
}
// Explanada de servicio al sur de Villarroel: pavimento abierto a la calle, topes
// rojos en media esfera y jardineras redondas. parterres: [abscisa, fondo, radio, árbol].
export const explanada = (largo, fondo, parterres) => (obstaculo, arbol) => {
  for (const [s, d, , h] of parterres) if (h) arbol(s, d, h, 'bare')
  return ({ paño, globo, caja, verde }) => {
    const n = Math.ceil(largo / 9)
    for (let i = 0; i < n; i++) {
      const a = i * largo / n, b = (i + 1) * largo / n
      paño([a, .15, fondo], [b, .15, fondo], [b, .15, 0], [a, .15, 0], i % 2 ? 0xaaa49a : 0xb0aaa0)
      caja((a + b) / 2, .155, fondo * .36, b - a, .02, .5, 0xc9c4b8)
      if (!parterres.some(([s, d, r]) => Math.abs(s - b) < r + 1 && d < r + 2)) globo(b, .14, .9, .62, 0x9c4a42, .36)
    }
    for (const [s, d, r] of parterres) {
      const m = 18, p = (i, q, y) => [s + Math.cos(i * Math.PI * 2 / m) * q, y, d + Math.sin(i * Math.PI * 2 / m) * q]
      // El murete sube en arco por el lado de las casas.
      const alto = (i) => .46 + .42 * Math.max(0, Math.sin(i * Math.PI * 2 / m))
      for (let i = 0; i < m; i++) {
        const j = i + 1, a = alto(i), b = alto(j)
        paño(p(j, r, .1), p(i, r, .1), p(i, r, a), p(j, r, b), 0xb0564a)
        paño(p(i, r - .28, a), p(j, r - .28, b), p(j, r, b), p(i, r, a), 0xc26a5c)
        paño(p(i, r - .28, .4), p(j, r - .28, .4), p(j, r - .28, b), p(i, r - .28, a), 0x9c4a42)
      }
      verde.parche(Array.from({ length: m }, (_, i) => p(i, r - .28, .44)), { desgaste: .2 + s % 1 * .3, seco: .3 + s % .7, troncos: parterres.filter((q) => q[0] === s && q[3]).map(() => [s, d, 1.1]) })
      for (const [u, v] of [[-.45, -.2], [.5, .1], [.1, -.55]]) verde.recortado(s + u * r, .43, d + v * r, [.4, .62, .38], { especie: 'ligustro', giro: s + u })
    }
  }
}
// Rotonda Ex-Terminal: bordillo inclinado de pintura rojiza gastada y un montículo
// de tierra con hierba rala. s y d desde el centro.
export const rotonda = (radio) => (obstaculo) => {
  obstaculo(0, 0, radio + .1)
  return ({ paño, verde }) => {
    const n = 24, p = (i, r, y) => [Math.cos(i * Math.PI * 2 / n) * r, y, Math.sin(i * Math.PI * 2 / n) * r]
    const banda = (i, r, y, q, h, color) => paño(p(i + 1, r, y), p(i, r, y), p(i, q, h), p(i + 1, q, h), color)
    for (let i = 0; i < n; i++) {
      banda(i, radio, 0, radio - .1, .34, i % 4 ? 0xa9645a : 0xb58a7e)
      banda(i, radio - .1, .34, radio - .42, .36, i % 5 ? 0xb8786c : 0xc3a99c)
    }
    // Montículo: anillos de tierra que se cierran en una cima con hierba rala.
    const anillos = [[radio - .42, .3, .95], [2.5, .74, .62], [1.3, 1.03, .4], [.05, 1.12, .35]], pts = anillos.flatMap(([r, y]) => Array.from({ length: n }, (_, i) => p(i, r, y + (r > 1 && r < 3 ? .05 * Math.sin(i * 2.1) : 0)))), caras = []
    for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; caras.push([a, b, b + n], [a, b + n, a + n]) }
    verde.suelo(pts, caras, { desgaste: pts.map((_, i) => anillos[Math.floor(i / n)][2]), seco: .75, maleza: .08 })
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4, r = .5 + (i * 7 % 16) / 16 * 2.1
      verde.mata(Math.cos(a) * r, 1.06 - r * r * .055, Math.sin(a) * r, .24 + i % 4 * .05, { paja: i % 3 === 0 && 'verde', hojas: 6 })
    }
  }
}
// Isleta de Brasil: arriates en huso de murete granate sobre zócalo crema con llagas blancas,
// cuadros rojos en el pasillo del este, césped y farolas de dos brazos. [a, b, ancho].
export const arriates = ([x, z], [a, b], ancho, camas, farolas) => (obstaculo) => {
  const L = Math.hypot(a - x, b - z)
  for (const f of farolas) obstaculo(f * L, 0, .3)
  for (const [c, l] of camas) for (let s = -l / 2 + .8; s < l / 2 - .7; s += .8) obstaculo(c * L + s, 0, ancho * .26 * (1 - Math.abs(s) / l))
  return ({ paño, caja, tubo, verde, sinSombra }) => {
    for (const [c, l] of camas) {
      verde.lecho(...[-1, 1].map((k) => Array.from({ length: 11 }, (_, i) => [c * L - l / 2 + i * l / 10, .48, k * ancho * .29 * Math.sin(Math.PI * (.06 + .088 * i))])), { desgaste: .3 + c * .25, seco: .35 + c * .4 })
      const n = 10, w = (i) => ancho * .29 * Math.sin(Math.PI * (.06 + .88 * i / n)), s = (i) => c * L - l / 2 + i * l / n
      // Testeros del huso.
      for (const [i, k] of [[0, 1], [n, -1]]) paño([s(i), .11, -k * w(i)], [s(i), .11, k * w(i)], [s(i), .52, k * w(i)], [s(i), .52, -k * w(i)], 0xa04c47)
      for (let i = 0; i < n; i++) for (const k of [-1, 1]) {
        const [u, v, q, r] = [s(i), s(i + 1), k * w(i), k * w(i + 1)]
        const lado = (y0, y1, col, a = 0, b = 1, e = 0) => {
          const m = [u + (v - u) * a, q + (r - q) * a + k * e], n = [u + (v - u) * b, q + (r - q) * b + k * e]
          const c = [[m[0], y0, m[1]], [n[0], y0, n[1]], [n[0], y1, n[1]], [m[0], y1, m[1]]]
          paño(...(k > 0 ? c.reverse() : c), col)
        }
        lado(.11, .27, 0xc9bba4); lado(.27, .52, (i + (k > 0)) % 2 ? 0xa8564f : 0xa04c47)
        lado(.27, .52, 0xe3dacb, .47, .53, .006)
      }
    }
    sinSombra(() => { for (let s = 1.6; s < L - 2.4; s += 1.45) paño([s, .18, -ancho / 2 + .28], [s + .95, .18, -ancho / 2 + .28], [s + .95, .18, -ancho * .31], [s, .18, -ancho * .31], 0xa4544c) })
    for (const f of farolas) {
      const s = f * L, acero = 0x8f9490
      tubo(s, .35, 0, .17, .5, 0xaca79c); tubo(s, 4.4, 0, .075, 8.6, acero)
      caja(s, 8.62, 0, .07, .07, 3.4, acero)
      for (const k of [-1, 1]) caja(s, 8.58, k * 1.75, .26, .13, .7, 0xd9dad4)
    }
  }
}
// Bancos y faroles del paseo arbolado que baja de los talleres a Villarroel.
export const paseoEste = (banco, farol) => () => (g) => {
  for (const s of [7, 19, 31, 43]) { banco(g, s, -1.5, -1); banco(g, s + 5, 1.5, 1) }
  for (const s of [2.5, 13, 25, 37, 48]) farol(g, s, 0)
}
// Los dos depósitos verdes de la empresa de agua, que asoman tras el mercado.
export const depositos = [[174, 151, 7.3, 8], [134, 190, 7, 7.6]]
export const deposito = (r, h) => () => ({ tubo }) => {
  tubo(0, h / 2, 0, r, h, 0x3f7560)
  tubo(0, h + .1, 0, r + .15, .25, 0x356552)
}

// Suelos y volúmenes que las aceras no alcanzan a describir. Los puntos se dan
// en planta, [s, d]; `lienzo` levanta un muro visto desde su derecha.
export const lienzo = (paño, p, q, y0, y1, color, sale = 0) => {
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / l * sale, (q[0] - p[0]) / l * sale]
  const [a, b] = [p, q].map(([s, d]) => [s + n[0], d + n[1]])
  paño([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], color)
}
const entre = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const losa = (paño, a, b, c, d, y, color) => paño([a, y, d], [b, y, d], [b, y, c], [a, y, c], color)
// Pabellón de una planta: esquinas en sentido antihorario vistas desde arriba,
// con el pretil volado y los vanos que se piden en cada cara.
const pabellon = ({ paño }, esquinas, h, color, pretil, caras) => {
  esquinas.forEach((p, i) => {
    const q = esquinas[(i + 1) % 4], largo = Math.hypot(q[0] - p[0], q[1] - p[1])
    lienzo(paño, p, q, 0, h, color)
    lienzo(paño, entre(p, q, -.25 / largo), entre(p, q, 1 + .25 / largo), h - .75, h + .15, pretil, .25)
    for (const [s, ancho, y, alto, c] of caras[i] ?? []) {
      const u = (e) => entre(p, q, (s + e * ancho / 2) / largo)
      lienzo(paño, u(-1.16), u(1.16), y - .08, y + alto + .08, 0xe6e2d8, .04)
      lienzo(paño, u(-1), u(1), y, y + alto, c ?? vidrioOscuro, .07)
    }
  })
  paño(...esquinas.map(([s, d]) => [s, h + .1, d]), 0xb9b4aa)
}
// Murete bajo de jardín que sigue una lista de puntos, con el remate a tramos blancos.
export const murete = (paño, puntos, h, ancho, color, claro = color) => puntos.slice(1).forEach((q, i) => {
  const p = puntos[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / l * ancho, (q[0] - p[0]) / l * ancho]
  const [a, b] = [p, q].map(([s, d]) => [s + n[0], d + n[1]])
  lienzo(paño, a, b, 0, h, color); lienzo(paño, q, p, 0, h, color)
  paño([a[0], h, a[1]], [b[0], h, b[1]], [q[0], h, q[1]], [p[0], h, p[1]], i % 2 ? claro : color)
})
export const arco = (s, d, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [s + r * Math.cos(t), d + r * Math.sin(t)] })

// Manzana del recinto cultural: s de Brasil a la Paralela 6, d de León a 1 de Noviembre.
export const centroRecinto = [67.5, 590.2, .2478]
export function recinto(obstaculo, arbol) {
  arbol(65, 2.2, 5, 'pine')
  return (g) => {
    const { paño, caja, tubo, verde } = g, S = 147.2, D = 113.6
    // Hormigón en paños; la plaza abierta al este lleva fajas rojizas.
    for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++)
      losa(paño, i * S / 12, (i + 1) * S / 12, j * D / 9, (j + 1) * D / 9, .16, (i + j) % 2 ? 0xb1aba0 : 0xada79c)
    for (let i = 0; i < 8; i++) losa(paño, 138.4, S, 39.4 + i * 4.2, 39.9 + i * 4.2, .175, 0xa87f76)
    for (const s of [138.4, 142.6, 146.6]) losa(paño, s, s + .5, 39.4, 69.3, .175, 0xa87f76)
    // Arriates de León: bordillo claro con reja baja o rojo y blanco.
    for (const [a, b, rojo] of [[1, 27.6], [32, 44], [49, 68], [77.4, 97.4], [99.6, 118.4], [121.4, 146]].map(([a, b], i) => [a, b, i < 3])) {
      const c = rojo ? 0xb0564a : 0xc2bdb1
      verde.lecho([[a + .08, .35, .58], [b - .08, .35, .58]], [[a + .08, .35, 3.42], [b - .08, .35, 3.42]], { desgaste: .2 + a % 4 * .07, seco: .3 + a % 3 * .15 })
      caja((a + b) / 2, .25, .5, b - a, .3, .16, c); caja((a + b) / 2, .25, 3.5, b - a, .3, .16, c)
      for (const s of [a, b]) caja(s, .25, 2, .16, .3, 3.1, c)
      if (!rojo) {
        caja((a + b) / 2, .82, .5, b - a, .03, .03, 0xd9d6cd); caja((a + b) / 2, .6, .5, b - a, .03, .03, 0xd9d6cd)
        for (let s = a; s <= b; s += 1.6) caja(s, .6, .5, .04, .5, .04, 0xd9d6cd)
      }
      for (let s = a + 2.4, i = 0; s < b - 1; s += 5.4 + i++ % 3 * 1.7) {
        const r = .5 + i % 3 * .1, d = 1.9 + i % 2 * .5
        if (i % 3) verde.recortado(s, .33, d, [r + .16, r * 1.7, r], { especie: 'ligustro', forma: 2.6, giro: i })
        else verde.vaso(s, .33, d, 1 + r * .5)
      }
    }
    // Tótem oval del Banco de Sangre.
    caja(66.8, 1.9, 1, .16, 3.5, .16, 0xd9d6cd); caja(65.9, 2.5, 1, 1.5, 2.9, .22, CARTEL | 0xb0262c)
    tubo(65.9, 2.5, 1, .1, 3.6, 0xe6e2d8)
    for (const y of [1.2, 3.8]) caja(65.9, y, 1, 1.7, .18, .26, 0xe6e2d8)
    // Verjas blancas con pies derechos granates.
    for (let d = 38; d < 113; d += 3.1) if (d < 39 || d > 69) caja(146.9, 1.05, d, .1, 2, .1, 0x7a2f30)
    for (const d of [7, 10, 13, 16, 19, 22, 25]) caja(146.9, 1.05, d, .1, 2, .1, 0x7a2f30)
    for (let s = 66; s < 142; s += 3.1) caja(s, 1.05, 113.3, .1, 2, .1, 0x7a2f30)
    // Cierre de la plaza abierta: verja de barrotes con sus discos rojos.
    for (let d = 39.2; d < 69.4; d += .24) caja(138.2, 1.08, d, .045, 1.75, .045, 0xe9e7e0)
    for (const y of [.35, 1.6]) caja(138.2, y, 54.3, .05, .06, 30.2, 0xe9e7e0)
    for (let i = 0; i <= 9; i++) caja(138.2, 1.05, 39.2 + i * 3.35, .11, 2, .11, 0x7a2f30)
    for (const d of [57.6, 61, 64.4]) for (let i = 0; i < 8; i++) {
      const u = (k) => [138.27, 1.15 + .42 * Math.sin(k * Math.PI / 4), d - .42 * Math.cos(k * Math.PI / 4)]
      paño([138.27, 1.15, d], u(i), u(i + 1), u(i + 1), 0xa8343a); paño([138.27, 1.15, d], u(i + 1), u(i), u(i), 0xa8343a)
    }
    // Pabellón girado de la facultad, con su pórtico a dos aguas.
    const [A, B, C, E] = [[94, 108], [129, 73], [112, 56], [77, 91]], ocre = 0xcda86e
    const vanos = (n, paso, desde) => Array.from({ length: n }, (_, i) => [desde + i * paso, 1.9, 1.1, 1.4])
    pabellon(g, [A, B, C, E], 4.1, ocre, 0xb58f58, [[...vanos(4, 4.8, 3), ...vanos(4, 4.8, 32), [25.4, 2.6, .1, 2.7, 0x4a3a30]], vanos(5, 4.6, 2.6), vanos(10, 4.7, 3.4), vanos(5, 4.6, 2.6)])
    const p = entre(A, B, 22 / 49.5), q = entre(A, B, 28.8 / 49.5), f = ([s, d], t = 2.4) => [s + t * .707, d + t * .707], m = entre(p, q, .5)
    const alero = (a, y, b, z) => { paño([...a.slice(0, 1), y, a[1]], [b[0], z, b[1]], [f(b)[0], z, f(b)[1]], [f(a)[0], y, f(a)[1]], 0xb58a5c); paño([f(a)[0], y, f(a)[1]], [f(b)[0], z, f(b)[1]], [b[0], z, b[1]], [a[0], y, a[1]], 0xb58a5c) }
    alero(p, 3.5, m, 5.7); alero(m, 5.7, q, 3.5)
    const [u, v, w] = [f(p), f(m), f(q)]
    paño([u[0], 3.5, u[1]], [w[0], 3.5, w[1]], [v[0], 5.7, v[1]], [v[0], 5.7, v[1]], ocre)
    paño([w[0], 3.5, w[1]], [u[0], 3.5, u[1]], [v[0], 5.7, v[1]], [v[0], 5.7, v[1]], ocre)
    for (const t of [.06, .36, .64, .94]) { const [s, d] = f(entre(p, q, t), 2.2); tubo(s, 1.8, d, .2, 3.5, 0xe6e2d8) }
    // Patio techado del colegio: cerchas rojas a dos aguas sobre pilares.
    const rojo = 0x8a5148
    for (let i = 0; i < 6; i++) {
      const d = 83 + i * 5.4
      for (const s of [47.6, 69]) caja(s, 3, d, .22, 6, .22, rojo)
      caja(58.3, 6, d, 21.6, .14, .12, rojo)
      for (const s of [51, 54.6, 58.3, 62, 65.6]) caja(s, 6 + (1 - Math.abs(s - 58.3) / 10.7) * 1.4, d, .1, (1 - Math.abs(s - 58.3) / 10.7) * 2.8, .1, rojo)
    }
    for (const [a, b] of [[46.8, 58.3], [69.8, 58.3]]) for (const t of [0, 1]) {
      const [c, e] = t ? [82, 111] : [111, 82]
      paño([a, 6.1, c], [b, 9, c], [b, 9, e], [a, 6.1, e], t ? 0xb9aca0 : 0xb0a89e)
    }
  }
}
// Placita del pabellón verde: s de oeste a este, d hacia el sur.
export const centroPlacita = [273.4, 629.9, .29]
export function placita() {
  return (g) => {
    const { paño, caja, verde: jardin } = g, verde = 0x7fae96, oscuro = 0x5f8f78, blanco = 0xe6e2d8, rojo = 0xb0564a
    for (let i = 0; i < 6; i++) losa(paño, .2 + i * 4.4, 4.6 + i * 4.4, .1, 13.4, .16, i % 2 ? 0xb3ada2 : 0xaaa499)
    // Las caras largas llevan un paño rehundido con ventanas estrechas.
    g.deUnaPieza(11.2, 7.1, () => pabellon(g, [[5.4, 10.6], [17, 10.6], [17, 3.6], [5.4, 3.6]], 3.6, verde, 0x8fbca4, [
      [[1.6, .5, 1, 1.5], [3.4, .5, 1, 1.5], [6.4, 2.2, .1, 2.3, oscuro], [9.4, .9, 1.1, 1.4]],
      [[2, 1, 1, 1.3], [5, 1, 1, 1.3]],
      [[2.4, .8, 1, 1.4], [3.8, .8, 1, 1.4], [6.2, 1.6, .1, 2.4, oscuro], [8.2, .4, 1, 1.5], [9.9, .4, 1, 1.5]],
      [[2, .5, 1, 1.5], [4.6, .5, 1, 1.5]],
    ]))
    murete(paño, arco(9.6, 3.4, 2.9, Math.PI * 1.06, Math.PI * 1.9, 12), .5, .34, rojo, blanco)
    murete(paño, arco(8.8, 10.9, 2.3, Math.PI * .92, Math.PI * .12, 12), .5, .34, rojo, blanco)
    // Dos arriates redondeados con reja blanca.
    for (const [s, d, r] of [[20.6, 3.8, 2.6], [22, 9.8, 2.8], [2.8, 5.4, 1.5], [4.2, 11.8, 1.1]]) {
      const c = arco(s, d, r, 0, Math.PI * 2, 16)
      murete(paño, c, .42, .22, rojo, blanco)
      c.slice(1).forEach((p, i) => { caja(p[0], .72, p[1], .05, .62, .05, blanco); lienzo(paño, c[i], p, .92, .98, blanco); lienzo(paño, p, c[i], .92, .98, blanco) })
      jardin.parche(c.slice(1).map(([u, v]) => [s + (u - s) * .92, .39, d + (v - d) * .92]), { desgaste: .22 + s % 2 * .1, seco: .4 })
      jardin.recortado(s + .2, .38, d - .2, [r * .32, r * .5, r * .3], { especie: 'ligustro' }); jardin.vaso(s - r * .4, .38, d + r * .3, r * .42)
    }
  }
}
