// Edificios de la zona este que no caben en un predio plano: la esquina
// redonda del Hotel Oporto y el esqueleto de hormigón de Villarroel. Medidas y
// colores de las panorámicas de julio y agosto de 2015.

// Ejes del hotel: s hacia el este por 21 de Enero, d hacia el sur por el jardín.
export const centroOporto = [123.36, 410.5, .2806]
const blanco = 0xeceae3, canela = 0xcf9468, vidrio = 0x4a8590, vidrioOscuro = 0x2f5a63, plata = 0xcfd2d0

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
// Esquina de Raika Bakovic y Aroma: faroles, reloj publicitario, papelera y bancos.
export const centroAroma = [38, 360, 0]
export const esquinaAroma = (obstaculo) => {
  const faroles = [[-6.6, -4.8], [-3.4, 3.6], [9.5, -.4], [25.5, -9.8]], bancos = [[6.6, -1.4], [13, -5.2], [19.4, -9]]
  for (const [s, d] of [...faroles, [-1.2, 3.4], [-6.1, 1.6]]) obstaculo(s, d, .3)
  for (const [s, d] of bancos) for (const u of [-.8, 0, .8]) obstaculo(s + u * .86, d - u * .5, .4)
  return ({ caja, tubo }) => {
    for (const [s, d] of faroles) farolRojo(tubo, s, d)
    tubo(-1.2, 1.1, 3.4, .07, 2.2, 0x4f8a4a)
    caja(-1.2, 3.3, 3.4, 1, 2.3, .16, 0x9aba3c, .5); caja(-1.2, 2.9, 3.4, .84, 1.1, .2, 0x2f3f6a, .5)
    caja(-1.2, 4.05, 3.4, .62, .62, .2, 0xf0efe8, .5); caja(-1.2, 4.12, 3.4, .05, .26, .24, 0x24272a, .5)
    tubo(-6.1, .6, 1.6, .26, .8, 0x54584a)
    for (const [s, d] of bancos) {
      caja(s, .52, d, 2.2, .1, .55, 0xb9b0a2, .53)
      for (const u of [-.8, .8]) caja(s + u * .86, .3, d - u * .5, .2, .4, .45, 0x9b9488, .53)
    }
  }
}
// Jardineras de los medianos de Villarroel: bordillo rojo, césped y copas bajas.
export const jardineras = (largo, tramo, ancho = 1.1) => (obstaculo, arbol) => {
  const n = Math.floor(largo / tramo), centros = Array.from({ length: n }, (_, i) => (i + .5) * largo / n)
  centros.forEach((s, i) => arbol(s + (i % 2 ? 2.6 : -2.2), 0, 2.6 + (i * 7 % 5) * .32, 'copa'))
  const faroles = centros.slice(1).map((s) => s - largo / n / 2)
  for (const s of faroles) obstaculo(s, 0, .28)
  return ({ caja, globo, tubo }) => centros.forEach((s, i) => {
    const l = largo / n - 3.4
    if (i) farolRojo(tubo, faroles[i - 1], 0)
    caja(s, .3, 0, l, .34, ancho * 2, 0xb0564a)
    caja(s, .31, 0, l - .3, .37, ancho * 2 - .3, 0x74904f)
    caja(s, .5, 0, l, .06, .12, 0x9c4a40)
    for (const k of [-.3, .12, .34]) globo(s + k * l, .72, (i % 2 ? .3 : -.3), .42, 0x5f7f45, .34)
  })
}
// Explanada de servicio al sur de Villarroel: pavimento abierto a la calle, topes
// rojos en media esfera y jardineras redondas. parterres: [abscisa, fondo, radio, árbol].
export const explanada = (largo, fondo, parterres) => (obstaculo, arbol) => {
  for (const [s, d, , h] of parterres) if (h) arbol(s, d, h, 'bare')
  return ({ paño, globo, caja }) => {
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
        if (i % 2) paño([s, .44, d], p(i + 1, r - .28, .44), p(i, r - .28, .44), p(i - 1, r - .28, .44), 0x74904f)
      }
      for (const [u, v] of [[-.45, -.2], [.5, .1], [.1, -.55]]) globo(s + u * r, .68, d + v * r, .4, 0x5f7f45, .34)
    }
  }
}
// Rotonda Ex-Terminal: bordillo inclinado de pintura rojiza gastada y un montículo
// de tierra con hierba rala. s y d desde el centro.
export const rotonda = (radio) => (obstaculo) => {
  obstaculo(0, 0, radio + .1)
  return ({ paño, globo }) => {
    const n = 24, p = (i, r, y) => [Math.cos(i * Math.PI * 2 / n) * r, y, Math.sin(i * Math.PI * 2 / n) * r]
    const banda = (i, r, y, q, h, color) => paño(p(i + 1, r, y), p(i, r, y), p(i, q, h), p(i + 1, q, h), color)
    const tierra = [0x8c7657, 0x84704f, 0x927d5e], hierba = [0x7f8552, 0x8a8a58, 0x757d4a, 0x908a60]
    for (let i = 0; i < n; i++) {
      banda(i, radio, 0, radio - .1, .34, i % 4 ? 0xa9645a : 0xb58a7e)
      banda(i, radio - .1, .34, radio - .42, .36, i % 5 ? 0xb8786c : 0xc3a99c)
      banda(i, radio - .42, .3, 2.5, .72 + .05 * Math.sin(i * 2.1), tierra[i % 3])
      banda(i, 2.5, .72 + .05 * Math.sin(i * 2.1), 1.3, 1.02, hierba[i % 4])
      if (i % 2) paño(p(i + 1, 1.3, 1.02), p(i - 1, 1.3, 1.02), [0, 1.12, 0], [0, 1.12, 0], hierba[(i >> 1) % 4])
    }
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4, r = .5 + (i * 7 % 16) / 16 * 2.1
      globo(Math.cos(a) * r, 1.08 - r * r * .055, Math.sin(a) * r, .24, i % 3 ? 0x7a8048 : 0x949064, .13)
    }
  }
}
// Isleta de Brasil: arriates en huso, arbustos y farolas de dos brazos. [a, b, ancho].
export const arriates = ([x, z], [a, b], ancho, camas, farolas) => (obstaculo) => {
  const L = Math.hypot(a - x, b - z)
  for (const f of farolas) obstaculo(f * L, 0, .3)
  for (const [c, l] of camas) for (let s = -l / 2 + .8; s < l / 2 - .7; s += .8) obstaculo(c * L + s, 0, ancho * .26 * (1 - Math.abs(s) / l))
  return ({ paño, globo, caja, tubo }) => {
    for (const [c, l] of camas) {
      const n = 10, w = (i) => ancho * .29 * Math.sin(Math.PI * (.06 + .88 * i / n)), s = (i) => c * L - l / 2 + i * l / n
      for (let i = 0; i < n; i++) for (const k of [-1, 1]) {
        const [u, v, q, r] = [s(i), s(i + 1), k * w(i), k * w(i + 1)]
        const lado = [[u, .11, q], [v, .11, r], [v, .3, r], [u, .3, q]]
        paño(...(k > 0 ? lado.reverse() : lado), 0xb3a99b)
        const suelo = [[u, .3, 0], [v, .3, 0], [v, .3, r], [u, .3, q]]
        paño(...(k < 0 ? suelo : suelo.reverse()), i % 3 ? 0x7b8450 : 0x8a7757)
      }
      for (let i = 0; i < l / 1.7; i++) {
        const r = .36 + i * 5 % 4 * .07
        globo(c * L - l / 2 + 1.2 + i * 1.6, .28 + r * .7, (i % 2 ? .22 : -.2), r, i % 3 ? 0x5f7f45 : 0x73854a, r * .9)
      }
    }
    for (const f of farolas) {
      const s = f * L, acero = 0x8f9490
      tubo(s, .35, 0, .17, .5, 0xaca79c); tubo(s, 4.4, 0, .075, 8.6, acero)
      caja(s, 8.62, 0, .07, .07, 3.4, acero)
      for (const k of [-1, 1]) caja(s, 8.58, k * 1.75, .26, .13, .7, 0xd9dad4)
    }
  }
}
// Plataforma de la terminal: dos parterres de tierra y los puestos de comida.
export const puestosTerminal = (parterres, puestos) => (obstaculo) => {
  for (const [s, d] of puestos) obstaculo(s, d, 1.15)
  return ({ paño, caja }) => {
    for (const [s, d, a, b] of parterres) {
      const n = 20, p = (i, k, y) => [s + Math.cos(i * Math.PI * 2 / n) * a * k, y, d + Math.sin(i * Math.PI * 2 / n) * b * k]
      for (let i = 0; i < n; i++) {
        paño(p(i + 1, 1, .1), p(i, 1, .1), p(i, 1, .32), p(i + 1, 1, .32), 0xb0a698)
        paño(p(i + 1, 1, .32), p(i, 1, .32), p(i, .93, .32), p(i + 1, .93, .32), 0xc2b8a9)
        if (i % 2) paño(p(i + 1, .93, .28), p(i - 1, .93, .28), [s, .34, d], [s, .34, d], i % 4 > 1 ? 0x8c7657 : 0x857052)
      }
    }
    puestos.forEach(([s, d], i) => {
      const lona = [0x3563a0, 0x2f5f9a, 0xc05a4e, 0x3b6fae, 0x7a5aa0][i % 5]
      caja(s, .6, d, 1.7, .95, .8, i % 2 ? 0xd7d2c4 : 0x4a6fa0)
      caja(s, 1.1, d, 1.8, .06, .95, 0xcfc8b6)
      for (const [u, v] of [[-.95, -.8], [.95, -.8], [-.95, .8], [.95, .8]]) caja(s + u, 1.12, d + v, .05, 2, .05, 0x8d8f8c)
      paño([s - 1.15, 2.1, d + 1.05], [s + 1.15, 2.1, d + 1.05], [s + 1.15, 2.42, d], [s - 1.15, 2.42, d], lona)
      paño([s - 1.15, 2.42, d], [s + 1.15, 2.42, d], [s + 1.15, 2.1, d - 1.05], [s - 1.15, 2.1, d - 1.05], lona)
    })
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
const lienzo = (paño, p, q, y0, y1, color, sale = 0) => {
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
const murete = (paño, puntos, h, ancho, color, claro = color) => puntos.slice(1).forEach((q, i) => {
  const p = puntos[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / l * ancho, (q[0] - p[0]) / l * ancho]
  const [a, b] = [p, q].map(([s, d]) => [s + n[0], d + n[1]])
  lienzo(paño, a, b, 0, h, color); lienzo(paño, q, p, 0, h, color)
  paño([a[0], h, a[1]], [b[0], h, b[1]], [q[0], h, q[1]], [p[0], h, p[1]], i % 2 ? claro : color)
})
const arco = (s, d, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [s + r * Math.cos(t), d + r * Math.sin(t)] })

// Manzana del recinto cultural: s de Brasil a la Paralela 6, d de León a 1 de Noviembre.
export const centroRecinto = [67.5, 590.2, .2478]
export function recinto(obstaculo, arbol) {
  arbol(65, 2.2, 5, 'pine')
  return (g) => {
    const { paño, globo, caja, tubo } = g, S = 147.2, D = 113.6
    // Hormigón en paños; la plaza abierta al este lleva fajas rojizas.
    for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++)
      losa(paño, i * S / 12, (i + 1) * S / 12, j * D / 9, (j + 1) * D / 9, .16, (i + j) % 2 ? 0xb1aba0 : 0xada79c)
    for (let i = 0; i < 8; i++) losa(paño, 138.4, S, 39.4 + i * 4.2, 39.9 + i * 4.2, .175, 0xa87f76)
    for (const s of [138.4, 142.6, 146.6]) losa(paño, s, s + .5, 39.4, 69.3, .175, 0xa87f76)
    // Arriates de León: bordillo claro con reja baja o rojo y blanco.
    for (const [a, b, rojo] of [[1, 27.6], [32, 44], [49, 68], [77.4, 97.4], [99.6, 118.4], [121.4, 146]].map(([a, b], i) => [a, b, i < 3])) {
      const c = rojo ? 0xb0564a : 0xc2bdb1
      caja((a + b) / 2, .24, 2, b - a, .2, 2.9, 0x74904f)
      caja((a + b) / 2, .25, .5, b - a, .3, .16, c); caja((a + b) / 2, .25, 3.5, b - a, .3, .16, c)
      for (const s of [a, b]) caja(s, .25, 2, .16, .3, 3.1, c)
      if (!rojo) {
        caja((a + b) / 2, .82, .5, b - a, .03, .03, 0xd9d6cd); caja((a + b) / 2, .6, .5, b - a, .03, .03, 0xd9d6cd)
        for (let s = a; s <= b; s += 1.6) caja(s, .6, .5, .04, .5, .04, 0xd9d6cd)
      }
      for (let s = a + 2.4, i = 0; s < b - 1; s += 5.4 + i++ % 3 * 1.7) {
        const c = i % 2 ? 0x6f8440 : 0x55743f, r = .46 + i % 3 * .1, d = 1.9 + i % 2 * .5
        globo(s, .4 + r, d, r, c, r * .9); globo(s + r * .55, .36 + r * .8, d + .2, r * .75, c, r * .7); globo(s - r * .6, .36 + r * .75, d - .15, r * .7, c, r * .66)
      }
    }
    // Tótem oval del Banco de Sangre.
    caja(66.8, 1.9, 1, .16, 3.5, .16, 0xd9d6cd); caja(65.9, 2.5, 1, 1.5, 2.9, .22, 0xb0262c)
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
    const { paño, globo, caja } = g, verde = 0x7fae96, oscuro = 0x5f8f78, blanco = 0xe6e2d8, rojo = 0xb0564a
    for (let i = 0; i < 6; i++) losa(paño, .2 + i * 4.4, 4.6 + i * 4.4, .1, 13.4, .16, i % 2 ? 0xb3ada2 : 0xaaa499)
    // Las caras largas llevan un paño rehundido con ventanas estrechas.
    pabellon(g, [[5.4, 10.6], [17, 10.6], [17, 3.6], [5.4, 3.6]], 3.6, verde, 0x8fbca4, [
      [[1.6, .5, 1, 1.5], [3.4, .5, 1, 1.5], [6.4, 2.2, .1, 2.3, oscuro], [9.4, .9, 1.1, 1.4]],
      [[2, 1, 1, 1.3], [5, 1, 1, 1.3]],
      [[2.4, .8, 1, 1.4], [3.8, .8, 1, 1.4], [6.2, 1.6, .1, 2.4, oscuro], [8.2, .4, 1, 1.5], [9.9, .4, 1, 1.5]],
      [[2, .5, 1, 1.5], [4.6, .5, 1, 1.5]],
    ])
    murete(paño, arco(9.6, 3.4, 2.9, Math.PI * 1.06, Math.PI * 1.9, 12), .5, .34, rojo, blanco)
    murete(paño, arco(8.8, 10.9, 2.3, Math.PI * .92, Math.PI * .12, 12), .5, .34, rojo, blanco)
    // Dos arriates redondeados con reja blanca.
    for (const [s, d, r] of [[20.6, 3.8, 2.6], [22, 9.8, 2.8], [2.8, 5.4, 1.5], [4.2, 11.8, 1.1]]) {
      const c = arco(s, d, r, 0, Math.PI * 2, 16)
      murete(paño, c, .42, .22, rojo, blanco)
      c.slice(1).forEach((p, i) => { paño([c[i][0], .4, c[i][1]], [s, .42, d], [s, .42, d], [p[0], .4, p[1]], 0x74904f); caja(p[0], .72, p[1], .05, .62, .05, blanco); lienzo(paño, c[i], p, .92, .98, blanco); lienzo(paño, p, c[i], .92, .98, blanco) })
      globo(s + .2, .8, d - .2, r * .3, 0x5f7f45); globo(s - r * .4, .7, d + r * .3, r * .22, 0x6f8440)
    }
  }
}
